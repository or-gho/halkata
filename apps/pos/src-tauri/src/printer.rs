use crate::escpos::PaperWidth;
use crate::{PosApiErrorCode, PosResult, PrinterDeviceType, PrinterInfo, StoreSettings};
use std::io::Write;
use std::sync::Mutex;

pub const MAX_PRINTERS_DISCOVERED: usize = 64;
pub const SPP_UUID: &str = "00001101-0000-1000-8000-00805F9B34FB";

#[derive(Debug, Clone)]
pub struct PrinterError(pub String);

impl std::fmt::Display for PrinterError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(f, "{}", self.0)
    }
}
impl std::error::Error for PrinterError {}

pub trait PrinterTransport: Send + Sync {
    fn write(&self, data: &[u8]) -> Result<(), PrinterError>;
    fn flush(&self) -> Result<(), PrinterError>;
}

// Desktop USB CDC/ACM serial via the `serialport` crate (v4).
pub struct UsbSerialTransport {
    port: Mutex<Box<dyn serialport::SerialPort>>,
}

impl UsbSerialTransport {
    pub fn open(address: &str) -> Result<Self, PrinterError> {
        let port = serialport::new(address, 115_200)
            .timeout(std::time::Duration::from_secs(5))
            .open()
            .map_err(|e| PrinterError(format!("failed to open serial port {address}: {e}")))?;
        Ok(Self { port: Mutex::new(port) })
    }
}

impl PrinterTransport for UsbSerialTransport {
    fn write(&self, data: &[u8]) -> Result<(), PrinterError> {
        let mut port = self.port.lock().map_err(|_| PrinterError("serial port lock poisoned".into()))?;
        port.write_all(data).map_err(|e| PrinterError(format!("serial write failed: {e}")))
    }
    fn flush(&self) -> Result<(), PrinterError> {
        let mut port = self.port.lock().map_err(|_| PrinterError("serial port lock poisoned".into()))?;
        port.flush().map_err(|e| PrinterError(format!("serial flush failed: {e}")))
    }
}

// Desktop OS raw print queue: `lp -d <queue>` (Linux) / winspool via `print` (Windows).
pub struct OsRawTransport {
    pub queue: String,
}

impl OsRawTransport {
    pub fn new(queue: String) -> Self { Self { queue } }
}

impl PrinterTransport for OsRawTransport {
    fn write(&self, data: &[u8]) -> Result<(), PrinterError> {
        if !is_valid_printer_address(&self.queue) {
            return Err(PrinterError(format!("Invalid printer queue name: {:?}", self.queue)));
        }
        #[cfg(unix)]
        {
            let mut child = std::process::Command::new("lp")
                .args(["-d", &self.queue])
                .stdin(std::process::Stdio::piped())
                .stdout(std::process::Stdio::null())
                .stderr(std::process::Stdio::piped())
                .spawn()
                .map_err(|e| PrinterError(format!("failed to spawn lp: {e}")))?;
            if let Some(mut stdin) = child.stdin.take() {
                stdin.write_all(data).map_err(|e| PrinterError(format!("lp write failed: {e}")))?;
            }
            let out = child.wait_with_output().map_err(|e| PrinterError(format!("lp failed: {e}")))?;
            if !out.status.success() {
                return Err(PrinterError(format!("lp failed: {}", String::from_utf8_lossy(&out.stderr))));
            }
            Ok(())
        }
        #[cfg(windows)]
        {
            // winspool raw queue via the OS `print` command (direct, no shell).
            let mut child = std::process::Command::new("print")
                .arg(format!("/D:{}", self.queue))
                .stdin(std::process::Stdio::piped())
                .stdout(std::process::Stdio::null())
                .stderr(std::process::Stdio::piped())
                .spawn()
                .map_err(|e| PrinterError(format!("failed to spawn print: {e}")))?;
            if let Some(mut stdin) = child.stdin.take() {
                stdin.write_all(data).map_err(|e| PrinterError(format!("print write failed: {e}")))?;
            }
            let out = child.wait_with_output().map_err(|e| PrinterError(format!("print failed: {e}")))?;
            if !out.status.success() {
                return Err(PrinterError(format!("print failed: {}", String::from_utf8_lossy(&out.stderr))));
            }
            Ok(())
        }
        #[cfg(not(any(unix, windows)))]
        {
            let _ = data;
            Err(PrinterError("OS raw printing not supported on this platform".into()))
        }
    }
    fn flush(&self) -> Result<(), PrinterError> { Ok(()) }
}

