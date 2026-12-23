
{ pkgs, lib, config, inputs, ... }:

let
  browsersJson = builtins.fromJSON (builtins.readFile "${pkgs.playwright-driver}/browsers.json");
  chromiumRev = (builtins.head (builtins.filter (b: b.name == "chromium") browsersJson.browsers)).revision;
  chromiumExec = "${pkgs.playwright-driver.browsers}/chromium-${chromiumRev}/chrome-linux64/chrome";
in
{
  languages.rust = {
    enable = true;
    channel = "stable";
    targets = [
      "aarch64-linux-android"
      "armv7-linux-androideabi"
      "x86_64-linux-android"
    ];
  };

  languages.javascript = {
    enable = true;
    npm.enable = true;
  };

  android = {
    enable = true;
    platforms.version = [ "35" "36" ];
    buildTools.version = [ "35.0.0" "36.0.0" ];
    ndk.enable = true;
    ndk.version = [ "27.2.12479018" ];
  };

  packages = with pkgs; [
    just
    pkg-config
    systemd
    sqlx-cli
    cargo-tauri
    webkitgtk_4_1
    libsoup_3
    gtk3
    glib
    cairo
    pango
    gdk-pixbuf
    librsvg
    openssl
    libayatana-appindicator
    xdotool
    playwright-driver.browsers
  ];

  env = {
    CARGO_HOME = "${config.devenv.state}/cargo";
    PLAYWRIGHT_BROWSERS_PATH = "${pkgs.playwright-driver.browsers}";
    PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS = "true";
    PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH = chromiumExec;
    WEBKIT_DISABLE_DMABUF_RENDERER = "1";
    SQLX_OFFLINE = "true";
  };

  enterShell = ''
    echo "--- Hal-Khata Dev Shell Ready ---"
    echo "rustc:        $(which rustc)"
    echo "cargo-tauri:  $(which cargo-tauri)"
    echo "ANDROID_HOME: $ANDROID_HOME"
    echo "Chromium:     $PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH"
  '';
}