// Android Bluetooth Classic SPP (RFCOMM) via JNI bridge to the in-repo Kotlin helper
// (gen/android/.../PrinterHelper.kt): enumerate bonded devices, open RFCOMM socket
// with SPP_UUID, write bytes to OutputStream. On non-Android targets this transport
// reports the device as unavailable (the #[cfg(target_os = "android")] socket type
// does not exist in Rust std; the JNI helper owns the socket).
pub struct BluetoothSppTransport {
    pub address: String,
}

impl BluetoothSppTransport {
    pub fn new(address: String) -> Self { Self { address } }
}

#[cfg(target_os = "android")]
fn resolve_printer_helper_class<'local>(
    env: &mut jni::JNIEnv<'local>,
) -> Result<jni::objects::JClass<'local>, PrinterError> {
    use jni::{objects::{JObject, JValue}, sys::_jobject};
    let ctx = ndk_context::android_context();
    let context_obj = unsafe { JObject::from_raw(ctx.context().cast::<_jobject>()) };
    // Resolve via the Android Context ClassLoader: the app classes (incl.
    // com.halkhata.pos.PrinterHelper) are loaded by it, not the bootstrap loader.
    let loader = env
        .call_method(&context_obj, "getClassLoader", "()Ljava/lang/ClassLoader;", &[])
        .and_then(|v| v.l())
        .map_err(|e| PrinterError(format!("JNI getClassLoader: {e}")))?;
    let class_name = env
        .new_string("com.halkhata.pos.PrinterHelper")
        .map_err(|e| PrinterError(format!("JNI new_string: {e}")))?;
    let cls = env
        .call_method(
            &loader,
            "loadClass",
            "(Ljava/lang/String;)Ljava/lang/Class;",
            &[JValue::Object(&class_name)],
        )
        .and_then(|v| v.l())
        .map_err(|e| PrinterError(format!("JNI loadClass PrinterHelper: {e}")))?;
    Ok(jni::objects::JClass::from(cls))
}

#[cfg(target_os = "android")]
fn jni_write_bytes(address: &str, data: &[u8]) -> Result<(), PrinterError> {
    use jni::{objects::{JString, JValue}, JNIEnv};
    let ctx = ndk_context::android_context();
    let vm = unsafe { jni::JavaVM::from_raw(ctx.vm().cast::<jni::sys::JavaVM>()) }
        .map_err(|e| PrinterError(format!("JNI JavaVM unavailable: {e}")))?;
    let mut env: jni::AttachGuard<'_> = vm
        .attach_current_thread()
        .map_err(|e| PrinterError(format!("JNI attach failed: {e}")))?;
    let env: &mut JNIEnv<'_> = &mut env;
    let cls = resolve_printer_helper_class(env)?;
    let j_addr: JString = env
        .new_string(address)
        .map_err(|e| PrinterError(format!("JNI new_string: {e}")))?;
    let j_bytes = env
        .new_byte_array(data.len() as i32)
        .map_err(|e| PrinterError(format!("JNI new_byte_array: {e}")))?;
    let signed: Vec<jni::sys::jbyte> = data.iter().map(|b| *b as jni::sys::jbyte).collect();
    env.set_byte_array_region(&j_bytes, 0, &signed)
        .map_err(|e| PrinterError(format!("JNI set_byte_array_region: {e}")))?;
    let result = env
        .call_static_method(
            &cls,
            "writeBytes",
            "(Ljava/lang/String;[B)Ljava/lang/String;",
            &[JValue::Object(&j_addr), JValue::Object(&j_bytes)],
        )
        .map_err(|e| PrinterError(format!("JNI writeBytes call: {e}")))?;
    let obj = result
        .l()
        .map_err(|e| PrinterError(format!("JNI writeBytes result: {e}")))?;
    let j_msg = JString::from(obj);
    let msg = env
        .get_string(&j_msg)
        .map_err(|e| PrinterError(format!("JNI writeBytes string: {e}")))?;
    let msg_str = msg
        .to_str()
        .map(|v| v.to_owned())
        .unwrap_or_else(|_| msg.to_string_lossy().into_owned());
    if msg_str.is_empty() {
        Ok(())
    } else {
        Err(PrinterError(msg_str))
    }
}

#[cfg(target_os = "android")]
fn jni_bonded_printers() -> Result<Vec<String>, PrinterError> {
    use jni::{objects::{JObject, JObjectArray, JString, JValue}, JNIEnv};
    let ctx = ndk_context::android_context();
    let vm = unsafe { jni::JavaVM::from_raw(ctx.vm().cast::<jni::sys::JavaVM>()) }
        .map_err(|e| PrinterError(format!("JNI JavaVM unavailable: {e}")))?;
    let mut guard = vm
        .attach_current_thread()
        .map_err(|e| PrinterError(format!("JNI attach failed: {e}")))?;
    let env: &mut JNIEnv<'_> = &mut guard;
    let cls = resolve_printer_helper_class(env)?;
    let context_obj = unsafe { JObject::from_raw(ctx.context().cast::<jni::sys::_jobject>()) };
    let result = env
        .call_static_method(
            &cls,
            "bondedPrinters",
            "(Landroid/content/Context;)[Ljava/lang/String;",
            &[JValue::Object(&context_obj)],
        )
        .map_err(|e| PrinterError(format!("JNI bondedPrinters call: {e}")))?;
    let obj = result
        .l()
        .map_err(|e| PrinterError(format!("JNI bondedPrinters result: {e}")))?;
    let arr = JObjectArray::from(obj);
    let len = env
        .get_array_length(&arr)
        .map_err(|e| PrinterError(format!("JNI array length: {e}")))?;
    let mut out = Vec::new();
    for i in 0..len {
        let item = env
            .get_object_array_element(&arr, i)
            .map_err(|e| PrinterError(format!("JNI array element: {e}")))?;
        let j_item = JString::from(item);
        let js = env
            .get_string(&j_item)
            .map_err(|e| PrinterError(format!("JNI array string: {e}")))?;
        out.push(
            js.to_str()
                .map(|v| v.to_owned())
                .unwrap_or_else(|_| js.to_string_lossy().into_owned()),
        );
    }
    Ok(out)
}

impl PrinterTransport for BluetoothSppTransport {
    fn write(&self, _data: &[u8]) -> Result<(), PrinterError> {
        #[cfg(target_os = "android")]
        {
            // JNI -> PrinterHelper.writeBytes (RFCOMM SPP_UUID socket).
            jni_write_bytes(&self.address, _data)
        }
        #[cfg(not(target_os = "android"))]
        {
            Err(PrinterError(format!(
                "Bluetooth printer at {} is only available on Android (UUID {SPP_UUID})",
                self.address
            )))
        }
    }
    fn flush(&self) -> Result<(), PrinterError> { Ok(()) }
}

/// Sanitizes OS print-queue / device addresses (airlock at both the
/// settings-update seam and the transport seam): non-empty, <= 256 chars,
/// no leading '-' (flag injection), charset [A-Za-z0-9._:/\\ -] only
/// (blocks shell metacharacters such as ';', '|', '&', '$', backticks).
pub fn is_valid_printer_address(address: &str) -> bool {
    if address.is_empty() || address.chars().count() > 256 {
        return false;
    }
    if address.starts_with('-') {
        return false;
    }
    address.chars().all(|c| c.is_ascii_alphanumeric() || matches!(c, '.' | '_' | ':' | '/' | '\\' | ' ' | '-'))
}

pub fn create_transport(settings: &StoreSettings) -> Result<Box<dyn PrinterTransport>, PrinterError> {
    create_transport_for(&settings.printer_type, &settings.printer_address)
}

/// Serial-device addresses route to `UsbSerialTransport`: POSIX `/dev/...`
/// and `tty...`, plus Windows `COM<n>` and `\\.\COM<n>` device paths
/// (case-insensitive `COM` prefix). Everything else is an OS print queue.
pub fn is_serial_address(printer_address: &str) -> bool {
    let lower = printer_address.to_ascii_lowercase();
    lower.starts_with("/dev/")
        || lower.starts_with(r"\\.\com")
        || lower.starts_with("com")
        || printer_address.contains("tty")
}

pub fn create_transport_for(printer_type: &str, printer_address: &str) -> Result<Box<dyn PrinterTransport>, PrinterError> {
    match printer_type {
        "bluetooth" => Ok(Box::new(BluetoothSppTransport::new(printer_address.to_string()))),
        "usb" => {
            if is_serial_address(printer_address) {
                Ok(Box::new(UsbSerialTransport::open(printer_address)?))
            } else {
                Ok(Box::new(OsRawTransport::new(printer_address.to_string())))
            }
        }
        _ => Err(PrinterError("No printer configured".into())),
    }
}

pub fn list_printers_discovered(paper_width_mm: i64) -> Vec<PrinterInfo> {
    let width = PaperWidth::from_mm(paper_width_mm);
    let pw = match width { PaperWidth::Mm58 => 58, PaperWidth::Mm80 => 80 };
    let mut out: Vec<PrinterInfo> = Vec::new();
    // Desktop USB serial ports.
    #[cfg(not(target_os = "android"))]
    {
        if let Ok(ports) = serialport::available_ports() {
            for p in ports {
                let name = p.port_name.clone();
                out.push(PrinterInfo {
                    id: format!("usb-{name}"),
                    name,
                    #[allow(clippy::redundant_field_names)]
                    r#type: PrinterDeviceType::Usb,
                    address: p.port_name,
                    paper_width: pw,
                });
            }
        }
        // Desktop OS raw queues on Unix via `lpstat -p` (best effort).
        #[cfg(unix)]
        {
            if let Ok(o) = std::process::Command::new("lpstat").arg("-p").output() {
                if o.status.success() {
                    for line in String::from_utf8_lossy(&o.stdout).lines() {
                        if let Some(q) = line.split_whitespace().nth(1) {
                            out.push(PrinterInfo {
                                id: format!("os-{q}"),
                                name: q.to_string(),
                                r#type: PrinterDeviceType::Usb,
                                address: q.to_string(),
                                paper_width: pw,
                            });
                        }
                    }
                }
            }
        }
    }
    // Android bonded Bluetooth devices via JNI PrinterHelper.bondedPrinters
    // ("Name\tMAC" entries); list_printers returns empty (not an error) when
    // none are paired or permission is not yet granted — see §6 airlock.
    #[cfg(target_os = "android")]
    {
        if let Ok(entries) = jni_bonded_printers() {
            for entry in entries {
                let (name, addr) = match entry.split_once('\t') {
                    Some((n, a)) => (n.to_string(), a.to_string()),
                    None => (entry.clone(), entry.clone()),
                };
                out.push(PrinterInfo {
                    id: format!("bt-{addr}"),
                    name,
                    r#type: PrinterDeviceType::Bluetooth,
                    address: addr,
                    paper_width: pw,
                });
            }
        }
    }
    out.truncate(MAX_PRINTERS_DISCOVERED);
    out
}

pub fn printer_not_configured_result<T>() -> PosResult<T> {
    PosResult::err(
        PosApiErrorCode::PrinterNotConfigured,
        "Printer not configured. Select a printer in Store Settings.",
    )
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn bounds_and_spp_uuid() {
        assert_eq!(MAX_PRINTERS_DISCOVERED, 64);
        assert_eq!(SPP_UUID, "00001101-0000-1000-8000-00805F9B34FB");
        let v = list_printers_discovered(58);
        assert!(v.len() <= MAX_PRINTERS_DISCOVERED);
    }

    #[test]
    fn windows_com10_routes_to_serial_not_osraw() {
        // Predicate (case-insensitive COM, incl. \\.\COMn device paths).
        assert!(is_serial_address(r"\\.\COM10"));
        assert!(is_serial_address("COM3"));
        assert!(is_serial_address("com3"));
        assert!(is_serial_address("/dev/ttyUSB0"));
        assert!(!is_serial_address("MyQueue"));
        // Behavioural: \.\COM10 must attempt serial open (fails: no such
        // port in the test env), NOT silently fall back to an OS queue.
        let r = create_transport_for("usb", r"\\.\COM10");
        assert!(r.is_err(), "\\.\\COM10 must route to UsbSerialTransport (open attempt), got OsRawTransport");
        // Plain queue names still route to OsRawTransport.
        assert!(create_transport_for("usb", "MyQueue").is_ok());
    }

    #[test]
    fn printer_address_sanitization() {
        assert!(is_valid_printer_address("/dev/ttyUSB0"));
        assert!(is_valid_printer_address("00:11:22:33:44:55"));
        assert!(is_valid_printer_address("COM3"));
        assert!(is_valid_printer_address("My Queue_1.0"));
        assert!(is_valid_printer_address(&"a".repeat(256)));
        assert!(!is_valid_printer_address(""));
        assert!(!is_valid_printer_address(&"a".repeat(257)));
        assert!(!is_valid_printer_address("-oProxyCommand=evil"));
        assert!(!is_valid_printer_address("queue; rm -rf /"));
        assert!(!is_valid_printer_address("bad|pipe"));
        assert!(!is_valid_printer_address("bad`tick`"));
        assert!(!is_valid_printer_address("bad$(cmd)"));
        // OsRawTransport rejects before spawning any process.
        let t = OsRawTransport::new("bad;queue".into());
        assert!(t.write(b"x").is_err());
    }

    #[test]
    fn bluetooth_unavailable_off_android() {
        let t = BluetoothSppTransport::new("00:11:22:33:44:55".into());
        let e = t.write(b"hi").unwrap_err();
        assert!(e.0.contains(SPP_UUID) || e.0.contains("Android"));
    }
}
