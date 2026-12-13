# b-04 Audit Packet — Unified Counter Hardware

Complete verbatim packet for Goldfish. `git diff` hunks are `git diff HEAD -- <path>`
(untracked/new files via `git diff --no-index /dev/null <path>`, i.e. full contents).

## §1 Verification gates — exact verbatim stdout

### §1.1 `just verify`
```text
cd apps/pos && npx tsc --noEmit
npm notice run npx
npm notice run 'tsc' --noEmit
cd apps/pos/src-tauri && cargo check
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.27s
cd apps/pos && VITE_POS_MODE=mock npx playwright test
npm notice run npx
npm notice run 'playwright' test
[WebServer] npm notice run dev
[WebServer] npm notice run vite --port 1420 --strictPort

Running 126 tests using 2 workers

[WebServer] 4:54:56 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:54:56 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:54:56 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:54:56 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:54:57 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:54:57 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:54:57 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:54:57 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓    1 [mobile-390x844] › tests/b031.spec.ts:19:1 › parseImportInput: fences, prose, trailing commas, string numbers (20.3s)
  ✓    2 [mobile-390x844] › tests/b03.spec.ts:22:1 › generateSku canonical table (20.3s)
[WebServer] 4:54:58 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:54:58 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:54:58 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:54:59 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:54:59 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:54:59 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:54:59 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:54:59 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓    3 [mobile-390x844] › tests/b031.spec.ts:30:1 › parseImportInput: empty price is NaN-invalid (CSV Milk,,10,5 and JSON price "") (2.0s)
  ✓    4 [mobile-390x844] › tests/b03.spec.ts:34:1 › generateSku/generateBatchCode property: formats hold for arbitrary seqs (2.7s)
[WebServer] 4:55:01 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:01 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:01 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:01 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:01 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:01 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓    5 [mobile-390x844] › tests/b031.spec.ts:45:1 › parseImportInput: >1000 rows and >500k chars rejected as invalid_amount (2.0s)
[WebServer] 4:55:02 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:02 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓    6 [mobile-390x844] › tests/b03.spec.ts:47:1 › MockPosApi: blank SKU generated, B01 auto-created, rename preserves SKU (1.7s)
[WebServer] 4:55:02 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:02 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:03 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:03 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:03 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:03 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓    7 [mobile-390x844] › tests/b031.spec.ts:61:1 › parseImportInput: CSV fallback + empty/unparseable are invalid_amount (1.7s)
[WebServer] 4:55:03 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:03 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓    8 [mobile-390x844] › tests/b03.spec.ts:72:1 › MockPosApi: factory barcode FIFO deduction across batches (1.7s)
[WebServer] 4:55:04 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:04 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:04 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:04 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:05 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:05 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓    9 [mobile-390x844] › tests/b031.spec.ts:77:1 › MockPosApi: barcode normalization + duplicate barcodes + roundOff bound (1.7s)
[WebServer] 4:55:05 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:05 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   10 [mobile-390x844] › tests/b03.spec.ts:122:1 › MockPosApi: bulk import row errors, settings bounds, image bounds (1.8s)
[WebServer] 4:55:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:06 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:06 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:06 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   11 [mobile-390x844] › tests/b031.spec.ts:120:1 › autocomplete: no Results heading, max 4 rows, footer, Escape dismisses (1.9s)
[WebServer] 4:55:07 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:07 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   12 [mobile-390x844] › tests/b03.spec.ts:173:1 › bounds overflow: 101st batch and 1001 import rows return typed errors (1.8s)
[WebServer] 4:55:08 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:08 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:08 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:08 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:09 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:09 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:09 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:09 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   13 [mobile-390x844] › tests/b031.spec.ts:131:1 › autocomplete add is 1-tap and clears search for the next item (2.4s)
  ✓   14 [mobile-390x844] › tests/b03.spec.ts:229:1 › store settings sheet: live UPI badge, save updates top bar (2.6s)
[WebServer] 4:55:10 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:10 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:11 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:11 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:11 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:11 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:11 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:11 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   15 [mobile-390x844] › tests/b031.spec.ts:138:1 › roundOff: ₹0.50 accepted with signed display, ₹1.00 rejected (3.1s)
[WebServer] 4:55:13 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:13 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:14 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:14 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   17 [mobile-390x844] › tests/b031.spec.ts:153:1 › negative round-off -0.50 shows signed Round-off -₹0.50 in sheet and receipt (2.6s)
  ✓   16 [mobile-390x844] › tests/b03.spec.ts:241:1 › UPI checkout: prompt without UPI ID, dynamic QR with am=<total> after setup (5.2s)
[WebServer] 4:55:16 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:16 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:16 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:16 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:19 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:19 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:19 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:19 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   18 [mobile-390x844] › tests/b031.spec.ts:165:1 › backend row errors remap via validEntries[e.index]?.index and counts add (never hidden by 0) (1.9s)
[WebServer] 4:55:20 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:20 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:20 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:20 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   19 [mobile-390x844] › tests/b03.spec.ts:263:1 › WhatsApp PNG receipt: download + wa.me popup, New Bill resets (4.1s)
  ✓   20 [mobile-390x844] › tests/b031.spec.ts:194:1 › checkout success auto-scrolls and focuses receipt heading (2.8s)
[WebServer] 4:55:22 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:22 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:22 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:22 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:23 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:23 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:23 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   21 [mobile-390x844] › tests/b03.spec.ts:284:1 › batch QR scan via bill search adds the batch product (2.0s)
[WebServer] 4:55:23 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:24 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:24 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:24 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:24 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:25 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   22 [mobile-390x844] › tests/b031.spec.ts:204:1 › import result resets when import text is edited after a successful import (3.2s)
[WebServer] 4:55:25 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:26 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:26 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:26 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:26 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:27 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   23 [mobile-390x844] › tests/b03.spec.ts:290:1 › stock: product photo upload via canvas, details shows batches + QR label (4.5s)
[WebServer] 4:55:28 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:28 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   24 [mobile-390x844] › tests/b031.spec.ts:219:1 › Cancel buttons on Add Product and Bulk Import sheets (3.5s)
[WebServer] 4:55:29 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:29 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:29 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:29 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:29 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:30 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:30 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   26 [mobile-390x844] › tests/b031.spec.ts:232:1 › bottom nav: 4 tabs equal flex widths, labels never truncated (1.7s)
  ✓   25 [mobile-390x844] › tests/b03.spec.ts:319:1 › stock: bulk JSON import with live validation and atomic row errors (3.3s)
[WebServer] 4:55:31 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   28 [mobile-390x844] › tests/bridge.spec.ts:4:1 › TauriPosApi maps all PosApi methods to command names and IPC payloads (6ms)
[WebServer] 4:55:31 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:32 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:32 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:32 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:32 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   27 [mobile-390x844] › tests/b04.spec.ts:16:1 › b04 Mock: hardware defaults, validation, printer_not_configured, mock printers (1.7s)
[WebServer] 4:55:32 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:32 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:33 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:33 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:33 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:33 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   30 [mobile-390x844] › tests/b04.spec.ts:53:1 › b04 Mock: resolveScanCode duplicate barcode -> variant with unit; empty -> not_found error (1.8s)
  ✓   29 [mobile-390x844] › tests/pos.spec.ts:15:1 › checkout cash shows 58mm receipt with CGST/SGST (3.0s)
[WebServer] 4:55:34 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:35 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:35 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:35 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:35 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:35 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:35 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:35 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   31 [mobile-390x844] › tests/b04.spec.ts:87:1 › settings: Counter Hardware card, printer list, Save & Test Print, auto-print toggle (2.6s)
  ✓   32 [mobile-390x844] › tests/pos.spec.ts:23:1 › held-bill switching: hold then recall restores cart (2.9s)
[WebServer] 4:55:37 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:37 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:37 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:37 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:38 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:38 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   33 [mobile-390x844] › tests/b04.spec.ts:99:1 › settings: desktop HID scanner test captures rapid burst (desktop only) (1.8s)
[WebServer] 4:55:38 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:38 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:39 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:39 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:39 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:39 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:39 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:39 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:39 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  -   35 [mobile-390x844] › tests/b04.spec.ts:116:1 › settings: HID burst over 128 chars is discarded (bounded buffer)
[WebServer] 4:55:40 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:40 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:41 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:41 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:41 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:41 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   34 [mobile-390x844] › tests/pos.spec.ts:32:1 › khata credit checkout then partial repayment reduces balance (5.0s)
[WebServer] 4:55:42 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:43 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:43 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:43 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:43 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:43 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:44 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   36 [mobile-390x844] › tests/b04.spec.ts:138:1 › variant sheet: duplicate barcode scan offers variants with unit, tap adds to cart (4.2s)
[WebServer] 4:55:45 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:45 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:45 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:45 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:45 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:45 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  -   38 [mobile-390x844] › tests/b04.spec.ts:170:1 › desktop HID burst on BillScreen adds to cart; ignored while Settings/Checkout open
[WebServer] 4:55:46 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:46 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:47 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:47 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:47 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  -   39 [mobile-390x844] › tests/b04.spec.ts:192:1 › desktop HID burst ignored while Variant sheet open
  ✓   37 [mobile-390x844] › tests/pos.spec.ts:53:1 › restock updates inventory and insights reflect a sale (5.5s)
[WebServer] 4:55:48 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:48 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:49 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:49 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   40 [mobile-390x844] › tests/property.spec.ts:37:1 › locked paise formulas hold for arbitrary carts (1.6s)
  ✓   42 [mobile-390x844] › tests/property.spec.ts:76:1 › MockPosApi checkout invariants hold for arbitrary valid sales (204ms)
  ✓   43 [mobile-390x844] › tests/property.spec.ts:117:1 › MockPosApi rejects invalid paise and empty-cart checkout without throwing (4ms)
  ✓   44 [mobile-390x844] › tests/property.spec.ts:130:1 › qty rules: pcs rejects fractional, kg/g/ltr accept fractional (fast-check) (112ms)
  ✓   45 [mobile-390x844] › tests/property.spec.ts:169:1 › unitPricePaise > mrpPaise rejected on addProduct and updateProduct (fast-check) (74ms)
[WebServer] 4:55:49 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   46 [mobile-390x844] › tests/property.spec.ts:204:1 › signed roundOffPaise accepted (negative/zero/positive), discountPaise < 0 rejected (fast-check) (113ms)
  ✓   47 [mobile-390x844] › tests/property.spec.ts:248:1 › max_held_bills = 3: 4th hold returns max_held_bills (4ms)
  ✓   41 [mobile-390x844] › tests/pos.spec.ts:72:1 › insights renders — for a zero-velocity (daysLeft null) product (2.0s)
  ✓   48 [mobile-390x844] › tests/property.spec.ts:268:1 › max_cart_items = 200: 201st distinct line returns max_cart_items (267ms)
[WebServer] 4:55:50 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:50 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:53 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:53 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:53 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   49 [mobile-390x844] › tests/pos.spec.ts:78:1 › UI shows inline feedback when recordPayment returns invalid_amount (2.6s)
[WebServer] 4:55:54 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:54 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   50 [mobile-390x844] › tests/property.spec.ts:295:1 › max_invoices = 1000: FIFO evicts oldest, counter billing never blocks (3.5s)
  ✓   52 [mobile-390x844] › tests/property.spec.ts:325:1 › max_products = 10000: addProduct at cap returns max_products (57ms)
[WebServer] 4:55:55 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   53 [mobile-390x844] › tests/property.spec.ts:363:1 › invalid_gst_rate on addProduct and updateProduct (bounded fast-check) (66ms)
[WebServer] 4:55:55 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   54 [mobile-390x844] › tests/property.spec.ts:383:1 › invalid_payment_mode, customer_required, and credit not_found at checkout (53ms)
  ✓   55 [mobile-390x844] › tests/property.spec.ts:411:1 › not_found for unknown productId/customerId across the API (bounded fast-check) (109ms)
  ✓   56 [mobile-390x844] › tests/property.spec.ts:435:1 › holdBill on an empty cart returns empty_cart (1ms)
  ✓   57 [mobile-390x844] › tests/property.spec.ts:442:1 › oversell: checkout with qty > stockQty succeeds, stock may go negative (fast-check) (66ms)
  ✓   58 [mobile-390x844] › tests/property.spec.ts:462:1 › recordPayment above credit balance leaves advance credit (negative balance) (fast-check) (44ms)
  ✓   59 [mobile-390x844] › tests/property.spec.ts:480:1 › paise rejection: NaN, Infinity, and non-integer floats are not safe integers (128ms)
[WebServer] 4:55:56 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:56 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   60 [mobile-390x844] › tests/smoke.spec.ts:3:1 › app boots in mock mode (976ms)
  ✓   51 [mobile-390x844] › tests/pos.spec.ts:86:1 › UI shows inline feedback when holdBill returns max_held_bills (3.8s)
[WebServer] 4:55:58 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:58 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:58 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:58 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:55:58 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:58 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   61 [desktop-1280x800] › tests/b03.spec.ts:22:1 › generateSku canonical table (1.8s)
[WebServer] 4:55:59 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:55:59 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:00 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:00 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:00 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:00 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:01 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   63 [desktop-1280x800] › tests/b03.spec.ts:34:1 › generateSku/generateBatchCode property: formats hold for arbitrary seqs (2.3s)
[WebServer] 4:56:02 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:02 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:02 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:02 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   62 [mobile-390x844] › tests/pos.spec.ts:97:1 › tap targets >=44px, sticky checkout bar, and responsive layout across screens (4.7s)
[WebServer] 4:56:02 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:03 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   64 [desktop-1280x800] › tests/b03.spec.ts:47:1 › MockPosApi: blank SKU generated, B01 auto-created, rename preserves SKU (1.7s)
[WebServer] 4:56:03 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:03 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:04 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:04 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:04 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:04 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:04 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:04 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   66 [desktop-1280x800] › tests/b03.spec.ts:72:1 › MockPosApi: factory barcode FIFO deduction across batches (1.6s)
[WebServer] 4:56:05 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:05 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   65 [mobile-390x844] › tests/pos.spec.ts:146:1 › UPI checkout with discount and round-off shows adjusted receipt total (3.0s)
[WebServer] 4:56:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:06 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   67 [desktop-1280x800] › tests/b03.spec.ts:122:1 › MockPosApi: bulk import row errors, settings bounds, image bounds (1.9s)
[WebServer] 4:56:06 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:07 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:07 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:07 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:07 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:08 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:08 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:08 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   69 [desktop-1280x800] › tests/b03.spec.ts:173:1 › bounds overflow: 101st batch and 1001 import rows return typed errors (2.1s)
[WebServer] 4:56:09 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:09 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:10 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:10 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   68 [mobile-390x844] › tests/pos.spec.ts:158:1 › Add/Edit Product UI flows create and rename a product (5.0s)
  ✓   70 [desktop-1280x800] › tests/b03.spec.ts:229:1 › store settings sheet: live UPI badge, save updates top bar (2.3s)
[WebServer] 4:56:12 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:12 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:12 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:12 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:12 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:12 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:13 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:13 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   72 [desktop-1280x800] › tests/b031.spec.ts:19:1 › parseImportInput: fences, prose, trailing commas, string numbers (2.0s)
[WebServer] 4:56:14 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:14 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:14 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:14 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   73 [desktop-1280x800] › tests/b031.spec.ts:30:1 › parseImportInput: empty price is NaN-invalid (CSV Milk,,10,5 and JSON price "") (1.6s)
[WebServer] 4:56:15 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:15 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:16 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:16 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   74 [desktop-1280x800] › tests/b031.spec.ts:45:1 › parseImportInput: >1000 rows and >500k chars rejected as invalid_amount (1.5s)
  ✓   71 [desktop-1280x800] › tests/b03.spec.ts:241:1 › UPI checkout: prompt without UPI ID, dynamic QR with am=<total> after setup (5.7s)
[WebServer] 4:56:17 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:17 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:17 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:17 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:18 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:18 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:18 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:18 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   75 [desktop-1280x800] › tests/b031.spec.ts:61:1 › parseImportInput: CSV fallback + empty/unparseable are invalid_amount (1.9s)
[WebServer] 4:56:19 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:19 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:19 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:19 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   77 [desktop-1280x800] › tests/b031.spec.ts:77:1 › MockPosApi: barcode normalization + duplicate barcodes + roundOff bound (1.5s)
[WebServer] 4:56:20 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:20 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   76 [desktop-1280x800] › tests/b03.spec.ts:263:1 › WhatsApp PNG receipt: download + wa.me popup, New Bill resets (4.0s)
[WebServer] 4:56:21 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:21 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   78 [desktop-1280x800] › tests/b031.spec.ts:120:1 › autocomplete: no Results heading, max 4 rows, footer, Escape dismisses (1.8s)
[WebServer] 4:56:21 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:21 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:22 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:22 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:22 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:22 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   79 [desktop-1280x800] › tests/b03.spec.ts:284:1 › batch QR scan via bill search adds the batch product (2.3s)
[WebServer] 4:56:23 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:23 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:23 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   80 [desktop-1280x800] › tests/b031.spec.ts:131:1 › autocomplete add is 1-tap and clears search for the next item (2.3s)
[WebServer] 4:56:24 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:24 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:24 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:24 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:24 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:27 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:27 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:27 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   82 [desktop-1280x800] › tests/b031.spec.ts:138:1 › roundOff: ₹0.50 accepted with signed display, ₹1.00 rejected (2.9s)
[WebServer] 4:56:29 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:29 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   81 [desktop-1280x800] › tests/b03.spec.ts:290:1 › stock: product photo upload via canvas, details shows batches + QR label (4.8s)
[WebServer] 4:56:30 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:30 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:30 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:30 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:31 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:31 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:31 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   83 [desktop-1280x800] › tests/b031.spec.ts:153:1 › negative round-off -0.50 shows signed Round-off -₹0.50 in sheet and receipt (2.8s)
[WebServer] 4:56:32 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:32 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:33 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   84 [desktop-1280x800] › tests/b03.spec.ts:319:1 › stock: bulk JSON import with live validation and atomic row errors (3.3s)
[WebServer] 4:56:33 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   85 [desktop-1280x800] › tests/b031.spec.ts:165:1 › backend row errors remap via validEntries[e.index]?.index and counts add (never hidden by 0) (1.8s)
[WebServer] 4:56:34 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:34 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:34 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:34 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:34 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:34 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   86 [desktop-1280x800] › tests/b04.spec.ts:16:1 › b04 Mock: hardware defaults, validation, printer_not_configured, mock printers (2.0s)
[WebServer] 4:56:35 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:35 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:35 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:35 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:36 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:36 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   88 [desktop-1280x800] › tests/b04.spec.ts:53:1 › b04 Mock: resolveScanCode duplicate barcode -> variant with unit; empty -> not_found error (1.5s)
  ✓   87 [desktop-1280x800] › tests/b031.spec.ts:194:1 › checkout success auto-scrolls and focuses receipt heading (3.3s)
[WebServer] 4:56:37 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:37 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:37 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:37 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:38 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:38 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:38 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:38 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:38 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓   89 [desktop-1280x800] › tests/b04.spec.ts:87:1 › settings: Counter Hardware card, printer list, Save & Test Print, auto-print toggle (2.5s)
  ✓   90 [desktop-1280x800] › tests/b031.spec.ts:204:1 › import result resets when import text is edited after a successful import (3.1s)
[WebServer] 4:56:39 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:39 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:40 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:40 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:40 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:40 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   91 [desktop-1280x800] › tests/b04.spec.ts:99:1 › settings: desktop HID scanner test captures rapid burst (desktop only) (2.0s)
[WebServer] 4:56:41 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:41 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:41 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:42 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:42 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:42 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:42 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   93 [desktop-1280x800] › tests/b04.spec.ts:116:1 › settings: HID burst over 128 chars is discarded (bounded buffer) (1.9s)
  ✓   92 [desktop-1280x800] › tests/b031.spec.ts:219:1 › Cancel buttons on Add Product and Bulk Import sheets (3.9s)
[WebServer] 4:56:43 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:43 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:44 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:44 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:44 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:44 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:45 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:45 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:45 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   95 [desktop-1280x800] › tests/b031.spec.ts:232:1 › bottom nav: 4 tabs equal flex widths, labels never truncated (2.1s)
  ✓   96 [desktop-1280x800] › tests/bridge.spec.ts:4:1 › TauriPosApi maps all PosApi methods to command names and IPC payloads (11ms)
[WebServer] 4:56:46 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:46 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:46 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:46 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:47 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:47 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   94 [desktop-1280x800] › tests/b04.spec.ts:138:1 › variant sheet: duplicate barcode scan offers variants with unit, tap adds to cart (4.5s)
[WebServer] 4:56:48 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:48 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   97 [desktop-1280x800] › tests/pos.spec.ts:15:1 › checkout cash shows 58mm receipt with CGST/SGST (2.8s)
[WebServer] 4:56:49 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:49 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:49 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:49 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:50 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:50 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   98 [desktop-1280x800] › tests/b04.spec.ts:170:1 › desktop HID burst on BillScreen adds to cart; ignored while Settings/Checkout open (2.7s)
[WebServer] 4:56:51 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:51 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓   99 [desktop-1280x800] › tests/pos.spec.ts:23:1 › held-bill switching: hold then recall restores cart (3.0s)
[WebServer] 4:56:51 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:51 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:52 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:52 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:52 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:52 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:52 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:53 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:53 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:53 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:53 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:53 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓  100 [desktop-1280x800] › tests/b04.spec.ts:192:1 › desktop HID burst ignored while Variant sheet open (4.4s)
[WebServer] 4:56:55 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓  102 [desktop-1280x800] › tests/property.spec.ts:37:1 › locked paise formulas hold for arbitrary carts (1.4s)
  ✓  103 [desktop-1280x800] › tests/property.spec.ts:76:1 › MockPosApi checkout invariants hold for arbitrary valid sales (176ms)
  ✓  104 [desktop-1280x800] › tests/property.spec.ts:117:1 › MockPosApi rejects invalid paise and empty-cart checkout without throwing (9ms)
  ✓  105 [desktop-1280x800] › tests/property.spec.ts:130:1 › qty rules: pcs rejects fractional, kg/g/ltr accept fractional (fast-check) (128ms)
  ✓  106 [desktop-1280x800] › tests/property.spec.ts:169:1 › unitPricePaise > mrpPaise rejected on addProduct and updateProduct (fast-check) (58ms)
  ✓  107 [desktop-1280x800] › tests/property.spec.ts:204:1 › signed roundOffPaise accepted (negative/zero/positive), discountPaise < 0 rejected (fast-check) (117ms)
  ✓  108 [desktop-1280x800] › tests/property.spec.ts:248:1 › max_held_bills = 3: 4th hold returns max_held_bills (6ms)
  ✓  101 [desktop-1280x800] › tests/pos.spec.ts:32:1 › khata credit checkout then partial repayment reduces balance (5.0s)
  ✓  109 [desktop-1280x800] › tests/property.spec.ts:268:1 › max_cart_items = 200: 201st distinct line returns max_cart_items (323ms)
[WebServer] 4:56:57 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:57 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:58 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:56:58 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:56:58 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓  111 [desktop-1280x800] › tests/property.spec.ts:295:1 › max_invoices = 1000: FIFO evicts oldest, counter billing never blocks (3.0s)
  ✓  112 [desktop-1280x800] › tests/property.spec.ts:325:1 › max_products = 10000: addProduct at cap returns max_products (47ms)
[WebServer] 4:57:01 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓  113 [desktop-1280x800] › tests/property.spec.ts:363:1 › invalid_gst_rate on addProduct and updateProduct (bounded fast-check) (64ms)
[WebServer] 4:57:01 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓  114 [desktop-1280x800] › tests/property.spec.ts:383:1 › invalid_payment_mode, customer_required, and credit not_found at checkout (54ms)
  ✓  115 [desktop-1280x800] › tests/property.spec.ts:411:1 › not_found for unknown productId/customerId across the API (bounded fast-check) (148ms)
  ✓  116 [desktop-1280x800] › tests/property.spec.ts:435:1 › holdBill on an empty cart returns empty_cart (1ms)
  ✓  117 [desktop-1280x800] › tests/property.spec.ts:442:1 › oversell: checkout with qty > stockQty succeeds, stock may go negative (fast-check) (64ms)
  ✓  118 [desktop-1280x800] › tests/property.spec.ts:462:1 › recordPayment above credit balance leaves advance credit (negative balance) (fast-check) (41ms)
  ✓  119 [desktop-1280x800] › tests/property.spec.ts:480:1 › paise rejection: NaN, Infinity, and non-integer floats are not safe integers (154ms)
[WebServer] 4:57:03 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:03 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓  120 [desktop-1280x800] › tests/smoke.spec.ts:3:1 › app boots in mock mode (1.0s)
[WebServer] 4:57:03 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓  110 [desktop-1280x800] › tests/pos.spec.ts:53:1 › restock updates inventory and insights reflect a sale (5.2s)
[WebServer] 4:57:04 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:04 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:57:04 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:04 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:57:05 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓  121 [desktop-1280x800] › tests/pos.spec.ts:72:1 › insights renders — for a zero-velocity (daysLeft null) product (1.7s)
[WebServer] 4:57:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:06 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:57:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:06 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:57:06 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓  122 [desktop-1280x800] › tests/pos.spec.ts:78:1 › UI shows inline feedback when recordPayment returns invalid_amount (2.0s)
[WebServer] 4:57:08 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:08 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:57:08 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:08 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓  123 [desktop-1280x800] › tests/pos.spec.ts:86:1 › UI shows inline feedback when holdBill returns max_held_bills (3.3s)
[WebServer] 4:57:11 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:11 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:57:11 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:11 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:57:13 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:13 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:14 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓  124 [desktop-1280x800] › tests/pos.spec.ts:97:1 › tap targets >=44px, sticky checkout bar, and responsive layout across screens (3.7s)
[WebServer] 4:57:15 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:15 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:57:15 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:15 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
  ✓  125 [desktop-1280x800] › tests/pos.spec.ts:146:1 › UPI checkout with discount and round-off shows adjusted receipt total (2.5s)
[WebServer] 4:57:17 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:17 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:57:18 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
[WebServer] 4:57:18 AM [vite] (client) [console.warn] Popover: children must contain a <button> or [role="button"] element. The popover trigger implements the button + dialog ARIA pattern.
[WebServer] 4:57:18 AM [vite] (client) [console.warn] Theme: "hal-khata-pos" is using runtime style injection. For better performance, build the theme:
[WebServer] 
[WebServer]   npx @astryxdesign/cli theme build <the file that defines it> --detail full
[WebServer] 
[WebServer] and use the import lines it prints for the built .js and .css. A theme from an Astryx theme package ships both built: its /built entry and its theme.css (see the package README).
  ✓  126 [desktop-1280x800] › tests/pos.spec.ts:158:1 › Add/Edit Product UI flows create and rename a product (3.3s)

  3 skipped
  123 passed (2.6m)
cd apps/pos/src-tauri && cargo test
   Compiling app v0.1.0 (/home/m/hal-khata/apps/pos/src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 9.58s
     Running unittests src/lib.rs (target/debug/build/app/ba2d71ca1475e722/out/app_lib-ba2d71ca1475e722)

running 43 tests
test escpos::tests::test_58mm_header_wrapping ... ok
test escpos::tests::test_80mm_item_wrapping ... ok
test escpos::tests::test_58mm_vs_80mm_column_counts ... ok
test escpos::tests::test_exact_byte_sequence_init_cut ... ok
test escpos::tests::test_rupee_symbol_fallback ... ok
test printer::tests::bluetooth_unavailable_off_android ... ok
test printer::tests::printer_address_sanitization ... ok
test printer::tests::windows_com10_routes_to_serial_not_osraw ... ok
test tests::auto_print_payload_unwraps_to_print_result ... ok
test printer::tests::bounds_and_spp_uuid ... ok
test tests::b03_canonical_sku_and_batch_codes ... ok
test tests::all_19_core_handlers_smoke ... ok
test tests::b031_roundoff_bound_formula_negative_airlock_and_barcode_normalization ... ok
test tests::b03_migration_rerun_on_same_file_is_idempotent ... ok
test tests::b04_hardware_airlocks ... ok
test tests::b03_settings_import_image_scan_and_fifo ... ok
test tests::b031_migration_0003_idempotent_and_normalizes_empty_barcode ... ok
test tests::backup_vacuum_into_and_restore_integrity ... ok
test tests::boundary_error_codes ... ok
test tests::cart_add_locks_batch_id_option_a ... ok
test tests::cart_held_state_transitions_and_not_found_prechecks ... ok
test tests::b03_overflow_bounds_and_batch_incrementing ... ok
test tests::checkout_precommit_error_paths ... ok
test tests::checkout_rollback_preserves_cart_and_writes_no_invoice ... ok
test tests::checkout_rejects_unrepresentable_qty_and_amount_overflow ... ok
test tests::format_iso_known_epochs ... ok
test tests::checkout_unknown_customer_rejected_any_mode ... ok
test tests::gst_parity_credit_only_charge_and_stock_ledger ... ok
test tests::held_bill_hold_rejects_serialization_failure_and_non_finite_qty ... ok
test tests::in_memory_init_no_wal_panic_and_fk_on_every_connection ... ok
test tests::insights_days_left_none_some_and_clamped_zero ... ok
test tests::ipc_serialization_shapes ... ok
test tests::line_gross_rejects_unrepresentable_values ... ok
test tests::line_gross_rounds_half_away_from_zero ... ok
test tests::insights_exact_arithmetic_beyond_f64_integer_range ... ok
test tests::migrations_apply_with_pragmas_and_version_cap ... ok
test tests::product_add_rolls_back_product_when_ledger_fails ... ok
test tests::scan_resolution_wire_casing_camel_case ... ok
test tests::stock_in_and_cart_add_reject_quantity_sum_overflow ... ok
test tests::product_update_records_stock_ledger_delta_atomically ... ok
test tests::stock_in_rolls_back_when_ledger_fails ... ok
test tests::capacity_checks_are_atomic ... ok
test tests::capacity_caps ... ok

test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 2.84s

     Running unittests src/main.rs (target/debug/build/app/02f34ecc1e1709e9/out/app-02f34ecc1e1709e9)

running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

   Doc-tests app_lib

running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

EXIT:0
```

### §1.2 `cd apps/pos && npm run build`
```text
npm notice run build
npm notice run vite build
vite v8.4.2 building client environment for production...
transforming...
✓ 3061 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                                                     0.49 kB │ gzip:   0.31 kB
dist/assets/jetbrains-mono-greek-400-normal-C190GLew.woff2          4.22 kB
dist/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2          4.28 kB
dist/assets/jetbrains-mono-greek-700-normal-C6CZE3T8.woff2          4.30 kB
dist/assets/jetbrains-mono-greek-600-normal-H7WoG9Et.woff2          4.30 kB
dist/assets/jetbrains-mono-cyrillic-400-normal-BEIGL1Tu.woff2       5.32 kB
dist/assets/jetbrains-mono-cyrillic-700-normal-BWTpRfYl.woff2       5.33 kB
dist/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2       5.35 kB
dist/assets/jetbrains-mono-cyrillic-600-normal-EVf6-Yzo.woff2       5.38 kB
dist/assets/poppins-latin-ext-700-normal-cby-RkWa.woff2             5.43 kB
dist/assets/poppins-latin-ext-500-normal-CK-6C4Hw.woff2             5.48 kB
dist/assets/poppins-latin-ext-600-normal-CAhIAdZj.woff2             5.52 kB
dist/assets/poppins-latin-ext-400-normal-by3JarPu.woff2             5.64 kB
dist/assets/figtree-latin-ext-500-normal-Du0rIuHj.woff2             6.15 kB
dist/assets/figtree-latin-ext-700-normal-CS4sQkGV.woff2             6.17 kB
dist/assets/figtree-latin-ext-400-normal-CXAzuTZb.woff2             6.18 kB
dist/assets/figtree-latin-ext-600-normal-DJlfifZj.woff2             6.24 kB
dist/assets/jetbrains-mono-latin-ext-400-normal-Bc8Ftmh3.woff2      7.33 kB
dist/assets/jetbrains-mono-latin-ext-700-normal-CZipNAKV.woff2      7.47 kB
dist/assets/jetbrains-mono-latin-ext-600-normal-BfB_LPfz.woff2      7.51 kB
dist/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2      7.52 kB
dist/assets/poppins-latin-500-normal-C8OXljZJ.woff2                 7.74 kB
dist/assets/poppins-latin-700-normal-Qrb0O0WB.woff2                 7.81 kB
dist/assets/poppins-latin-400-normal-cpxAROuN.woff2                 7.88 kB
dist/assets/poppins-latin-600-normal-zEkxB9Mr.woff2                 8.00 kB
dist/assets/crimson-text-vietnamese-600-normal-BJfebwzp.woff2       8.62 kB
dist/assets/crimson-text-vietnamese-400-normal-rDtJSp__.woff2       8.78 kB
dist/assets/crimson-text-vietnamese-700-normal-B8_F2XH_.woff2       8.89 kB
dist/assets/figtree-latin-700-normal-th6qEP7c.woff2                11.37 kB
dist/assets/figtree-latin-400-normal-g7Dtegnw.woff2                11.38 kB
dist/assets/figtree-latin-500-normal-BWnGEVsr.woff2                11.43 kB
dist/assets/figtree-latin-600-normal-Cv_xCTDl.woff2                11.54 kB
dist/assets/crimson-text-latin-ext-400-normal-B_IkVVOe.woff2       20.21 kB
dist/assets/crimson-text-latin-ext-700-normal-BCTgeWT0.woff2       20.83 kB
dist/assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2         21.16 kB
dist/assets/crimson-text-latin-ext-600-normal-kNIrfWdF.woff2       21.26 kB
dist/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2         21.83 kB
dist/assets/jetbrains-mono-latin-600-normal-C8RAYTDA.woff2         21.86 kB
dist/assets/jetbrains-mono-latin-700-normal-BYuf6tUa.woff2         21.90 kB
dist/assets/crimson-text-latin-400-normal-pRLgj_b_.woff2           25.18 kB
dist/assets/crimson-text-latin-700-normal-Stku49pw.woff2           25.54 kB
dist/assets/crimson-text-latin-600-normal-BLvyr2CS.woff2           26.01 kB
dist/assets/poppins-devanagari-500-normal-BIdkeU1p.woff2           39.08 kB
dist/assets/poppins-devanagari-700-normal-O-jipLrW.woff2           39.25 kB
dist/assets/poppins-devanagari-600-normal-STEjXBNN.woff2           39.29 kB
dist/assets/poppins-devanagari-400-normal-CJDn6rn8.woff2           39.66 kB
dist/assets/index-thr4JQkJ.css                                    501.78 kB │ gzip:  82.49 kB
dist/assets/MenuBottomSheet-CZax81-r.js                             0.70 kB │ gzip:   0.43 kB
dist/assets/SelectorBottomSheetFrame-BTNlh4kG.js                    0.84 kB │ gzip:   0.50 kB
dist/assets/cutText-DBPZwc5a.js                                     1.25 kB │ gzip:   0.70 kB
dist/assets/MenuBottomSheetActionList-CVMnYCWa.js                   2.76 kB │ gzip:   1.39 kB
dist/assets/MobileNav-D9rwzm6s.js                                   5.84 kB │ gzip:   2.97 kB
dist/assets/SwipeActionsLayer-g4gkyV3P.js                          97.07 kB │ gzip:  29.03 kB
dist/assets/index-C5QFOh3V.js                                   1,238.50 kB │ gzip: 385.89 kB

[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 758ms
exit:0
```

### §1.3 `npx astryx doctor --built dist`
```text
npm notice run npx
npm notice run 'astryx' doctor --built dist
astryx doctor
Each check: status, id, label, message (or brief), fix

[ok]    node-version - Node.js version - Node v22.23.4 meets the minimum (>=22.13.0).
[ok]    core-installed - @astryxdesign/core installed - @astryxdesign/core resolved (v0.7.22).
[ok]    core-stylesheets - Core's component styles loaded - src/main.tsx loads @astryxdesign/core/astryx.css, Core's
        component styles.
[ok]    version-alignment - @astryxdesign/core <-> @astryxdesign/cli alignment - @astryxdesign/core v0.7.22 is in step
        with @astryxdesign/cli v0.7.22.
[ok]    themes - Theme packages - App themes come from the generated theme module, and every theme check passes.
[ok]    theme-owners - Theme owners and built imports - 2 added themes resolve to built modules and stylesheets, every
        built module loads, and every relative import of a package theme names a file its package ships.
[ok]    theme-module - Generated theme module - src/astryx-themes.ts has the generated marker and exactly matches its
        record.
[ok]    theme-module-import - App imports the theme module - Project source imports src/astryx-themes.ts.
[ok]    theme-stylesheet-imports - Built theme stylesheet imports - Every added built module import is paired with its
        stylesheet import.
[ok]    theme-local-builds - Local theme build freshness - No added local themes need a freshness check.
[ok]    theme-setting-effects - Theme settings that show - No added local themes to check.
[ok]    theme-private-variables - Private theme variables - No added theme input sets a private --_* variable directly.
[ok]    theme-core-peers - Theme Core peer compatibility - Every added package theme accepts the installed
        @astryxdesign/core version.
[ok]    theme-default - Default added theme - Default theme "y2k" is added.
[ok]    theme-fonts - Theme font loading - Every named non-system font is loaded by an @font-face rule or a font service
        URL that names it.
[ok]    theme-global-rules - Cross-theme global CSS rules - No added themes write different rules for the same selector
        outside their own scope.
[info]  config - astryx.config.mjs - No astryx.config.mjs found - using defaults.
[info]  implicit-integrations - Implicitly linked integrations - None - no installed dependency ships an
        astryx.integration.* manifest.
[info]  configured-integrations - Configured integrations - No integration is named in astryx.config.
[info]  provider-identity - Integration provider identity - None - no loaded integration has a provider identity.
[info]  integration-issues - Integration contributions - No integration is loaded, so there are no integration
        contributions to check.
[info]  button-actions - Button actions - Not checked: `src/App.tsx` may listen for a press through the DOM, so a script
        may act on a button in a way doctor cannot read.
[info]  core-props - Core props - Not checked: TypeScript 7.0.2 is installed in this project, but it has no JavaScript
        compiler API (`createProgram`) to read types with (TypeScript 7 ships none), so the props were not checked. On
        TypeScript 7, add its TypeScript 6 API package (`npm install -D @typescript/typescript6`); otherwise install
        TypeScript 5.0 through 6 (`npm install -D typescript@6`). Then run this check again.
[ok]    agent-docs - AI agent docs - Astryx agent docs section present in AGENTS.md.
[ok]    peer-deps - @astryxdesign/core peer dependencies - All peer dependencies satisfied (@stylexjs/stylex, react,
        react-dom).
[info]  package-manager - Package manager - Detected package manager: npm.
[info]  cli-command - CLI command - No loaded integration declares a cliCommand, so printed commands start with `npx
        astryx`.
[info]  gather-cache - Kept catalog cache - 56 entries (8.8 MB) in /home/m/.cache/astryx/catalogs. `npx astryx doctor
        --json` lists every kept item and the size limits. To clear the caches, run: rm -rf
        /home/m/.cache/astryx/catalogs /home/m/.cache/astryx/transpiled.
[info]  newest-release - Newest release - Newest release unknown: no update check recorded here. Only a copy installed
        for the computer checks, daily in the background after a command; a project's copy changes only when the project
        upgrades it; a tool running its own copy picks its release.
[ok]    cli-on-path - `astryx` on the search path - `astryx` runs /home/m/hal-khata/apps/pos/node_modules/.bin/astryx
        (CLI 0.7.22).
[info]  computer-integrations - Integrations installed for this computer - No integration installed for this computer is
        missing from this project.
[ok]    authoring-docs - Authoring docs - All 20 authoring schemas are readable in `npx astryx docs
        authoring/field-reference`.
[ok]    cli-docs - CLI docs - All 104 CLI docs are readable: 84 in the `npx astryx docs cli` tree and 20 in `npx astryx
        docs authoring/field-reference`.
[ok]    docs-tree - Docs tree - The docs tree has 205 docs in 33 sections (14 at the top), each at one route.
[ok]    docs-progressive-disclosure - Documentation navigation and size - 121 topics: every section index and section
        fits in one 32 KB read.
[ok]    built-astryx-usage - Built output uses Astryx - Read 0 source files and 9 built files: Astryx styles in
        assets/index-C5QFOh3V.js, assets/index-thr4JQkJ.css.
[ok]    built-astryx-styles - Built output carries Core's component styles - Core's component styles are in
        assets/index-thr4JQkJ.css.
[info]  built-astryx-purity - Source uses Astryx well - Not inspected: 0 source files under dist and no JSX read among
        them, so components, icons and styles were not checked. A bundle or other build output is not source. - fix: Run
        `npx astryx doctor --built <project folder>` on the folder that holds the page's source.

summary
pass: 25, warn: 0, fail: 0, info: 13

All checks passed. Your Astryx setup looks healthy.
exit:0
```

### §1.4 `cargo check --target aarch64-linux-android` (src-tauri)
```text
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.24s
exit:0
```

### §1.5 `grep '"identifier": "com.halkhata.pos"' apps/pos/src-tauri/tauri.conf.json`
```text
  "identifier": "com.halkhata.pos",
```

## §2 Changed files

- `apps/pos/src-tauri/migrations/0004_counter_hardware.sql`
- `apps/pos/src-tauri/src/escpos.rs`
- `apps/pos/src-tauri/src/printer.rs`
- `apps/pos/src-tauri/gen/android/app/src/main/java/com/halkhata/pos/PrinterHelper.kt`
- `apps/pos/src-tauri/gen/android/app/src/main/AndroidManifest.xml`
- `apps/pos/src-tauri/Cargo.toml`
- `apps/pos/src-tauri/tauri.conf.json`
- `apps/pos/src-tauri/capabilities/default.json`
- `apps/pos/src-tauri/capabilities/mobile.json`
- `apps/pos/package.json`
- `apps/pos/src-tauri/src/lib.rs`
- `apps/pos/src/services/posApi.ts`
- `apps/pos/src/App.tsx`
- `apps/pos/src/utils/scannerHook.ts`
- `apps/pos/index.html`
- `apps/pos/tests/b04.spec.ts`
- `apps/pos/tests/b03.spec.ts`
- `apps/pos/tests/bridge.spec.ts`
- `.agent/plan/b-04-spec.md`

Note: scanner hook path is `apps/pos/src/utils/scannerHook.ts` (NOT `src-tauri/...`).
`PrinterHelper.kt` (`apps/pos/src-tauri/gen/android/app/src/main/java/com/halkhata/pos/PrinterHelper.kt`) is listed here in §2 and diffed in §5.

## §3 Code invariants (verbatim evidence)

### lib.rs — ScanResolution derive + serde (PartialEq only, NO Eq; camelCase every variant)
```rust
pub enum ScanResolution {
    #[serde(rename_all = "camelCase")]
    Batch {
        product_id: String,
        product_name: String,
        sku: String,
        batch_id: String,
        batch_code: String,
    },
    #[serde(rename_all = "camelCase")]
    Product {
        product_id: String,
        product_name: String,
        sku: String,
        batch_id: Option<String>,
        batch_code: Option<String>,
    },
    #[serde(rename_all = "camelCase")]
    Variant {
        products: Vec<ScanVariantItem>,
    },
    #[serde(rename_all = "camelCase")]
    NotFound {
        code: String,
    },
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ScanVariantItem {
    pub product_id: String,
    pub product_name: String,
    pub sku: String,
    pub stock_qty: f64,
// `PartialEq` only (no `Eq`): ScanVariantItem holds `stock_qty: f64`.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "type", rename_all = "snake_case")]
pub enum ScanResolution {
```

### lib.rs — checkout auto-print spawn (gated ONLY on settings.auto_print)
```rust
fn auto_print_payload(settings: &StoreSettings, printed: PosResult<PrintResult>) -> PrintResult {
    if settings.printer_type == "none" {
        return PrintResult {
            success: false,
            message: Some("Auto-print enabled, but no printer is configured in Store Settings.".into()),
        };
    }
    if printed.ok {
        printed.value.unwrap_or(PrintResult { success: true, message: None })
    } else {
        PrintResult {
            success: false,
            message: Some(printed.error.map(|e| e.message).unwrap_or_else(|| "Printer offline".into())),
        }
    }
}

#[tauri::command]
async fn checkout(
    app: tauri::AppHandle,
    input: CheckoutInput,
) -> Result<PosResult<Invoice>, String> {
    let state = app.state::<DbState>();
    let result = checkout_core(&state, input).await;
    // Auto-print hook (D5): fire-and-forget after commit; checkout never fails.
    if result.ok {
        if let Some(inv) = &result.value {
            if let Some(settings) = store_settings_get_core(&state).await.value {
                if settings.auto_print {
                    let app_handle = app.clone();
                    let invoice_id = inv.id.clone();
                    let state_for_print = (*state).clone();
                    let settings_for_event = settings.clone();
                    tauri::async_runtime::spawn(async move {
                        let printed = if settings_for_event.printer_type == "none" {
                            PosResult::err(PosApiErrorCode::PrinterNotConfigured, "Auto-print enabled, but no printer is configured in Store Settings.")
                        } else {
                            print_receipt_core(&state_for_print, &invoice_id).await
                        };
                        // Payload is exactly PrintResult (not PosResult<PrintResult>).
                        let payload = auto_print_payload(&settings_for_event, printed);
                        let _ = app_handle.emit("printer:auto-print-result", payload);
                    });
                }
            }
        }
    }
    Ok(result)
}
#[tauri::command]
async fn insights_list(app: tauri::AppHandle) -> Result<PosResult<Vec<StockInsight>>, String> {
    let state = app.state::<DbState>();
```

### lib.rs — Option A cart_add_core/cart_add signatures
```rust
async fn cart_add_core(state: &DbState, product_id: String, qty: f64, batch_id: Option<String>) -> PosResult<Vec<CartItem>> {
    let mut tx = match state.pool.begin_with("BEGIN IMMEDIATE").await {
        Ok(t) => t,
async fn cart_add(
    app: tauri::AppHandle,
    product_id: String,
    qty: f64,
    batch_id: Option<String>,
) -> Result<PosResult<Vec<CartItem>>, String> {
    let state = app.state::<DbState>();
    Ok(cart_add_core(&state, product_id, qty, batch_id).await)
}
```

### App.tsx — listen<PrintResult> cancelled guard (top-level App shell)
```tsx
  useEffect(() => {
    let cancelled = false;
    let unlisten: (() => void) | undefined;
    listen<PrintResult>('printer:auto-print-result', (event) => {
      if (!event.payload.success) {
        setGlobalError(`Print failed: ${event.payload.message ?? 'Printer offline'}`);
      }
    }).then((fn) => {
      if (cancelled) fn();
      else unlisten = fn;
    }).catch(() => { /* non-Tauri (mock/web) */ });
    return () => {
      cancelled = true;
```

### App.tsx — handleScan batch locking (Option A)
```tsx
      case 'batch':
        await addAndRefocus(res.value.productId, res.value.batchId);
        break;
```

## §4 Test inventory (verbatim test names)

### Rust unit tests

- `apps/pos/src-tauri/src/lib.rs::migrations_apply_with_pragmas_and_version_cap`
- `apps/pos/src-tauri/src/lib.rs::b03_canonical_sku_and_batch_codes`
- `apps/pos/src-tauri/src/lib.rs::b03_settings_import_image_scan_and_fifo`
- `apps/pos/src-tauri/src/lib.rs::b03_migration_rerun_on_same_file_is_idempotent`
- `apps/pos/src-tauri/src/lib.rs::b03_overflow_bounds_and_batch_incrementing`
- `apps/pos/src-tauri/src/lib.rs::all_19_core_handlers_smoke`
- `apps/pos/src-tauri/src/lib.rs::checkout_rollback_preserves_cart_and_writes_no_invoice`
- `apps/pos/src-tauri/src/lib.rs::checkout_unknown_customer_rejected_any_mode`
- `apps/pos/src-tauri/src/lib.rs::boundary_error_codes`
- `apps/pos/src-tauri/src/lib.rs::capacity_caps`
- `apps/pos/src-tauri/src/lib.rs::gst_parity_credit_only_charge_and_stock_ledger`
- `apps/pos/src-tauri/src/lib.rs::insights_days_left_none_some_and_clamped_zero`
- `apps/pos/src-tauri/src/lib.rs::backup_vacuum_into_and_restore_integrity`
- `apps/pos/src-tauri/src/lib.rs::in_memory_init_no_wal_panic_and_fk_on_every_connection`
- `apps/pos/src-tauri/src/lib.rs::cart_held_state_transitions_and_not_found_prechecks`
- `apps/pos/src-tauri/src/lib.rs::line_gross_rounds_half_away_from_zero`
- `apps/pos/src-tauri/src/lib.rs::format_iso_known_epochs`
- `apps/pos/src-tauri/src/lib.rs::product_add_rolls_back_product_when_ledger_fails`
- `apps/pos/src-tauri/src/lib.rs::stock_in_rolls_back_when_ledger_fails`
- `apps/pos/src-tauri/src/lib.rs::line_gross_rejects_unrepresentable_values`
- `apps/pos/src-tauri/src/lib.rs::checkout_rejects_unrepresentable_qty_and_amount_overflow`
- `apps/pos/src-tauri/src/lib.rs::cart_add_locks_batch_id_option_a`
- `apps/pos/src-tauri/src/lib.rs::b04_hardware_airlocks`
- `apps/pos/src-tauri/src/lib.rs::scan_resolution_wire_casing_camel_case`
- `apps/pos/src-tauri/src/lib.rs::auto_print_payload_unwraps_to_print_result`
- `apps/pos/src-tauri/src/lib.rs::ipc_serialization_shapes`
- `apps/pos/src-tauri/src/lib.rs::product_update_records_stock_ledger_delta_atomically`
- `apps/pos/src-tauri/src/lib.rs::insights_exact_arithmetic_beyond_f64_integer_range`
- `apps/pos/src-tauri/src/lib.rs::stock_in_and_cart_add_reject_quantity_sum_overflow`
- `apps/pos/src-tauri/src/lib.rs::held_bill_hold_rejects_serialization_failure_and_non_finite_qty`
- `apps/pos/src-tauri/src/lib.rs::capacity_checks_are_atomic`
- `apps/pos/src-tauri/src/lib.rs::checkout_precommit_error_paths`
- `apps/pos/src-tauri/src/lib.rs::b031_roundoff_bound_formula_negative_airlock_and_barcode_normalization`
- `apps/pos/src-tauri/src/lib.rs::b031_migration_0003_idempotent_and_normalizes_empty_barcode`
- `apps/pos/src-tauri/src/escpos.rs::test_58mm_header_wrapping`
- `apps/pos/src-tauri/src/escpos.rs::test_80mm_item_wrapping`
- `apps/pos/src-tauri/src/escpos.rs::test_exact_byte_sequence_init_cut`
- `apps/pos/src-tauri/src/escpos.rs::test_58mm_vs_80mm_column_counts`
- `apps/pos/src-tauri/src/escpos.rs::test_rupee_symbol_fallback`
- `apps/pos/src-tauri/src/printer.rs::bounds_and_spp_uuid`
- `apps/pos/src-tauri/src/printer.rs::windows_com10_routes_to_serial_not_osraw`
- `apps/pos/src-tauri/src/printer.rs::printer_address_sanitization`
- `apps/pos/src-tauri/src/printer.rs::bluetooth_unavailable_off_android`

### Playwright tests (b04/b03/bridge)

- apps/pos/tests/b04.spec.ts :: b04 Mock: hardware defaults, validation, printer_not_configured, mock printers
- apps/pos/tests/b04.spec.ts :: b04 Mock: resolveScanCode duplicate barcode -> variant with unit; empty -> not_found error
- apps/pos/tests/b04.spec.ts :: settings: Counter Hardware card, printer list, Save & Test Print, auto-print toggle
- apps/pos/tests/b04.spec.ts :: settings: desktop HID scanner test captures rapid burst (desktop only)
- apps/pos/tests/b04.spec.ts :: settings: HID burst over 128 chars is discarded (bounded buffer)
- apps/pos/tests/b04.spec.ts :: variant sheet: duplicate barcode scan offers variants with unit, tap adds to cart
- apps/pos/tests/b04.spec.ts :: desktop HID burst on BillScreen adds to cart; ignored while Settings/Checkout open
- apps/pos/tests/b04.spec.ts :: desktop HID burst ignored while Variant sheet open
- apps/pos/tests/b03.spec.ts :: generateSku canonical table
- apps/pos/tests/b03.spec.ts :: generateSku/generateBatchCode property: formats hold for arbitrary seqs
- apps/pos/tests/b03.spec.ts :: MockPosApi: blank SKU generated, B01 auto-created, rename preserves SKU
- apps/pos/tests/b03.spec.ts :: MockPosApi: factory barcode FIFO deduction across batches
- apps/pos/tests/b03.spec.ts :: MockPosApi: bulk import row errors, settings bounds, image bounds
- apps/pos/tests/b03.spec.ts :: bounds overflow: 101st batch and 1001 import rows return typed errors
- apps/pos/tests/b03.spec.ts :: store settings sheet: live UPI badge, save updates top bar
- apps/pos/tests/b03.spec.ts :: UPI checkout: prompt without UPI ID, dynamic QR with am=<total> after setup
- apps/pos/tests/b03.spec.ts :: WhatsApp PNG receipt: download + wa.me popup, New Bill resets
- apps/pos/tests/b03.spec.ts :: batch QR scan via bill search adds the batch product
- apps/pos/tests/b03.spec.ts :: stock: product photo upload via canvas, details shows batches + QR label
- apps/pos/tests/b03.spec.ts :: stock: bulk JSON import with live validation and atomic row errors
- apps/pos/tests/bridge.spec.ts :: TauriPosApi maps all PosApi methods to command names and IPC payloads

## §5 Full untruncated diffs (git diff HEAD; new files = full contents)

### §5 `apps/pos/src-tauri/migrations/0004_counter_hardware.sql`
```diff
diff --git a/apps/pos/src-tauri/migrations/0004_counter_hardware.sql b/apps/pos/src-tauri/migrations/0004_counter_hardware.sql
new file mode 100644
index 00000000..e42618a3
--- /dev/null
+++ b/apps/pos/src-tauri/migrations/0004_counter_hardware.sql
@@ -0,0 +1,22 @@
+PRAGMA foreign_keys = ON;
+
+ALTER TABLE store_settings ADD COLUMN printer_type TEXT NOT NULL DEFAULT 'none';
+ALTER TABLE store_settings ADD COLUMN printer_name TEXT NOT NULL DEFAULT '';
+ALTER TABLE store_settings ADD COLUMN printer_address TEXT NOT NULL DEFAULT '';
+ALTER TABLE store_settings ADD COLUMN paper_width_mm INTEGER NOT NULL DEFAULT 58;
+ALTER TABLE store_settings ADD COLUMN auto_print INTEGER NOT NULL DEFAULT 0;
+
+-- CHECK constraints via triggers (SQLite has no ALTER TABLE ADD CONSTRAINT)
+CREATE TRIGGER IF NOT EXISTS store_settings_paper_width_check
+BEFORE UPDATE ON store_settings
+FOR EACH ROW WHEN NEW.paper_width_mm NOT IN (58, 80)
+BEGIN
+    SELECT RAISE(ABORT, 'Invalid paper_width_mm');
+END;
+
+CREATE TRIGGER IF NOT EXISTS store_settings_printer_type_check
+BEFORE UPDATE ON store_settings
+FOR EACH ROW WHEN NEW.printer_type NOT IN ('none', 'bluetooth', 'usb')
+BEGIN
+    SELECT RAISE(ABORT, 'Invalid printer_type');
+END;
```

### §5 `apps/pos/src-tauri/src/escpos.rs`
```diff
diff --git a/apps/pos/src-tauri/src/escpos.rs b/apps/pos/src-tauri/src/escpos.rs
new file mode 100644
index 00000000..6a948d16
--- /dev/null
+++ b/apps/pos/src-tauri/src/escpos.rs
@@ -0,0 +1,247 @@
+use crate::{Invoice, Product, StoreSettings};
+
+#[derive(Debug, Clone, Copy, PartialEq, Eq)]
+pub enum PaperWidth {
+    Mm58,
+    Mm80,
+}
+
+impl PaperWidth {
+    pub fn cols(&self) -> usize {
+        match self {
+            PaperWidth::Mm58 => 32,
+            PaperWidth::Mm80 => 48,
+        }
+    }
+    pub fn from_mm(mm: i64) -> Self {
+        if mm == 80 { PaperWidth::Mm80 } else { PaperWidth::Mm58 }
+    }
+}
+
+#[derive(Debug, Clone, PartialEq, Eq)]
+pub struct EscPosBuilder {
+    paper_width: PaperWidth,
+    buffer: Vec<u8>,
+}
+
+impl EscPosBuilder {
+    pub fn new(width: PaperWidth) -> Self {
+        Self { paper_width: width, buffer: Vec::new() }
+    }
+    pub fn paper_width(&self) -> PaperWidth { self.paper_width }
+    pub fn cols(&self) -> usize { self.paper_width.cols() }
+    pub fn init(&mut self) -> &mut Self {
+        self.buffer.extend_from_slice(&[0x1B, 0x40]); // ESC @
+        self
+    }
+    pub fn align_center(&mut self) -> &mut Self {
+        self.buffer.extend_from_slice(&[0x1B, 0x61, 0x01]); // ESC a 1
+        self
+    }
+    pub fn align_left(&mut self) -> &mut Self {
+        self.buffer.extend_from_slice(&[0x1B, 0x61, 0x00]); // ESC a 0
+        self
+    }
+    pub fn bold_on(&mut self) -> &mut Self {
+        self.buffer.extend_from_slice(&[0x1B, 0x45, 0x01]); // ESC E 1
+        self
+    }
+    pub fn bold_off(&mut self) -> &mut Self {
+        self.buffer.extend_from_slice(&[0x1B, 0x45, 0x00]); // ESC E 0
+        self
+    }
+    pub fn double_height_on(&mut self) -> &mut Self {
+        self.buffer.extend_from_slice(&[0x1D, 0x21, 0x11]); // GS ! 0x11
+        self
+    }
+    pub fn double_height_off(&mut self) -> &mut Self {
+        self.buffer.extend_from_slice(&[0x1D, 0x21, 0x00]); // GS ! 0x00
+        self
+    }
+    pub fn feed_lines(&mut self, n: u8) -> &mut Self {
+        self.buffer.extend_from_slice(&[0x1B, 0x64, n]); // ESC d n
+        self
+    }
+    pub fn cut_partial(&mut self) -> &mut Self {
+        self.buffer.extend_from_slice(&[0x1D, 0x56, 0x01]); // GS V 1
+        self
+    }
+    pub fn text(&mut self, text: &str) -> &mut Self {
+        let cols = self.cols();
+        let clean = sanitize_escpos_text(text);
+        for para in clean.split('\n') {
+            if para.is_empty() {
+                self.buffer.push(b'\n');
+                continue;
+            }
+            for line in wrap_text(para, cols) {
+                self.buffer.extend_from_slice(line.as_bytes());
+                self.buffer.push(b'\n');
+            }
+        }
+        self
+    }
+    pub fn build(self) -> Vec<u8> { self.buffer }
+}
+
+pub fn wrap_text(text: &str, cols: usize) -> Vec<String> {
+    if cols == 0 { return vec![text.to_string()]; }
+    let mut out: Vec<String> = Vec::new();
+    for para in text.split('\n') {
+        if para.is_empty() { out.push(String::new()); continue; }
+        let mut line = String::new();
+        for word in para.split(' ') {
+            // hard-break words longer than cols
+            let mut w = word;
+            while w.chars().count() > cols {
+                if !line.is_empty() {
+                    // fill current line first if space allows partial? simplest: flush, then chunk
+                    out.push(std::mem::take(&mut line));
+                }
+                let chunk: String = w.chars().take(cols).collect();
+                out.push(chunk);
+                let skip = cols.min(w.chars().count());
+                w = &w[w.char_indices().nth(skip).map(|(i, _)| i).unwrap_or(w.len())..];
+            }
+            if line.is_empty() {
+                line = w.to_string();
+            } else if line.chars().count() + 1 + w.chars().count() <= cols {
+                line.push(' ');
+                line.push_str(w);
+            } else {
+                out.push(std::mem::take(&mut line));
+                line = w.to_string();
+            }
+        }
+        out.push(line);
+    }
+    out
+}
+
+pub fn sanitize_escpos_text(text: &str) -> String {
+    let mut out = String::with_capacity(text.len());
+    for ch in text.chars() {
+        match ch {
+            '₹' => out.push_str("Rs."),
+            '\n' | '\t' => out.push(if ch == '\t' { ' ' } else { '\n' }),
+            c if (' '..='~').contains(&c) => out.push(c),
+            _ => out.push('?'),
+        }
+    }
+    out
+}
+
+fn rupees(paise: i64) -> String {
+    let sign = if paise < 0 { "-" } else { "" };
+    let a = paise.unsigned_abs();
+    format!("{sign}Rs.{}.{:02}", a / 100, a % 100)
+}
+
+pub fn format_invoice_receipt(builder: &mut EscPosBuilder, invoice: &Invoice, store: &StoreSettings, products: &[Product]) -> Vec<u8> {
+    let mut b = builder.clone();
+    b.init();
+    b.align_center();
+    b.bold_on();
+    b.double_height_on();
+    b.text(&store.shop_name);
+    b.double_height_off();
+    b.bold_off();
+    b.text(&format!("Invoice {}", invoice.invoice_no));
+    if let Some(phone) = &store.phone { if !phone.is_empty() { b.text(phone); } }
+    if let Some(gstin) = &store.gstin { if !gstin.is_empty() { b.text(&format!("GSTIN {}", gstin)); } }
+    b.feed_lines(1);
+    b.align_left();
+    for item in &invoice.items {
+        let name = products.iter().find(|p| p.id == item.product_id).map(|p| p.name.as_str()).unwrap_or(item.product_id.as_str());
+        let gross = crate::line_gross_paise(item.unit_price_paise, item.qty).unwrap_or(0);
+        b.text(&format!("{} x{} {}", name, item.qty, rupees(gross)));
+    }
+    b.feed_lines(1);
+    b.text(&format!("Subtotal {}", rupees(invoice.subtotal_paise)));
+    b.text(&format!("CGST {}", rupees(invoice.cgst_paise)));
+    b.text(&format!("SGST {}", rupees(invoice.sgst_paise)));
+    if invoice.discount_paise != 0 { b.text(&format!("Discount {}", rupees(invoice.discount_paise))); }
+    if invoice.round_off_paise != 0 { b.text(&format!("Round-off {}", rupees(invoice.round_off_paise))); }
+    b.bold_on();
+    b.text(&format!("Total {}", rupees(invoice.total_paise)));
+    b.bold_off();
+    b.text(&format!("Payment {}", match invoice.payment_mode { crate::PaymentMode::Cash => "cash", crate::PaymentMode::Upi => "upi", crate::PaymentMode::CreditKhata => "credit_khata" }));
+    b.feed_lines(2);
+    b.align_center();
+    b.text("Thank you!");
+    b.feed_lines(1);
+    b.cut_partial();
+    b.build()
+}
+
+pub fn format_test_receipt(width: PaperWidth, shop_name: &str) -> Vec<u8> {
+    let mut b = EscPosBuilder::new(width);
+    b.init();
+    b.align_center();
+    b.bold_on();
+    b.text(shop_name);
+    b.bold_off();
+    b.text("Test Print");
+    b.text(&format!("{}mm", match width { PaperWidth::Mm58 => 58, PaperWidth::Mm80 => 80 }));
+    b.feed_lines(2);
+    b.cut_partial();
+    b.build()
+}
+
+#[cfg(test)]
+mod tests {
+    use super::*;
+
+    #[test]
+    fn test_58mm_header_wrapping() {
+        let lines = wrap_text("Aashirvaad Atta Whole Wheat Flour 10kg", 32);
+        assert!(lines.iter().all(|l| l.chars().count() <= 32));
+        assert_eq!(lines, vec!["Aashirvaad Atta Whole Wheat", "Flour 10kg"]);
+        let mut b = EscPosBuilder::new(PaperWidth::Mm58);
+        b.text("Aashirvaad Atta Whole Wheat Flour 10kg");
+        let bytes = b.build();
+        let s = String::from_utf8(bytes).unwrap();
+        assert!(s.lines().all(|l| l.chars().count() <= 32));
+    }
+
+    #[test]
+    fn test_80mm_item_wrapping() {
+        let lines = wrap_text("Aashirvaad Atta Whole Wheat Flour 10kg", 48);
+        assert_eq!(lines.len(), 1);
+        assert!(lines[0].chars().count() <= 48);
+    }
+
+    #[test]
+    fn test_exact_byte_sequence_init_cut() {
+        let mut b = EscPosBuilder::new(PaperWidth::Mm58);
+        b.init().align_center().bold_on().text("Hi").bold_off().cut_partial();
+        assert_eq!(
+            b.build(),
+            vec![0x1B, 0x40, 0x1B, 0x61, 0x01, 0x1B, 0x45, 0x01, b'H', b'i', b'\n', 0x1B, 0x45, 0x00, 0x1D, 0x56, 0x01]
+        );
+        let mut b2 = EscPosBuilder::new(PaperWidth::Mm80);
+        b2.align_left().double_height_on().feed_lines(3).double_height_off();
+        assert_eq!(b2.build(), vec![0x1B, 0x61, 0x00, 0x1D, 0x21, 0x11, 0x1B, 0x64, 3, 0x1D, 0x21, 0x00]);
+    }
+
+    #[test]
+    fn test_58mm_vs_80mm_column_counts() {
+        assert_eq!(PaperWidth::Mm58.cols(), 32);
+        assert_eq!(PaperWidth::Mm80.cols(), 48);
+        let long = "word ".repeat(20).trim().to_string();
+        assert!(wrap_text(&long, 32).len() > wrap_text(&long, 48).len());
+        assert!(wrap_text(&"x".repeat(100), 32).iter().all(|l| l.len() <= 32));
+        assert_eq!(wrap_text(&"x".repeat(100), 32).len(), 4);
+    }
+
+    #[test]
+    fn test_rupee_symbol_fallback() {
+        assert_eq!(sanitize_escpos_text("Total ₹28.00"), "Total Rs.28.00");
+        assert_eq!(sanitize_escpos_text("café"), "caf?");
+        let mut b = EscPosBuilder::new(PaperWidth::Mm58);
+        b.text("₹100");
+        let bytes = b.build();
+        assert!(bytes.windows(3).any(|w| w == b"Rs."));
+        assert!(!bytes.contains(&0xE2));
+    }
+}
```

### §5 `apps/pos/src-tauri/src/printer.rs`
```diff
diff --git a/apps/pos/src-tauri/src/printer.rs b/apps/pos/src-tauri/src/printer.rs
new file mode 100644
index 00000000..4356a9cf
--- /dev/null
+++ b/apps/pos/src-tauri/src/printer.rs
@@ -0,0 +1,428 @@
+use crate::escpos::PaperWidth;
+use crate::{PosApiErrorCode, PosResult, PrinterDeviceType, PrinterInfo, StoreSettings};
+use std::io::Write;
+use std::sync::Mutex;
+
+pub const MAX_PRINTERS_DISCOVERED: usize = 64;
+pub const SPP_UUID: &str = "00001101-0000-1000-8000-00805F9B34FB";
+
+#[derive(Debug, Clone)]
+pub struct PrinterError(pub String);
+
+impl std::fmt::Display for PrinterError {
+    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
+        write!(f, "{}", self.0)
+    }
+}
+impl std::error::Error for PrinterError {}
+
+pub trait PrinterTransport: Send + Sync {
+    fn write(&self, data: &[u8]) -> Result<(), PrinterError>;
+    fn flush(&self) -> Result<(), PrinterError>;
+}
+
+// Desktop USB CDC/ACM serial via the `serialport` crate (v4).
+pub struct UsbSerialTransport {
+    port: Mutex<Box<dyn serialport::SerialPort>>,
+}
+
+impl UsbSerialTransport {
+    pub fn open(address: &str) -> Result<Self, PrinterError> {
+        let port = serialport::new(address, 115_200)
+            .timeout(std::time::Duration::from_secs(5))
+            .open()
+            .map_err(|e| PrinterError(format!("failed to open serial port {address}: {e}")))?;
+        Ok(Self { port: Mutex::new(port) })
+    }
+}
+
+impl PrinterTransport for UsbSerialTransport {
+    fn write(&self, data: &[u8]) -> Result<(), PrinterError> {
+        let mut port = self.port.lock().map_err(|_| PrinterError("serial port lock poisoned".into()))?;
+        port.write_all(data).map_err(|e| PrinterError(format!("serial write failed: {e}")))
+    }
+    fn flush(&self) -> Result<(), PrinterError> {
+        let mut port = self.port.lock().map_err(|_| PrinterError("serial port lock poisoned".into()))?;
+        port.flush().map_err(|e| PrinterError(format!("serial flush failed: {e}")))
+    }
+}
+
+// Desktop OS raw print queue: `lp -d <queue>` (Linux) / winspool via `print` (Windows).
+pub struct OsRawTransport {
+    pub queue: String,
+}
+
+impl OsRawTransport {
+    pub fn new(queue: String) -> Self { Self { queue } }
+}
+
+impl PrinterTransport for OsRawTransport {
+    fn write(&self, data: &[u8]) -> Result<(), PrinterError> {
+        if !is_valid_printer_address(&self.queue) {
+            return Err(PrinterError(format!("Invalid printer queue name: {:?}", self.queue)));
+        }
+        #[cfg(unix)]
+        {
+            let mut child = std::process::Command::new("lp")
+                .args(["-d", &self.queue])
+                .stdin(std::process::Stdio::piped())
+                .stdout(std::process::Stdio::null())
+                .stderr(std::process::Stdio::piped())
+                .spawn()
+                .map_err(|e| PrinterError(format!("failed to spawn lp: {e}")))?;
+            if let Some(mut stdin) = child.stdin.take() {
+                stdin.write_all(data).map_err(|e| PrinterError(format!("lp write failed: {e}")))?;
+            }
+            let out = child.wait_with_output().map_err(|e| PrinterError(format!("lp failed: {e}")))?;
+            if !out.status.success() {
+                return Err(PrinterError(format!("lp failed: {}", String::from_utf8_lossy(&out.stderr))));
+            }
+            Ok(())
+        }
+        #[cfg(windows)]
+        {
+            // winspool raw queue via the OS `print` command (direct, no shell).
+            let mut child = std::process::Command::new("print")
+                .arg(format!("/D:{}", self.queue))
+                .stdin(std::process::Stdio::piped())
+                .stdout(std::process::Stdio::null())
+                .stderr(std::process::Stdio::piped())
+                .spawn()
+                .map_err(|e| PrinterError(format!("failed to spawn print: {e}")))?;
+            if let Some(mut stdin) = child.stdin.take() {
+                stdin.write_all(data).map_err(|e| PrinterError(format!("print write failed: {e}")))?;
+            }
+            let out = child.wait_with_output().map_err(|e| PrinterError(format!("print failed: {e}")))?;
+            if !out.status.success() {
+                return Err(PrinterError(format!("print failed: {}", String::from_utf8_lossy(&out.stderr))));
+            }
+            Ok(())
+        }
+        #[cfg(not(any(unix, windows)))]
+        {
+            let _ = data;
+            Err(PrinterError("OS raw printing not supported on this platform".into()))
+        }
+    }
+    fn flush(&self) -> Result<(), PrinterError> { Ok(()) }
+}
+
+// Android Bluetooth Classic SPP (RFCOMM) via JNI bridge to the in-repo Kotlin helper
+// (gen/android/.../PrinterHelper.kt): enumerate bonded devices, open RFCOMM socket
+// with SPP_UUID, write bytes to OutputStream. On non-Android targets this transport
+// reports the device as unavailable (the #[cfg(target_os = "android")] socket type
+// does not exist in Rust std; the JNI helper owns the socket).
+pub struct BluetoothSppTransport {
+    pub address: String,
+}
+
+impl BluetoothSppTransport {
+    pub fn new(address: String) -> Self { Self { address } }
+}
+
+#[cfg(target_os = "android")]
+fn resolve_printer_helper_class<'local>(
+    env: &mut jni::JNIEnv<'local>,
+) -> Result<jni::objects::JClass<'local>, PrinterError> {
+    use jni::{objects::{JObject, JValue}, sys::_jobject};
+    let ctx = ndk_context::android_context();
+    let context_obj = unsafe { JObject::from_raw(ctx.context().cast::<_jobject>()) };
+    // Resolve via the Android Context ClassLoader: the app classes (incl.
+    // com.halkhata.pos.PrinterHelper) are loaded by it, not the bootstrap loader.
+    let loader = env
+        .call_method(&context_obj, "getClassLoader", "()Ljava/lang/ClassLoader;", &[])
+        .and_then(|v| v.l())
+        .map_err(|e| PrinterError(format!("JNI getClassLoader: {e}")))?;
+    let class_name = env
+        .new_string("com.halkhata.pos.PrinterHelper")
+        .map_err(|e| PrinterError(format!("JNI new_string: {e}")))?;
+    let cls = env
+        .call_method(
+            &loader,
+            "loadClass",
+            "(Ljava/lang/String;)Ljava/lang/Class;",
+            &[JValue::Object(&class_name)],
+        )
+        .and_then(|v| v.l())
+        .map_err(|e| PrinterError(format!("JNI loadClass PrinterHelper: {e}")))?;
+    Ok(jni::objects::JClass::from(cls))
+}
+
+#[cfg(target_os = "android")]
+fn jni_write_bytes(address: &str, data: &[u8]) -> Result<(), PrinterError> {
+    use jni::{objects::{JString, JValue}, JNIEnv};
+    let ctx = ndk_context::android_context();
+    let vm = unsafe { jni::JavaVM::from_raw(ctx.vm().cast::<jni::sys::JavaVM>()) }
+        .map_err(|e| PrinterError(format!("JNI JavaVM unavailable: {e}")))?;
+    let mut env: jni::AttachGuard<'_> = vm
+        .attach_current_thread()
+        .map_err(|e| PrinterError(format!("JNI attach failed: {e}")))?;
+    let env: &mut JNIEnv<'_> = &mut env;
+    let cls = resolve_printer_helper_class(env)?;
+    let j_addr: JString = env
+        .new_string(address)
+        .map_err(|e| PrinterError(format!("JNI new_string: {e}")))?;
+    let j_bytes = env
+        .new_byte_array(data.len() as i32)
+        .map_err(|e| PrinterError(format!("JNI new_byte_array: {e}")))?;
+    let signed: Vec<jni::sys::jbyte> = data.iter().map(|b| *b as jni::sys::jbyte).collect();
+    env.set_byte_array_region(&j_bytes, 0, &signed)
+        .map_err(|e| PrinterError(format!("JNI set_byte_array_region: {e}")))?;
+    let result = env
+        .call_static_method(
+            &cls,
+            "writeBytes",
+            "(Ljava/lang/String;[B)Ljava/lang/String;",
+            &[JValue::Object(&j_addr), JValue::Object(&j_bytes)],
+        )
+        .map_err(|e| PrinterError(format!("JNI writeBytes call: {e}")))?;
+    let obj = result
+        .l()
+        .map_err(|e| PrinterError(format!("JNI writeBytes result: {e}")))?;
+    let j_msg = JString::from(obj);
+    let msg = env
+        .get_string(&j_msg)
+        .map_err(|e| PrinterError(format!("JNI writeBytes string: {e}")))?;
+    let msg_str = msg
+        .to_str()
+        .map(|v| v.to_owned())
+        .unwrap_or_else(|_| msg.to_string_lossy().into_owned());
+    if msg_str.is_empty() {
+        Ok(())
+    } else {
+        Err(PrinterError(msg_str))
+    }
+}
+
+#[cfg(target_os = "android")]
+fn jni_bonded_printers() -> Result<Vec<String>, PrinterError> {
+    use jni::{objects::{JObject, JObjectArray, JString, JValue}, JNIEnv};
+    let ctx = ndk_context::android_context();
+    let vm = unsafe { jni::JavaVM::from_raw(ctx.vm().cast::<jni::sys::JavaVM>()) }
+        .map_err(|e| PrinterError(format!("JNI JavaVM unavailable: {e}")))?;
+    let mut guard = vm
+        .attach_current_thread()
+        .map_err(|e| PrinterError(format!("JNI attach failed: {e}")))?;
+    let env: &mut JNIEnv<'_> = &mut guard;
+    let cls = resolve_printer_helper_class(env)?;
+    let context_obj = unsafe { JObject::from_raw(ctx.context().cast::<jni::sys::_jobject>()) };
+    let result = env
+        .call_static_method(
+            &cls,
+            "bondedPrinters",
+            "(Landroid/content/Context;)[Ljava/lang/String;",
+            &[JValue::Object(&context_obj)],
+        )
+        .map_err(|e| PrinterError(format!("JNI bondedPrinters call: {e}")))?;
+    let obj = result
+        .l()
+        .map_err(|e| PrinterError(format!("JNI bondedPrinters result: {e}")))?;
+    let arr = JObjectArray::from(obj);
+    let len = env
+        .get_array_length(&arr)
+        .map_err(|e| PrinterError(format!("JNI array length: {e}")))?;
+    let mut out = Vec::new();
+    for i in 0..len {
+        let item = env
+            .get_object_array_element(&arr, i)
+            .map_err(|e| PrinterError(format!("JNI array element: {e}")))?;
+        let j_item = JString::from(item);
+        let js = env
+            .get_string(&j_item)
+            .map_err(|e| PrinterError(format!("JNI array string: {e}")))?;
+        out.push(
+            js.to_str()
+                .map(|v| v.to_owned())
+                .unwrap_or_else(|_| js.to_string_lossy().into_owned()),
+        );
+    }
+    Ok(out)
+}
+
+impl PrinterTransport for BluetoothSppTransport {
+    fn write(&self, _data: &[u8]) -> Result<(), PrinterError> {
+        #[cfg(target_os = "android")]
+        {
+            // JNI -> PrinterHelper.writeBytes (RFCOMM SPP_UUID socket).
+            jni_write_bytes(&self.address, _data)
+        }
+        #[cfg(not(target_os = "android"))]
+        {
+            Err(PrinterError(format!(
+                "Bluetooth printer at {} is only available on Android (UUID {SPP_UUID})",
+                self.address
+            )))
+        }
+    }
+    fn flush(&self) -> Result<(), PrinterError> { Ok(()) }
+}
+
+/// Sanitizes OS print-queue / device addresses (airlock at both the
+/// settings-update seam and the transport seam): non-empty, <= 256 chars,
+/// no leading '-' (flag injection), charset [A-Za-z0-9._:/\\ -] only
+/// (blocks shell metacharacters such as ';', '|', '&', '$', backticks).
+pub fn is_valid_printer_address(address: &str) -> bool {
+    if address.is_empty() || address.chars().count() > 256 {
+        return false;
+    }
+    if address.starts_with('-') {
+        return false;
+    }
+    address.chars().all(|c| c.is_ascii_alphanumeric() || matches!(c, '.' | '_' | ':' | '/' | '\\' | ' ' | '-'))
+}
+
+pub fn create_transport(settings: &StoreSettings) -> Result<Box<dyn PrinterTransport>, PrinterError> {
+    create_transport_for(&settings.printer_type, &settings.printer_address)
+}
+
+/// Serial-device addresses route to `UsbSerialTransport`: POSIX `/dev/...`
+/// and `tty...`, plus Windows `COM<n>` and `\\.\COM<n>` device paths
+/// (case-insensitive `COM` prefix). Everything else is an OS print queue.
+pub fn is_serial_address(printer_address: &str) -> bool {
+    let lower = printer_address.to_ascii_lowercase();
+    lower.starts_with("/dev/")
+        || lower.starts_with(r"\\.\com")
+        || lower.starts_with("com")
+        || printer_address.contains("tty")
+}
+
+pub fn create_transport_for(printer_type: &str, printer_address: &str) -> Result<Box<dyn PrinterTransport>, PrinterError> {
+    match printer_type {
+        "bluetooth" => Ok(Box::new(BluetoothSppTransport::new(printer_address.to_string()))),
+        "usb" => {
+            if is_serial_address(printer_address) {
+                Ok(Box::new(UsbSerialTransport::open(printer_address)?))
+            } else {
+                Ok(Box::new(OsRawTransport::new(printer_address.to_string())))
+            }
+        }
+        _ => Err(PrinterError("No printer configured".into())),
+    }
+}
+
+pub fn list_printers_discovered(paper_width_mm: i64) -> Vec<PrinterInfo> {
+    let width = PaperWidth::from_mm(paper_width_mm);
+    let pw = match width { PaperWidth::Mm58 => 58, PaperWidth::Mm80 => 80 };
+    let mut out: Vec<PrinterInfo> = Vec::new();
+    // Desktop USB serial ports.
+    #[cfg(not(target_os = "android"))]
+    {
+        if let Ok(ports) = serialport::available_ports() {
+            for p in ports {
+                let name = p.port_name.clone();
+                out.push(PrinterInfo {
+                    id: format!("usb-{name}"),
+                    name,
+                    #[allow(clippy::redundant_field_names)]
+                    r#type: PrinterDeviceType::Usb,
+                    address: p.port_name,
+                    paper_width: pw,
+                });
+            }
+        }
+        // Desktop OS raw queues on Unix via `lpstat -p` (best effort).
+        #[cfg(unix)]
+        {
+            if let Ok(o) = std::process::Command::new("lpstat").arg("-p").output() {
+                if o.status.success() {
+                    for line in String::from_utf8_lossy(&o.stdout).lines() {
+                        if let Some(q) = line.split_whitespace().nth(1) {
+                            out.push(PrinterInfo {
+                                id: format!("os-{q}"),
+                                name: q.to_string(),
+                                r#type: PrinterDeviceType::Usb,
+                                address: q.to_string(),
+                                paper_width: pw,
+                            });
+                        }
+                    }
+                }
+            }
+        }
+    }
+    // Android bonded Bluetooth devices via JNI PrinterHelper.bondedPrinters
+    // ("Name\tMAC" entries); list_printers returns empty (not an error) when
+    // none are paired or permission is not yet granted — see §6 airlock.
+    #[cfg(target_os = "android")]
+    {
+        if let Ok(entries) = jni_bonded_printers() {
+            for entry in entries {
+                let (name, addr) = match entry.split_once('\t') {
+                    Some((n, a)) => (n.to_string(), a.to_string()),
+                    None => (entry.clone(), entry.clone()),
+                };
+                out.push(PrinterInfo {
+                    id: format!("bt-{addr}"),
+                    name,
+                    r#type: PrinterDeviceType::Bluetooth,
+                    address: addr,
+                    paper_width: pw,
+                });
+            }
+        }
+    }
+    out.truncate(MAX_PRINTERS_DISCOVERED);
+    out
+}
+
+pub fn printer_not_configured_result<T>() -> PosResult<T> {
+    PosResult::err(
+        PosApiErrorCode::PrinterNotConfigured,
+        "Printer not configured. Select a printer in Store Settings.",
+    )
+}
+
+#[cfg(test)]
+mod tests {
+    use super::*;
+
+    #[test]
+    fn bounds_and_spp_uuid() {
+        assert_eq!(MAX_PRINTERS_DISCOVERED, 64);
+        assert_eq!(SPP_UUID, "00001101-0000-1000-8000-00805F9B34FB");
+        let v = list_printers_discovered(58);
+        assert!(v.len() <= MAX_PRINTERS_DISCOVERED);
+    }
+
+    #[test]
+    fn windows_com10_routes_to_serial_not_osraw() {
+        // Predicate (case-insensitive COM, incl. \\.\COMn device paths).
+        assert!(is_serial_address(r"\\.\COM10"));
+        assert!(is_serial_address("COM3"));
+        assert!(is_serial_address("com3"));
+        assert!(is_serial_address("/dev/ttyUSB0"));
+        assert!(!is_serial_address("MyQueue"));
+        // Behavioural: \.\COM10 must attempt serial open (fails: no such
+        // port in the test env), NOT silently fall back to an OS queue.
+        let r = create_transport_for("usb", r"\\.\COM10");
+        assert!(r.is_err(), "\\.\\COM10 must route to UsbSerialTransport (open attempt), got OsRawTransport");
+        // Plain queue names still route to OsRawTransport.
+        assert!(create_transport_for("usb", "MyQueue").is_ok());
+    }
+
+    #[test]
+    fn printer_address_sanitization() {
+        assert!(is_valid_printer_address("/dev/ttyUSB0"));
+        assert!(is_valid_printer_address("00:11:22:33:44:55"));
+        assert!(is_valid_printer_address("COM3"));
+        assert!(is_valid_printer_address("My Queue_1.0"));
+        assert!(is_valid_printer_address(&"a".repeat(256)));
+        assert!(!is_valid_printer_address(""));
+        assert!(!is_valid_printer_address(&"a".repeat(257)));
+        assert!(!is_valid_printer_address("-oProxyCommand=evil"));
+        assert!(!is_valid_printer_address("queue; rm -rf /"));
+        assert!(!is_valid_printer_address("bad|pipe"));
+        assert!(!is_valid_printer_address("bad`tick`"));
+        assert!(!is_valid_printer_address("bad$(cmd)"));
+        // OsRawTransport rejects before spawning any process.
+        let t = OsRawTransport::new("bad;queue".into());
+        assert!(t.write(b"x").is_err());
+    }
+
+    #[test]
+    fn bluetooth_unavailable_off_android() {
+        let t = BluetoothSppTransport::new("00:11:22:33:44:55".into());
+        let e = t.write(b"hi").unwrap_err();
+        assert!(e.0.contains(SPP_UUID) || e.0.contains("Android"));
+    }
+}
```

### §5 `apps/pos/src-tauri/gen/android/app/src/main/java/com/halkhata/pos/PrinterHelper.kt`
```diff
diff --git a/apps/pos/src-tauri/gen/android/app/src/main/java/com/halkhata/pos/PrinterHelper.kt b/apps/pos/src-tauri/gen/android/app/src/main/java/com/halkhata/pos/PrinterHelper.kt
new file mode 100644
index 00000000..cfab585f
--- /dev/null
+++ b/apps/pos/src-tauri/gen/android/app/src/main/java/com/halkhata/pos/PrinterHelper.kt
@@ -0,0 +1,75 @@
+package com.halkhata.pos
+
+import android.bluetooth.BluetoothAdapter
+import android.bluetooth.BluetoothSocket
+import android.content.Context
+import java.util.UUID
+
+/**
+ * In-repo Bluetooth Classic SPP (RFCOMM) helper for ESC/POS thermal printers.
+ * Called from Rust (printer.rs) via JNI: bondedPrinters / writeBytes.
+ * SPP service UUID: 00001101-0000-1000-8000-00805F9B34FB
+ */
+object PrinterHelper {
+    private val SPP_UUID: UUID = UUID.fromString("00001101-0000-1000-8000-00805F9B34FB")
+
+    /**
+     * Returns "Name\tMAC_ADDRESS" entries for all bonded Bluetooth devices.
+     * Returns an empty array when BLUETOOTH_CONNECT is not yet granted
+     * (SecurityException) or no adapter/devices exist — listing printers is
+     * never an error.
+     */
+    @JvmStatic
+    fun bondedPrinters(context: Context): Array<String> {
+        return try {
+            val adapter = BluetoothAdapter.getDefaultAdapter() ?: return emptyArray()
+            @Suppress("MissingPermission")
+            val devices = adapter.bondedDevices ?: return emptyArray()
+            devices.map { device ->
+                val name = try {
+                    @Suppress("MissingPermission")
+                    device.name ?: "Bluetooth Printer"
+                } catch (e: SecurityException) {
+                    "Bluetooth Printer"
+                }
+                @Suppress("MissingPermission")
+                "$name\t${device.address}"
+            }.toTypedArray()
+        } catch (e: SecurityException) {
+            emptyArray()
+        }
+    }
+
+    /**
+     * Opens an RFCOMM socket to [address] (SPP UUID), writes [data], flushes,
+     * and closes cleanly. Returns "" on success or an error message string.
+     */
+    @JvmStatic
+    fun writeBytes(address: String, data: ByteArray): String {
+        var socket: BluetoothSocket? = null
+        return try {
+            val adapter = BluetoothAdapter.getDefaultAdapter()
+                ?: return "Bluetooth adapter unavailable"
+            adapter.cancelDiscovery()
+            @Suppress("MissingPermission")
+            val device = adapter.bondedDevices?.firstOrNull { it.address == address }
+                ?: return "Bluetooth device not bonded: $address"
+            @Suppress("MissingPermission")
+            socket = device.createRfcommSocketToServiceRecord(SPP_UUID)
+            socket.connect()
+            socket.outputStream.write(data)
+            socket.outputStream.flush()
+            ""
+        } catch (e: SecurityException) {
+            "Bluetooth permission denied: ${e.message}"
+        } catch (e: Exception) {
+            e.message ?: "Bluetooth write failed"
+        } finally {
+            try {
+                socket?.close()
+            } catch (_: Exception) {
+                // already closed / never fully opened
+            }
+        }
+    }
+}
```

### §5 `apps/pos/src-tauri/gen/android/app/src/main/AndroidManifest.xml`
```diff
diff --git a/apps/pos/src-tauri/gen/android/app/src/main/AndroidManifest.xml b/apps/pos/src-tauri/gen/android/app/src/main/AndroidManifest.xml
new file mode 100644
index 00000000..1f3d958f
--- /dev/null
+++ b/apps/pos/src-tauri/gen/android/app/src/main/AndroidManifest.xml
@@ -0,0 +1,40 @@
+<?xml version="1.0" encoding="utf-8"?>
+<manifest xmlns:android="http://schemas.android.com/apk/res/android">
+    <uses-permission android:name="android.permission.INTERNET" />
+    <uses-permission android:name="android.permission.BLUETOOTH" android:maxSdkVersion="30" />
+    <uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
+    <uses-permission android:name="android.permission.BLUETOOTH_SCAN" />
+
+    <!-- AndroidTV support -->
+    <uses-feature android:name="android.software.leanback" android:required="false" />
+
+    <application
+        android:icon="@mipmap/ic_launcher"
+        android:label="@string/app_name"
+        android:theme="@style/Theme.app"
+        android:usesCleartextTraffic="${usesCleartextTraffic}">
+        <activity
+            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode"
+            android:launchMode="singleTask"
+            android:label="@string/main_activity_title"
+            android:name=".MainActivity"
+            android:exported="true">
+            <intent-filter>
+                <action android:name="android.intent.action.MAIN" />
+                <category android:name="android.intent.category.LAUNCHER" />
+                <!-- AndroidTV support -->
+                <category android:name="android.intent.category.LEANBACK_LAUNCHER" />
+            </intent-filter>
+        </activity>
+
+        <provider
+          android:name="androidx.core.content.FileProvider"
+          android:authorities="${applicationId}.fileprovider"
+          android:exported="false"
+          android:grantUriPermissions="true">
+          <meta-data
+            android:name="android.support.FILE_PROVIDER_PATHS"
+            android:resource="@xml/file_paths" />
+        </provider>
+    </application>
+</manifest>
```

### §5 `apps/pos/src-tauri/Cargo.toml`
```diff
diff --git a/apps/pos/src-tauri/Cargo.toml b/apps/pos/src-tauri/Cargo.toml
new file mode 100644
index 00000000..28cb5606
--- /dev/null
+++ b/apps/pos/src-tauri/Cargo.toml
@@ -0,0 +1,41 @@
+[package]
+name = "app"
+version = "0.1.0"
+description = "A Tauri App"
+authors = ["you"]
+license = ""
+repository = ""
+edition = "2024"
+rust-version = "1.92"
+
+# See more keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
+
+[lib]
+name = "app_lib"
+crate-type = ["staticlib", "cdylib", "rlib"]
+
+[build-dependencies]
+tauri-build = { version = "2.8.0", features = [] }
+
+[dependencies]
+serde_json = "1.0"
+serde = { version = "1.0", features = ["derive"] }
+log = "0.4"
+tauri = { version = "2.13.0", features = ["protocol-asset"] }
+tauri-plugin-log = "2"
+tauri-plugin-sharekit = "0.4.0-rc.8"
+tauri-plugin-opener = "2"
+tauri-plugin-fs = "2"
+sqlx = { version = "0.8", features = ["runtime-tokio", "sqlite", "migrate"] }
+# Bundled SQLite (spec §5 Task 3): sqlx 0.8 exposes the bundled libsqlite3-sys
+# feature on sqlx-sqlite only; feature unification enables it for sqlx's sqlite.
+sqlx-sqlite = { version = "0.8", features = ["bundled"] }
+uuid = { version = "1", features = ["v4"] }
+rust_decimal = "1"
+serialport = "4"
+[target.'cfg(any(target_os = "android", target_os = "ios"))'.dependencies]
+tauri-plugin-barcode-scanner = "2"
+
+[target.'cfg(target_os = "android")'.dependencies]
+jni = "0.21"
+ndk-context = "0.1"
```

### §5 `apps/pos/src-tauri/tauri.conf.json`
```diff
diff --git a/apps/pos/src-tauri/tauri.conf.json b/apps/pos/src-tauri/tauri.conf.json
new file mode 100644
index 00000000..65936514
--- /dev/null
+++ b/apps/pos/src-tauri/tauri.conf.json
@@ -0,0 +1,52 @@
+{
+  "$schema": "https://schema.tauri.app/config/2",
+  "productName": "hal-khata",
+  "version": "0.1.0",
+  "identifier": "com.halkhata.pos",
+  "plugins": {
+    "sharekit": {},
+    "opener": {},
+    "fs": {},
+    "barcode-scanner": {}
+  },
+  "build": {
+    "frontendDist": "../dist",
+    "devUrl": "http://localhost:1420",
+    "beforeDevCommand": "npm run dev",
+    "beforeBuildCommand": "npm run build"
+  },
+  "app": {
+    "windows": [
+      {
+        "title": "Hal-Khata POS",
+        "width": 800,
+        "height": 600,
+        "resizable": true,
+        "fullscreen": false
+      }
+    ],
+    "security": {
+      "csp": null,
+      "assetProtocol": {
+        "enable": true,
+        "scope": [
+          "$APPDATA/product_images/**"
+        ]
+      }
+    }
+  },
+  "bundle": {
+    "active": true,
+    "targets": "all",
+    "icon": [
+      "icons/32x32.png",
+      "icons/128x128.png",
+      "icons/128x128@2x.png",
+      "icons/icon.icns",
+      "icons/icon.ico"
+    ],
+    "android": {
+      "debugApplicationIdSuffix": ".debug"
+    }
+  }
+}
```

### §5 `apps/pos/src-tauri/capabilities/default.json`
```diff
diff --git a/apps/pos/src-tauri/capabilities/default.json b/apps/pos/src-tauri/capabilities/default.json
new file mode 100644
index 00000000..0048b4e6
--- /dev/null
+++ b/apps/pos/src-tauri/capabilities/default.json
@@ -0,0 +1,16 @@
+{
+  "$schema": "../gen/schemas/desktop-schema.json",
+  "identifier": "default",
+  "description": "enables the default permissions",
+  "windows": [
+    "main"
+  ],
+  "permissions": [
+    "core:default",
+    "sharekit:default",
+    "opener:default",
+    "fs:default",
+    "fs:allow-write",
+    "fs:allow-read"
+  ]
+}
```

### §5 `apps/pos/src-tauri/capabilities/mobile.json`
```diff
diff --git a/apps/pos/src-tauri/capabilities/mobile.json b/apps/pos/src-tauri/capabilities/mobile.json
new file mode 100644
index 00000000..e4abfb59
--- /dev/null
+++ b/apps/pos/src-tauri/capabilities/mobile.json
@@ -0,0 +1,15 @@
+{
+  "$schema": "../gen/schemas/mobile-schema.json",
+  "identifier": "mobile",
+  "description": "enables mobile-only permissions (barcode scanner camera)",
+  "windows": [
+    "main"
+  ],
+  "platforms": [
+    "android",
+    "iOS"
+  ],
+  "permissions": [
+    "barcode-scanner:default"
+  ]
+}
```

### §5 `apps/pos/package.json`
```diff
diff --git a/apps/pos/package.json b/apps/pos/package.json
new file mode 100644
index 00000000..76d42e57
--- /dev/null
+++ b/apps/pos/package.json
@@ -0,0 +1,38 @@
+{
+  "devDependencies": {
+    "@astryxdesign/cli": "^0.7.22",
+    "@playwright/test": "^1.66.0",
+    "@types/qrcode": "^1.5.6",
+    "@types/react": "^19.3.3",
+    "@types/react-dom": "^19.3.0",
+    "@vitejs/plugin-react": "^6.3.1",
+    "fast-check": "^4.11.0",
+    "oxlint": "^1.97.0",
+    "typescript": "^7.0.2",
+    "vite": "^8.4.2"
+  },
+  "dependencies": {
+    "@astryxdesign/core": "^0.7.22",
+    "@astryxdesign/theme-neutral": "^0.7.22",
+    "@astryxdesign/theme-y2k": "^0.7.22",
+    "@choochmeque/tauri-plugin-sharekit-api": "^0.4.0-rc.8",
+    "@stylexjs/stylex": "^0.19.2",
+    "@tauri-apps/api": "^2.13.0",
+    "@tauri-apps/plugin-barcode-scanner": "^2.4.0",
+    "@tauri-apps/plugin-fs": "^2.8.0",
+    "@tauri-apps/plugin-opener": "^2.7.3",
+    "lucide-react": "^1.90.0",
+    "qrcode": "^1.5.4",
+    "react": "^19.3.1",
+    "react-dom": "^19.3.1"
+  },
+  "allowScripts": {
+    "@astryxdesign/core@0.7.22": true,
+    "@astryxdesign/cli@0.7.22": true
+  },
+  "scripts": {
+    "dev": "vite",
+    "build": "vite build"
+  },
+  "type": "module"
+}
```

### §5 `apps/pos/src-tauri/src/lib.rs`
```diff
diff --git a/apps/pos/src-tauri/src/lib.rs b/apps/pos/src-tauri/src/lib.rs
new file mode 100644
index 00000000..9bb7f070
--- /dev/null
+++ b/apps/pos/src-tauri/src/lib.rs
@@ -0,0 +1,5476 @@
+use serde::{Deserialize, Serialize};
+use sqlx::sqlite::{SqliteConnectOptions, SqliteJournalMode};
+use sqlx::{Connection, FromRow, SqlitePool};
+use std::path::{Path, PathBuf};
+use std::str::FromStr;
+use std::time::{SystemTime, UNIX_EPOCH};
+use tauri::{Emitter, Manager};
+use uuid::Uuid;
+
+pub mod escpos;
+pub mod printer;
+
+pub const MAX_HELD_BILLS: i64 = 3;
+pub const MAX_CART_ITEMS: i64 = 200;
+pub const MAX_PRODUCTS: i64 = 10000;
+pub const MAX_MIGRATION_VERSION: i64 = 4;
+pub const MAX_BATCHES_PER_PRODUCT: i64 = 100;
+pub const MAX_IMPORT_ROWS: usize = 1000;
+pub const MAX_IMAGE_SIZE_BYTES: usize = 500_000;
+pub const GST_RATES_BPS: [i64; 5] = [0, 500, 1200, 1800, 2800];
+const DEVICE_ID: &str = "local-device";
+
+#[derive(Clone)]
+pub struct DbState {
+    pub pool: SqlitePool,
+    pub db_path: PathBuf,
+}
+
+// ---------- IPC types ----------
+
+#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub enum PosApiErrorCode {
+    InvalidQty,
+    InvalidAmount,
+    InvalidGstRate,
+    InvalidPaymentMode,
+    NotFound,
+    EmptyCart,
+    CustomerRequired,
+    MaxCartItems,
+    MaxHeldBills,
+    MaxProducts,
+    NotImplemented,
+    PrinterNotConfigured,
+}
+
+#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct PosApiError {
+    pub code: PosApiErrorCode,
+    pub message: String,
+}
+
+#[derive(Debug, Serialize)]
+#[serde(rename_all = "camelCase")]
+pub struct PosResult<T> {
+    pub ok: bool,
+    #[serde(skip_serializing_if = "Option::is_none")]
+    pub value: Option<T>,
+    #[serde(skip_serializing_if = "Option::is_none")]
+    pub error: Option<PosApiError>,
+}
+
+impl<T> PosResult<T> {
+    fn ok(value: T) -> Self {
+        Self {
+            ok: true,
+            value: Some(value),
+            error: None,
+        }
+    }
+    fn err(code: PosApiErrorCode, message: impl Into<String>) -> Self {
+        Self {
+            ok: false,
+            value: None,
+            error: Some(PosApiError {
+                code,
+                message: message.into(),
+            }),
+        }
+    }
+}
+
+#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub enum Unit {
+    Pcs,
+    Kg,
+    G,
+    Ltr,
+}
+
+impl Unit {
+    fn as_str(&self) -> &'static str {
+        match self {
+            Unit::Pcs => "pcs",
+            Unit::Kg => "kg",
+            Unit::G => "g",
+            Unit::Ltr => "ltr",
+        }
+    }
+    fn from_db(s: &str) -> Self {
+        match s {
+            "kg" => Unit::Kg,
+            "g" => Unit::G,
+            "ltr" => Unit::Ltr,
+            _ => Unit::Pcs,
+        }
+    }
+}
+
+#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub enum PaymentMode {
+    Cash,
+    Upi,
+    CreditKhata,
+}
+
+impl PaymentMode {
+    fn as_str(&self) -> &'static str {
+        match self {
+            PaymentMode::Cash => "cash",
+            PaymentMode::Upi => "upi",
+            PaymentMode::CreditKhata => "credit_khata",
+        }
+    }
+}
+
+fn parse_payment_mode(s: &str) -> Result<PaymentMode, PosApiError> {
+    match s {
+        "cash" => Ok(PaymentMode::Cash),
+        "upi" => Ok(PaymentMode::Upi),
+        "credit_khata" => Ok(PaymentMode::CreditKhata),
+        _ => Err(PosApiError {
+            code: PosApiErrorCode::InvalidPaymentMode,
+            message: "Invalid payment mode".to_string(),
+        }),
+    }
+}
+
+#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub enum KhataKind {
+    Charge,
+    Payment,
+}
+
+impl KhataKind {
+    fn as_str(&self) -> &'static str {
+        match self {
+            KhataKind::Charge => "charge",
+            KhataKind::Payment => "payment",
+        }
+    }
+    fn from_db(s: &str) -> Self {
+        if s == "payment" {
+            KhataKind::Payment
+        } else {
+            KhataKind::Charge
+        }
+    }
+}
+
+#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct Product {
+    pub id: String,
+    pub name: String,
+    pub sku: String,
+    pub unit: Unit,
+    pub unit_price_paise: i64,
+    pub mrp_paise: i64,
+    pub gst_rate_bps: i64,
+    pub stock_qty: f64,
+    pub low_threshold: f64,
+    pub cost_paise: i64,
+    #[serde(default)]
+    pub image_path: Option<String>,
+    #[serde(default)]
+    pub barcode: Option<String>,
+    pub updated_at: String,
+    pub device_id: String,
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct NewProduct {
+    pub name: String,
+    #[serde(default)]
+    pub sku: String,
+    pub unit: Unit,
+    pub unit_price_paise: i64,
+    pub mrp_paise: i64,
+    pub gst_rate_bps: i64,
+    pub stock_qty: f64,
+    pub low_threshold: f64,
+    pub cost_paise: i64,
+    #[serde(default)]
+    pub barcode: Option<String>,
+}
+
+#[derive(Debug, Clone, Default, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct ProductPatch {
+    pub name: Option<String>,
+    pub sku: Option<String>,
+    pub unit: Option<Unit>,
+    pub unit_price_paise: Option<i64>,
+    pub mrp_paise: Option<i64>,
+    pub gst_rate_bps: Option<i64>,
+    pub stock_qty: Option<f64>,
+    pub low_threshold: Option<f64>,
+    pub cost_paise: Option<i64>,
+    pub barcode: Option<String>,
+    pub image_path: Option<String>,
+}
+
+#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct CartItem {
+    pub product_id: String,
+    pub qty: f64,
+    pub unit_price_paise: i64,
+    #[serde(default)]
+    pub batch_id: Option<String>,
+    #[serde(default)]
+    pub cost_price_paise: Option<i64>,
+}
+
+#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct InvoiceItem {
+    pub product_id: String,
+    pub qty: f64,
+    pub unit_price_paise: i64,
+    #[serde(default)]
+    pub batch_id: Option<String>,
+    #[serde(default)]
+    pub cost_price_paise: Option<i64>,
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct HeldBill {
+    pub id: String,
+    pub label: String,
+    pub items: Vec<CartItem>,
+    pub created_at: String,
+    #[serde(skip_serializing_if = "Option::is_none")]
+    pub customer_id: Option<String>,
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct Customer {
+    pub id: String,
+    pub name: String,
+    pub phone: String,
+    pub credit_balance_paise: i64,
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct KhataEntry {
+    pub id: String,
+    pub customer_id: String,
+    pub amount_paise: i64,
+    pub kind: KhataKind,
+    pub note: String,
+    pub created_at: String,
+}
+
+#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct Invoice {
+    pub id: String,
+    #[serde(default = "default_invoice_no")]
+    pub invoice_no: String,
+    pub items: Vec<InvoiceItem>,
+    pub subtotal_paise: i64,
+    pub gst_paise: i64,
+    pub cgst_paise: i64,
+    pub sgst_paise: i64,
+    pub total_paise: i64,
+    pub round_off_paise: i64,
+    pub discount_paise: i64,
+    pub payment_mode: PaymentMode,
+    #[serde(skip_serializing_if = "Option::is_none")]
+    pub customer_id: Option<String>,
+    pub created_at: String,
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct CheckoutInput {
+    pub payment_mode: String,
+    #[serde(default)]
+    pub discount_paise: Option<i64>,
+    #[serde(default)]
+    pub round_off_paise: Option<i64>,
+    #[serde(default)]
+    pub customer_id: Option<String>,
+}
+
+fn default_invoice_no() -> String {
+    "INV-0001".to_string()
+}
+
+#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct StoreSettings {
+    pub id: String,
+    pub shop_name: String,
+    pub upi_id: Option<String>,
+    pub phone: Option<String>,
+    pub address: Option<String>,
+    pub gstin: Option<String>,
+    pub updated_at: String,
+    // Hardware (b-04)
+    pub printer_type: String,      // "none" | "bluetooth" | "usb"
+    pub printer_name: String,
+    pub printer_address: String,
+    pub paper_width_mm: i64,       // 58 or 80
+    pub auto_print: bool,
+}
+
+#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct NewStoreSettings {
+    pub shop_name: Option<String>,
+    pub upi_id: Option<String>,
+    pub phone: Option<String>,
+    pub address: Option<String>,
+    pub gstin: Option<String>,
+    pub printer_type: Option<String>,
+    pub printer_name: Option<String>,
+    pub printer_address: Option<String>,
+    pub paper_width_mm: Option<i64>,
+    pub auto_print: Option<bool>,
+}
+
+// camelCase fields so the wire matches TS 1:1 (no mapper needed).
+#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct PrinterInfo {
+    pub id: String,
+    pub name: String,
+    pub r#type: PrinterDeviceType,
+    pub address: String,
+    pub paper_width: i64,
+}
+
+#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub enum PrinterDeviceType {
+    Bluetooth,
+    Usb,
+}
+
+#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct PrintResult {
+    pub success: bool,
+    pub message: Option<String>,
+}
+
+// f64 fields -> PartialEq only
+#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct ProductBatch {
+    pub id: String,
+    pub product_id: String,
+    pub batch_code: String,
+    pub cost_price_paise: i64,
+    pub qty_received: f64,
+    pub qty_remaining: f64,
+    pub expiry_date: Option<String>,
+    pub created_at: String,
+}
+
+#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct NewProductBatch {
+    pub product_id: String,
+    pub batch_code: String,
+    pub cost_price_paise: i64,
+    pub qty_received: f64,
+    pub expiry_date: Option<String>,
+}
+
+// `PartialEq` only (no `Eq`): ScanVariantItem holds `stock_qty: f64`.
+#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
+#[serde(tag = "type", rename_all = "snake_case")]
+pub enum ScanResolution {
+    #[serde(rename_all = "camelCase")]
+    Batch {
+        product_id: String,
+        product_name: String,
+        sku: String,
+        batch_id: String,
+        batch_code: String,
+    },
+    #[serde(rename_all = "camelCase")]
+    Product {
+        product_id: String,
+        product_name: String,
+        sku: String,
+        batch_id: Option<String>,
+        batch_code: Option<String>,
+    },
+    #[serde(rename_all = "camelCase")]
+    Variant {
+        products: Vec<ScanVariantItem>,
+    },
+    #[serde(rename_all = "camelCase")]
+    NotFound {
+        code: String,
+    },
+}
+
+#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct ScanVariantItem {
+    pub product_id: String,
+    pub product_name: String,
+    pub sku: String,
+    pub stock_qty: f64,
+    pub unit_price_paise: i64,
+    pub unit: String,
+}
+
+// f64 fields -> PartialEq only
+#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct ImportProduct {
+    pub name: String,
+    pub selling_price_rupees: f64,
+    pub cost_price_rupees: f64,
+    pub stock_qty: f64,
+    pub unit: String,
+    pub gst_rate_percent: i64,
+    pub barcode: Option<String>,
+}
+
+#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct ImportRowResult {
+    pub index: i64,
+    pub valid: bool,
+    pub product: Option<ImportProduct>,
+    pub error: Option<String>,
+}
+
+#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct ImportResult {
+    pub imported: i64,
+    pub errors: Vec<ImportRowResult>,
+}
+
+#[derive(Debug, Clone, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct StockInsight {
+    pub product_id: String,
+    pub revenue_paise: i64,
+    pub gross_margin_paise: i64,
+    pub days_left: Option<f64>,
+    #[serde(skip_serializing_if = "Option::is_none")]
+    pub last_sold_at: Option<String>,
+}
+
+// ---------- DB rows ----------
+
+#[derive(Debug, FromRow)]
+struct ProductRow {
+    id: String,
+    name: String,
+    sku: String,
+    unit: String,
+    unit_price_paise: i64,
+    mrp_paise: i64,
+    gst_rate_bps: i64,
+    stock_qty: f64,
+    low_threshold: f64,
+    cost_paise: i64,
+    image_path: Option<String>,
+    barcode: Option<String>,
+    updated_at: String,
+    device_id: String,
+}
+
+impl From<ProductRow> for Product {
+    fn from(r: ProductRow) -> Self {
+        Self {
+            id: r.id,
+            name: r.name,
+            sku: r.sku,
+            unit: Unit::from_db(&r.unit),
+            unit_price_paise: r.unit_price_paise,
+            mrp_paise: r.mrp_paise,
+            gst_rate_bps: r.gst_rate_bps,
+            stock_qty: r.stock_qty,
+            low_threshold: r.low_threshold,
+            cost_paise: r.cost_paise,
+            image_path: r.image_path,
+            barcode: r.barcode,
+            updated_at: r.updated_at,
+            device_id: r.device_id,
+        }
+    }
+}
+
+#[derive(Debug, FromRow)]
+struct CustomerRow {
+    id: String,
+    name: String,
+    phone: String,
+    credit_balance_paise: i64,
+}
+
+impl From<CustomerRow> for Customer {
+    fn from(r: CustomerRow) -> Self {
+        Self {
+            id: r.id,
+            name: r.name,
+            phone: r.phone,
+            credit_balance_paise: r.credit_balance_paise,
+        }
+    }
+}
+
+#[derive(Debug, FromRow)]
+struct KhataRow {
+    id: String,
+    customer_id: String,
+    amount_paise: i64,
+    kind: String,
+    note: String,
+    created_at: String,
+}
+
+impl From<KhataRow> for KhataEntry {
+    fn from(r: KhataRow) -> Self {
+        Self {
+            id: r.id,
+            customer_id: r.customer_id,
+            amount_paise: r.amount_paise,
+            kind: KhataKind::from_db(&r.kind),
+            note: r.note,
+            created_at: r.created_at,
+        }
+    }
+}
+
+#[derive(Debug, FromRow)]
+struct CartRow {
+    product_id: String,
+    qty: f64,
+    unit_price_paise: i64,
+    batch_id: Option<String>,
+    cost_price_paise: Option<i64>,
+}
+
+impl From<CartRow> for CartItem {
+    fn from(r: CartRow) -> Self {
+        Self {
+            product_id: r.product_id,
+            qty: r.qty,
+            unit_price_paise: r.unit_price_paise,
+            batch_id: r.batch_id,
+            cost_price_paise: r.cost_price_paise,
+        }
+    }
+}
+
+#[derive(Debug, FromRow)]
+struct HeldRow {
+    id: String,
+    label: String,
+    items_json: String,
+    customer_id: Option<String>,
+    created_at: String,
+}
+
+fn held_from_row(r: HeldRow) -> Result<HeldBill, PosApiError> {
+    let items: Vec<CartItem> = serde_json::from_str(&r.items_json).map_err(|e| {
+        err_code(
+            PosApiErrorCode::InvalidAmount,
+            &format!("corrupt held bill items_json: {e}"),
+        )
+    })?;
+    Ok(HeldBill {
+        id: r.id,
+        label: r.label,
+        items,
+        customer_id: r.customer_id,
+        created_at: r.created_at,
+    })
+}
+
+// ---------- helpers ----------
+
+fn now_secs() -> i64 {
+    SystemTime::now()
+        .duration_since(UNIX_EPOCH)
+        .map(|d| d.as_secs() as i64)
+        .unwrap_or(0)
+}
+
+fn format_iso(secs: i64) -> String {
+    let days = secs.div_euclid(86_400);
+    let sod = secs.rem_euclid(86_400);
+    // civil_from_days (Howard Hinnant)
+    let z = days + 719_468;
+    let era = if z >= 0 { z } else { z - 146_096 } / 146_097;
+    let doe = z - era * 146_097;
+    let yoe = (doe - doe / 1460 + doe / 36_524 - doe / 146_096) / 365;
+    let mut y = yoe + era * 400;
+    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
+    let mp = (5 * doy + 2) / 153;
+    let d = doy - (153 * mp + 2) / 5 + 1;
+    let m = if mp < 10 { mp + 3 } else { mp - 9 };
+    if m <= 2 {
+        y += 1;
+    }
+    format!(
+        "{:04}-{:02}-{:02}T{:02}:{:02}:{:02}Z",
+        y,
+        m,
+        d,
+        sod / 3600,
+        (sod % 3600) / 60,
+        sod % 60
+    )
+}
+
+fn now_iso() -> String {
+    format_iso(now_secs())
+}
+fn new_id() -> String {
+    Uuid::new_v4().to_string()
+}
+
+/// Canonical SKU generation (spec §3.4): `<INITIALS><PACK>-<SEQ:04>`.
+/// Pack regex equivalent: `(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b`.
+pub fn generate_sku(name: &str, seq: u32) -> String {
+    let (pack, remainder) = extract_pack(name);
+    let words: Vec<String> = remainder
+        .split(|c: char| c.is_whitespace() || c == '-')
+        .map(|tok| tok.chars().filter(|c| c.is_ascii_alphabetic()).collect::<String>())
+        .filter(|w| !w.is_empty())
+        .collect();
+    let initials = if words.is_empty() {
+        "HK".to_string()
+    } else if words.len() == 1 {
+        words[0].chars().take(3).collect::<String>().to_uppercase()
+    } else {
+        words
+            .iter()
+            .take(3)
+            .map(|w| w.chars().next().unwrap().to_ascii_uppercase())
+            .collect()
+    };
+    format!("{}{}-{:04}", initials, pack, seq)
+}
+
+fn extract_pack(name: &str) -> (String, String) {
+    let bytes = name.as_bytes();
+    let mut i = 0usize;
+    while i < bytes.len() {
+        if bytes[i].is_ascii_digit() {
+            let start = i;
+            while i < bytes.len() && bytes[i].is_ascii_digit() {
+                i += 1;
+            }
+            // optional fractional part
+            if i + 1 < bytes.len() && bytes[i] == b'.' && bytes[i + 1].is_ascii_digit() {
+                i += 1;
+                while i < bytes.len() && bytes[i].is_ascii_digit() {
+                    i += 1;
+                }
+            }
+            let num_end = i;
+            let mut j = i;
+            while j < bytes.len() && bytes[j] == b' ' {
+                j += 1;
+            }
+            // longest unit match at j (case-insensitive)
+            let rest = &name[j..];
+            let lower = rest.to_lowercase();
+            let units: [(&str, &str); 9] = [
+                ("pack", "P"),
+                ("pcs", "P"),
+                ("ltr", "L"),
+                ("kg", "K"),
+                ("gm", "G"),
+                ("ml", "L"),
+                ("pc", "P"),
+                ("k", "K"),
+                ("g", "G"),
+            ];
+            // note: "l" single-letter also maps to L; handled below after longer matches
+            let mut matched: Option<(usize, &str)> = None;
+            for (u, norm) in units.iter() {
+                if lower.starts_with(u) {
+                    let after = j + u.len();
+                    let boundary = after >= bytes.len() || !bytes[after].is_ascii_alphanumeric();
+                    if boundary {
+                        matched = Some((u.len(), norm));
+                        break;
+                    }
+                }
+            }
+            if matched.is_none() && lower.starts_with('l') {
+                let after = j + 1;
+                if after >= bytes.len() || !bytes[after].is_ascii_alphanumeric() {
+                    matched = Some((1, "L"));
+                }
+            }
+            if let Some((ulen, norm)) = matched {
+                let num_raw = &name[start..num_end];
+                let num = trim_trailing_zeros(num_raw);
+                let pack = format!("{}{}", num, norm);
+                let mut remainder = String::new();
+                remainder.push_str(&name[..start]);
+                remainder.push_str(&name[j + ulen..]);
+                return (pack, remainder);
+            }
+            // no unit after this number: continue scanning after digits
+            i = num_end;
+        } else {
+            i += 1;
+        }
+    }
+    (String::new(), name.to_string())
+}
+
+fn trim_trailing_zeros(num: &str) -> String {
+    if num.contains('.') {
+        let trimmed = num.trim_end_matches('0').trim_end_matches('.');
+        if trimmed.is_empty() {
+            "0".to_string()
+        } else {
+            trimmed.to_string()
+        }
+    } else {
+        num.to_string()
+    }
+}
+
+pub fn generate_batch_code(sku: &str, batch_num: u32) -> String {
+    format!("{}-B{:02}", sku, batch_num)
+}
+
+fn decode_base64(input: &str) -> Result<Vec<u8>, ()> {
+    let cleaned: String = input
+        .strip_prefix("data:image/webp;base64,")
+        .unwrap_or(input)
+        .chars()
+        .filter(|c| !c.is_whitespace())
+        .collect();
+    let bytes = cleaned.as_bytes();
+    if bytes.is_empty() || bytes.len() % 4 != 0 {
+        return Err(());
+    }
+    fn val(b: u8) -> Result<u32, ()> {
+        match b {
+            b'A'..=b'Z' => Ok((b - b'A') as u32),
+            b'a'..=b'z' => Ok((b - b'a' + 26) as u32),
+            b'0'..=b'9' => Ok((b - b'0' + 52) as u32),
+            b'+' => Ok(62),
+            b'/' => Ok(63),
+            _ => Err(()),
+        }
+    }
+    let mut out = Vec::with_capacity(bytes.len() / 4 * 3);
+    let chunks = bytes.len() / 4;
+    for i in 0..chunks {
+        let c = &bytes[i * 4..i * 4 + 4];
+        let last = i + 1 == chunks;
+        let pad = if c[3] == b'=' {
+            if c[2] == b'=' { 2 } else { 1 }
+        } else {
+            0
+        };
+        if pad > 0 && !last {
+            return Err(());
+        }
+        if pad == 1 && c[2] == b'=' {
+            return Err(());
+        }
+        let v0 = val(c[0])?;
+        let v1 = val(c[1])?;
+        let v2 = if pad == 2 { 0 } else { val(c[2])? };
+        let v3 = if pad >= 1 { 0 } else { val(c[3])? };
+        let n = (v0 << 18) | (v1 << 12) | (v2 << 6) | v3;
+        out.push((n >> 16) as u8);
+        if pad < 2 {
+            out.push((n >> 8) as u8);
+        }
+        if pad < 1 {
+            out.push(n as u8);
+        }
+    }
+    Ok(out)
+}
+
+fn serialize_held_items<T: Serialize + ?Sized>(items: &T) -> Result<String, PosApiError> {
+    serde_json::to_string(items).map_err(|e| {
+        err_code(
+            PosApiErrorCode::InvalidAmount,
+            &format!("failed to serialize held bill items: {e}"),
+        )
+    })
+}
+
+fn line_gross_paise(unit_price_paise: i64, qty: f64) -> Result<i64, PosApiError> {
+    use rust_decimal::prelude::ToPrimitive;
+    let Some(qty_dec) = rust_decimal::Decimal::from_f64_retain(qty) else {
+        return Err(err_code(
+            PosApiErrorCode::InvalidQty,
+            "qty is not representable as a decimal",
+        ));
+    };
+    let d = rust_decimal::Decimal::from(unit_price_paise)
+        .checked_mul(qty_dec)
+        .ok_or_else(|| {
+            err_code(
+                PosApiErrorCode::InvalidAmount,
+                "line gross exceeds representable paise",
+            )
+        })?;
+    // AwayFromZero matches JS Math.round for positive values (2.5 -> 3),
+    // unlike banker's rounding (2.5 -> 2).
+    d.round_dp_with_strategy(0, rust_decimal::RoundingStrategy::AwayFromZero)
+        .to_i64()
+        .ok_or_else(|| {
+            err_code(
+                PosApiErrorCode::InvalidAmount,
+                "line gross exceeds representable paise",
+            )
+        })
+}
+
+fn line_gst_paise(gross_paise: i64, gst_rate_bps: i64) -> i64 {
+    // Math.round(gross * bps / (10000 + bps)), exact integer arithmetic (gross >= 0).
+    let n = gross_paise as i128 * gst_rate_bps as i128;
+    let denom = (10_000 + gst_rate_bps) as i128;
+    ((n + denom / 2) / denom) as i64
+}
+
+fn err_code(code: PosApiErrorCode, message: &str) -> PosApiError {
+    PosApiError {
+        code,
+        message: message.to_string(),
+    }
+}
+
+fn validate_qty(qty: f64, unit: Unit) -> Option<PosApiError> {
+    if !qty.is_finite() || qty <= 0.0 {
+        return Some(err_code(
+            PosApiErrorCode::InvalidQty,
+            "Qty must be finite and greater than 0",
+        ));
+    }
+    if unit == Unit::Pcs && qty.fract() != 0.0 {
+        return Some(err_code(
+            PosApiErrorCode::InvalidQty,
+            "Qty must be an integer for pcs items",
+        ));
+    }
+    None
+}
+
+fn validate_paise_field(name: &str, val: i64) -> Option<PosApiError> {
+    if val < 0 {
+        return Some(err_code(
+            PosApiErrorCode::InvalidAmount,
+            &format!("{name} must not be negative"),
+        ));
+    }
+    None
+}
+
+fn validate_product_fields(
+    unit: Unit,
+    unit_price: i64,
+    mrp: i64,
+    cost: i64,
+    gst: i64,
+    stock: f64,
+    low: f64,
+) -> Option<PosApiError> {
+    if let Some(e) = validate_paise_field("unitPricePaise", unit_price) {
+        return Some(e);
+    }
+    if let Some(e) = validate_paise_field("mrpPaise", mrp) {
+        return Some(e);
+    }
+    if let Some(e) = validate_paise_field("costPaise", cost) {
+        return Some(e);
+    }
+    if !GST_RATES_BPS.contains(&gst) {
+        return Some(err_code(
+            PosApiErrorCode::InvalidGstRate,
+            "GST rate must be one of 0, 500, 1200, 1800, 2800 bps",
+        ));
+    }
+    if unit_price > mrp {
+        return Some(err_code(
+            PosApiErrorCode::InvalidAmount,
+            "unitPricePaise must be <= mrpPaise",
+        ));
+    }
+    if !stock.is_finite() || stock < 0.0 || (unit == Unit::Pcs && stock.fract() != 0.0) {
+        return Some(err_code(
+            PosApiErrorCode::InvalidQty,
+            "stockQty must be finite, >= 0, and integer for pcs",
+        ));
+    }
+    if !low.is_finite() || low < 0.0 {
+        return Some(err_code(
+            PosApiErrorCode::InvalidQty,
+            "lowThreshold must be finite and >= 0",
+        ));
+    }
+    None
+}
+
+fn db_err<T>(e: sqlx::Error) -> PosResult<T> {
+    PosResult::err(PosApiErrorCode::InvalidAmount, format!("db error: {e}"))
+}
+
+/// Checkout-tx error mapping: FK violations (missing product/customer/invoice
+/// referenced inside the tx) surface as typed `not_found`; anything else is a
+/// typed db error — never a panic, never a raw SQLite error string leak beyond
+/// the db_err message.
+fn tx_err<T>(e: sqlx::Error) -> PosResult<T> {
+    let fk = matches!(&e, sqlx::Error::Database(db) if db.is_foreign_key_violation());
+    if fk {
+        PosResult::err(PosApiErrorCode::NotFound, "Referenced entity not found")
+    } else {
+        db_err(e)
+    }
+}
+
+fn from_err<T>(e: PosApiError) -> PosResult<T> {
+    PosResult {
+        ok: false,
+        value: None,
+        error: Some(e),
+    }
+}
+
+async fn fetch_product_row<'e, E>(exec: E, id: &str) -> Result<Option<ProductRow>, sqlx::Error>
+where
+    E: sqlx::Executor<'e, Database = sqlx::Sqlite>,
+{
+    sqlx::query_as::<_, ProductRow>("SELECT * FROM products WHERE id = ?")
+        .bind(id)
+        .fetch_optional(exec)
+        .await
+}
+
+async fn fetch_cart<'e, E>(exec: E) -> Result<Vec<CartItem>, sqlx::Error>
+where
+    E: sqlx::Executor<'e, Database = sqlx::Sqlite>,
+{
+    let rows = sqlx::query_as::<_, CartRow>(
+        "SELECT product_id, qty, unit_price_paise, batch_id, cost_price_paise FROM cart_items ORDER BY rowid",
+    )
+    .fetch_all(exec)
+    .await?;
+    Ok(rows.into_iter().map(CartItem::from).collect())
+}
+
+async fn insert_ledger<'e, E>(
+    exec: E,
+    product_id: &str,
+    delta: f64,
+    kind: &str,
+    ref_id: Option<&str>,
+) -> Result<(), sqlx::Error>
+where
+    E: sqlx::Executor<'e, Database = sqlx::Sqlite>,
+{
+    sqlx::query("INSERT INTO stock_ledger (id, product_id, delta_qty, kind, ref_id, created_at, device_id) VALUES (?, ?, ?, ?, ?, ?, ?)")
+        .bind(new_id()).bind(product_id).bind(delta).bind(kind).bind(ref_id).bind(now_iso()).bind(DEVICE_ID)
+        .execute(exec).await?;
+    Ok(())
+}
+
+// ---------- init / migrations / backup ----------
+
+pub async fn init_db(db_path: &Path) -> Result<DbState, String> {
+    // B1: foreign_keys is configured via SqliteConnectOptions so it applies to
+    // EVERY pooled connection (a one-off PRAGMA would not). WAL is applied and
+    // asserted only for file-backed DBs: in-memory DBs report journal "memory"
+    // and cannot use WAL, so :memory: pools skip WAL entirely.
+    let path_str = db_path.to_string_lossy();
+    let is_memory =
+        path_str.is_empty() || path_str == ":memory:" || path_str.contains("mode=memory");
+    let mut opts = SqliteConnectOptions::from_str(&format!("sqlite://{}", db_path.display()))
+        .map_err(|e| e.to_string())?
+        .create_if_missing(true)
+        .foreign_keys(true);
+    if !is_memory {
+        opts = opts.journal_mode(SqliteJournalMode::Wal);
+    }
+    let pool = if is_memory {
+        sqlx::pool::PoolOptions::<sqlx::Sqlite>::new()
+            .max_connections(1)
+            .connect_with(opts)
+            .await
+    } else {
+        SqlitePool::connect_with(opts).await
+    }
+    .map_err(|e| e.to_string())?;
+    run_migrations(&pool).await?;
+    let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys")
+        .fetch_one(&pool)
+        .await
+        .map_err(|e| e.to_string())?;
+    assert!(fk == 1, "foreign_keys pragma must be ON");
+    let jm: String = sqlx::query_scalar("PRAGMA journal_mode")
+        .fetch_one(&pool)
+        .await
+        .map_err(|e| e.to_string())?;
+    if is_memory {
+        assert!(
+            jm.eq_ignore_ascii_case("memory"),
+            "in-memory journal_mode must be exactly memory, got {jm}"
+        );
+    } else {
+        assert!(
+            jm.eq_ignore_ascii_case("wal"),
+            "journal_mode must be WAL for file-backed DBs, got {jm}"
+        );
+    }
+    Ok(DbState {
+        pool,
+        db_path: db_path.to_path_buf(),
+    })
+}
+
+/// Idempotent column guard (spec D20): check `SELECT name FROM pragma_table_info('<table>')` before
+/// each `ALTER TABLE ... ADD COLUMN`; skip columns that already exist.
+async fn ensure_columns(pool: &SqlitePool) -> Result<(), String> {
+    let wanted: [(&str, &str, &str); 8] = [
+        ("products", "image_path", "ALTER TABLE products ADD COLUMN image_path TEXT"),
+        ("products", "barcode", "ALTER TABLE products ADD COLUMN barcode TEXT"),
+        ("invoices", "invoice_no", "ALTER TABLE invoices ADD COLUMN invoice_no TEXT NOT NULL DEFAULT 'INV-0001'"),
+        ("invoice_items", "batch_id", "ALTER TABLE invoice_items ADD COLUMN batch_id TEXT REFERENCES product_batches(id)"),
+        ("invoice_items", "cost_price_paise", "ALTER TABLE invoice_items ADD COLUMN cost_price_paise INTEGER"),
+        ("cart_items", "batch_id", "ALTER TABLE cart_items ADD COLUMN batch_id TEXT"),
+        ("cart_items", "cost_price_paise", "ALTER TABLE cart_items ADD COLUMN cost_price_paise INTEGER"),
+        ("products", "updated_at", "ALTER TABLE products ADD COLUMN updated_at TEXT NOT NULL DEFAULT ''"),
+    ];
+    for (table, column, ddl) in wanted {
+        let names: Vec<String> = sqlx::query_scalar(&format!(
+            "SELECT name FROM pragma_table_info('{table}')"
+        ))
+        .fetch_all(pool)
+        .await
+        .map_err(|e| e.to_string())?;
+        if !names.iter().any(|n| n == column) {
+            sqlx::query(ddl).execute(pool).await.map_err(|e| e.to_string())?;
+        }
+    }
+    Ok(())
+}
+
+/// Backfill initial `-B01` batch for existing products with stock and no batches.
+async fn backfill_initial_batches(pool: &SqlitePool) -> Result<(), String> {
+    let rows: Vec<(String, String, f64, i64)> = sqlx::query_as(
+        "SELECT p.id, p.sku, p.stock_qty, p.cost_paise FROM products p \
+         WHERE p.stock_qty > 0 AND NOT EXISTS (SELECT 1 FROM product_batches b WHERE b.product_id = p.id)",
+    )
+    .fetch_all(pool)
+    .await
+    .map_err(|e| e.to_string())?;
+    let now = now_iso();
+    for (pid, sku, stock, cost) in rows {
+        sqlx::query(
+            "INSERT INTO product_batches (id, product_id, batch_code, cost_price_paise, qty_received, qty_remaining, expiry_date, created_at) \
+             VALUES (?, ?, ?, ?, ?, ?, NULL, ?)",
+        )
+        .bind(new_id())
+        .bind(&pid)
+        .bind(generate_batch_code(&sku, 1))
+        .bind(cost)
+        .bind(stock)
+        .bind(stock)
+        .bind(&now)
+        .execute(pool)
+        .await
+        .map_err(|e| e.to_string())?;
+    }
+    Ok(())
+}
+
+pub async fn run_migrations(pool: &SqlitePool) -> Result<(), String> {
+    sqlx::migrate!("./migrations")
+        .run(pool)
+        .await
+        .map_err(|e| e.to_string())?;
+    ensure_columns(pool).await?;
+    backfill_initial_batches(pool).await?;
+    let version: Option<i64> = sqlx::query_scalar("SELECT MAX(version) FROM _sqlx_migrations")
+        .fetch_one(pool)
+        .await
+        .map_err(|e| e.to_string())?;
+    let version = version.unwrap_or(0);
+    assert!(
+        version <= MAX_MIGRATION_VERSION,
+        "migration version {version} exceeds MAX_MIGRATION_VERSION"
+    );
+    Ok(())
+}
+
+pub async fn backup_database(state: &DbState, dest_path: &str) -> Result<(), PosApiError> {
+    if dest_path.trim().is_empty() || Path::new(dest_path) == state.db_path.as_path() {
+        return Err(err_code(
+            PosApiErrorCode::InvalidAmount,
+            "Invalid backup destination path",
+        ));
+    }
+    sqlx::query("VACUUM INTO ?")
+        .bind(dest_path)
+        .execute(&state.pool)
+        .await
+        .map_err(|e| {
+            err_code(
+                PosApiErrorCode::InvalidAmount,
+                &format!("backup failed: {e}"),
+            )
+        })?;
+    Ok(())
+}
+
+// ---------- core handlers (take &DbState; commands thin-wrap) ----------
+
+async fn product_list_core(state: &DbState) -> PosResult<Vec<Product>> {
+    match sqlx::query_as::<_, ProductRow>("SELECT * FROM products ORDER BY rowid")
+        .fetch_all(&state.pool)
+        .await
+    {
+        Ok(rows) => PosResult::ok(rows.into_iter().map(Product::from).collect()),
+        Err(e) => db_err(e),
+    }
+}
+
+/// Barcode normalization (b-03.1 D6): trim, empty string -> None. Barcodes are
+/// non-unique (duplicates allowed); sku remains the canonical unique key.
+fn normalize_barcode(barcode: &Option<String>) -> Option<String> {
+    barcode.as_ref().map(|b| b.trim()).filter(|b| !b.is_empty()).map(|b| b.to_string())
+}
+
+async fn product_add_core(state: &DbState, p: NewProduct) -> PosResult<Product> {
+    if let Some(e) = validate_product_fields(
+        p.unit,
+        p.unit_price_paise,
+        p.mrp_paise,
+        p.cost_paise,
+        p.gst_rate_bps,
+        p.stock_qty,
+        p.low_threshold,
+    ) {
+        return from_err(e);
+    }
+    let id = new_id();
+    let now = now_iso();
+    // SKU: generated canonically when caller leaves it blank; explicit SKU kept.
+    let sku = if p.sku.trim().is_empty() {
+        let mut seq = match sqlx::query_scalar::<_, i64>("SELECT COUNT(*) FROM products")
+            .fetch_one(&state.pool)
+            .await
+        {
+            Ok(c) => (c + 1) as u32,
+            Err(e) => return db_err(e),
+        };
+        loop {
+            let cand = generate_sku(&p.name, seq);
+            let exists: i64 = match sqlx::query_scalar(
+                "SELECT COUNT(*) FROM products WHERE sku = ?",
+            )
+            .bind(&cand)
+            .fetch_one(&state.pool)
+            .await
+            {
+                Ok(c) => c,
+                Err(e) => return db_err(e),
+            };
+            if exists == 0 {
+                break cand;
+            }
+            seq += 1;
+        }
+    } else {
+        p.sku.clone()
+    };
+    let mut tx = match state.pool.begin().await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    let inserted = sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id, barcode) SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM products) < ?")
+        .bind(&id).bind(&p.name).bind(&sku).bind(p.unit.as_str()).bind(p.unit_price_paise).bind(p.mrp_paise)
+        .bind(p.gst_rate_bps).bind(p.stock_qty).bind(p.low_threshold).bind(p.cost_paise).bind(&now).bind(DEVICE_ID).bind(&normalize_barcode(&p.barcode))
+        .bind(MAX_PRODUCTS)
+        .execute(&mut *tx).await;
+    match inserted {
+        Ok(result) if result.rows_affected() == 0 => {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::MaxProducts, "Maximum products reached");
+        }
+        Ok(_) => {}
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    }
+    if p.stock_qty > 0.0 {
+        if let Err(e) = insert_ledger(&mut *tx, &id, p.stock_qty, "adjustment", None).await {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+        // Auto-create initial -B01 batch in the same transaction (spec §4.5).
+        let r = sqlx::query("INSERT INTO product_batches (id, product_id, batch_code, cost_price_paise, qty_received, qty_remaining, expiry_date, created_at) VALUES (?, ?, ?, ?, ?, ?, NULL, ?)")
+            .bind(new_id()).bind(&id).bind(generate_batch_code(&sku, 1)).bind(p.cost_paise)
+            .bind(p.stock_qty).bind(p.stock_qty).bind(&now)
+            .execute(&mut *tx).await;
+        if let Err(e) = r {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    match fetch_product_row(&state.pool, &id).await {
+        Ok(Some(row)) => PosResult::ok(Product::from(row)),
+        Ok(None) => PosResult::err(PosApiErrorCode::NotFound, "Product not found"),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn product_update_core(
+    state: &DbState,
+    id: String,
+    patch: ProductPatch,
+) -> PosResult<Product> {
+    let mut tx = match state.pool.begin().await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    let row = match fetch_product_row(&mut *tx, &id).await {
+        Ok(Some(r)) => r,
+        Ok(None) => {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
+        }
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    };
+    let merged = Product {
+        id: row.id.clone(),
+        name: patch.name.unwrap_or(row.name.clone()),
+        // SKU is immutable once set (spec §6.5): patch.sku silently ignored.
+        sku: row.sku.clone(),
+        unit: patch.unit.unwrap_or_else(|| Unit::from_db(&row.unit)),
+        unit_price_paise: patch.unit_price_paise.unwrap_or(row.unit_price_paise),
+        mrp_paise: patch.mrp_paise.unwrap_or(row.mrp_paise),
+        gst_rate_bps: patch.gst_rate_bps.unwrap_or(row.gst_rate_bps),
+        stock_qty: patch.stock_qty.unwrap_or(row.stock_qty),
+        low_threshold: patch.low_threshold.unwrap_or(row.low_threshold),
+        cost_paise: patch.cost_paise.unwrap_or(row.cost_paise),
+        image_path: patch.image_path.clone().or_else(|| row.image_path.clone()),
+        barcode: if patch.barcode.is_some() {
+            normalize_barcode(&patch.barcode)
+        } else {
+            normalize_barcode(&row.barcode)
+        },
+        updated_at: now_iso(),
+        device_id: row.device_id.clone(),
+    };
+    if let Some(e) = validate_product_fields(
+        merged.unit,
+        merged.unit_price_paise,
+        merged.mrp_paise,
+        merged.cost_paise,
+        merged.gst_rate_bps,
+        merged.stock_qty,
+        merged.low_threshold,
+    ) {
+        let _ = tx.rollback().await;
+        return from_err(e);
+    }
+    let delta = merged.stock_qty - row.stock_qty;
+    if !delta.is_finite() {
+        let _ = tx.rollback().await;
+        return PosResult::err(PosApiErrorCode::InvalidQty, "stock delta must be finite");
+    }
+    let res = sqlx::query("UPDATE products SET name=?, sku=?, unit=?, unit_price_paise=?, mrp_paise=?, gst_rate_bps=?, stock_qty=?, low_threshold=?, cost_paise=?, barcode=?, image_path=?, updated_at=? WHERE id=?")
+        .bind(&merged.name).bind(&merged.sku).bind(merged.unit.as_str()).bind(merged.unit_price_paise)
+        .bind(merged.mrp_paise).bind(merged.gst_rate_bps).bind(merged.stock_qty).bind(merged.low_threshold)
+        .bind(merged.cost_paise).bind(&merged.barcode).bind(&merged.image_path).bind(now_iso()).bind(&id)
+        .execute(&mut *tx).await;
+    if let Err(e) = res {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    if delta != 0.0
+        && let Err(e) = insert_ledger(&mut *tx, &id, delta, "adjustment", None).await
+    {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    PosResult::ok(merged)
+}
+
+async fn product_get_core(state: &DbState, id: String) -> PosResult<Option<Product>> {
+    match fetch_product_row(&state.pool, &id).await {
+        Ok(Some(row)) => PosResult::ok(Some(Product::from(row))),
+        Ok(None) => PosResult::ok(None),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn stock_in_core(state: &DbState, product_id: String, qty: f64) -> PosResult<Product> {
+    let mut tx = match state.pool.begin().await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    let row = match fetch_product_row(&mut *tx, &product_id).await {
+        Ok(Some(r)) => r,
+        Ok(None) => {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
+        }
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    };
+    if let Some(e) = validate_qty(qty, Unit::from_db(&row.unit)) {
+        let _ = tx.rollback().await;
+        return from_err(e);
+    }
+    let new_stock = row.stock_qty + qty;
+    if !new_stock.is_finite() {
+        let _ = tx.rollback().await;
+        return PosResult::err(
+            PosApiErrorCode::InvalidQty,
+            "Resulting stockQty must be finite",
+        );
+    }
+    if let Err(e) = insert_ledger(&mut *tx, &product_id, qty, "purchase", None).await {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    // Restock creates the next batch (bounded by max_batches_per_product).
+    let batch_count: i64 = match sqlx::query_scalar(
+        "SELECT COUNT(*) FROM product_batches WHERE product_id = ?",
+    )
+    .bind(&product_id)
+    .fetch_one(&mut *tx)
+    .await
+    {
+        Ok(c) => c,
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    };
+    if batch_count >= MAX_BATCHES_PER_PRODUCT {
+        let _ = tx.rollback().await;
+        return PosResult::err(
+            PosApiErrorCode::InvalidAmount,
+            "Maximum batches per product reached (100)",
+        );
+    }
+    let r = sqlx::query("INSERT INTO product_batches (id, product_id, batch_code, cost_price_paise, qty_received, qty_remaining, expiry_date, created_at) VALUES (?, ?, ?, ?, ?, ?, NULL, ?)")
+        .bind(new_id()).bind(&product_id)
+        .bind(generate_batch_code(&row.sku, (batch_count + 1) as u32))
+        .bind(row.cost_paise).bind(qty).bind(qty).bind(now_iso())
+        .execute(&mut *tx).await;
+    if let Err(e) = r {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    // stock_in accepts no barcode input and never writes one from the
+    // caller; persist the normalized existing barcode defensively so a
+    // legacy "" can never survive (or be returned by) a restock.
+    let res = sqlx::query("UPDATE products SET stock_qty = ?, barcode = ?, updated_at = ? WHERE id = ?")
+        .bind(new_stock)
+        .bind(normalize_barcode(&row.barcode))
+        .bind(now_iso())
+        .bind(&product_id)
+        .execute(&mut *tx)
+        .await;
+    if let Err(e) = res {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    match fetch_product_row(&state.pool, &product_id).await {
+        Ok(Some(r)) => PosResult::ok(Product::from(r)),
+        Ok(None) => PosResult::err(PosApiErrorCode::NotFound, "Product not found"),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn customer_list_core(state: &DbState) -> PosResult<Vec<Customer>> {
+    match sqlx::query_as::<_, CustomerRow>("SELECT * FROM customers ORDER BY rowid")
+        .fetch_all(&state.pool)
+        .await
+    {
+        Ok(rows) => PosResult::ok(rows.into_iter().map(Customer::from).collect()),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn payment_record_core(
+    state: &DbState,
+    customer_id: String,
+    amount_paise: i64,
+    note: Option<String>,
+) -> PosResult<KhataEntry> {
+    if amount_paise <= 0 {
+        return PosResult::err(
+            PosApiErrorCode::InvalidAmount,
+            "amountPaise must be greater than 0",
+        );
+    }
+    let exists: Option<i64> =
+        match sqlx::query_scalar("SELECT COUNT(*) FROM customers WHERE id = ?")
+            .bind(&customer_id)
+            .fetch_one(&state.pool)
+            .await
+        {
+            Ok(c) => Some(c),
+            Err(e) => return db_err(e),
+        };
+    if exists.unwrap_or(0) == 0 {
+        return PosResult::err(PosApiErrorCode::NotFound, "Customer not found");
+    }
+    let entry = KhataEntry {
+        id: new_id(),
+        customer_id: customer_id.clone(),
+        amount_paise,
+        kind: KhataKind::Payment,
+        note: note.unwrap_or_default(),
+        created_at: now_iso(),
+    };
+    let mut tx = match state.pool.begin().await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    let r1 = sqlx::query("UPDATE customers SET credit_balance_paise = credit_balance_paise - ?, updated_at = ? WHERE id = ?")
+        .bind(amount_paise).bind(now_iso()).bind(&customer_id).execute(&mut *tx).await;
+    if let Err(e) = r1 {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    let r2 = sqlx::query("INSERT INTO khata_ledger (id, customer_id, amount_paise, kind, note, created_at, device_id) VALUES (?, ?, ?, ?, ?, ?, ?)")
+        .bind(&entry.id).bind(&entry.customer_id).bind(entry.amount_paise).bind(entry.kind.as_str())
+        .bind(&entry.note).bind(&entry.created_at).bind(DEVICE_ID).execute(&mut *tx).await;
+    if let Err(e) = r2 {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    PosResult::ok(entry)
+}
+
+async fn khata_list_core(state: &DbState, customer_id: String) -> PosResult<Vec<KhataEntry>> {
+    let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM customers WHERE id = ?")
+        .bind(&customer_id)
+        .fetch_one(&state.pool)
+        .await
+    {
+        Ok(c) => c,
+        Err(e) => return db_err(e),
+    };
+    if count == 0 {
+        return PosResult::err(PosApiErrorCode::NotFound, "Customer not found");
+    }
+    match sqlx::query_as::<_, KhataRow>(
+        "SELECT * FROM khata_ledger WHERE customer_id = ? ORDER BY rowid",
+    )
+    .bind(&customer_id)
+    .fetch_all(&state.pool)
+    .await
+    {
+        Ok(rows) => PosResult::ok(rows.into_iter().map(KhataEntry::from).collect()),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn cart_list_core(state: &DbState) -> PosResult<Vec<CartItem>> {
+    match fetch_cart(&state.pool).await {
+        Ok(items) => PosResult::ok(items),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn cart_add_core(state: &DbState, product_id: String, qty: f64, batch_id: Option<String>) -> PosResult<Vec<CartItem>> {
+    let mut tx = match state.pool.begin_with("BEGIN IMMEDIATE").await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    let row = match fetch_product_row(&mut *tx, &product_id).await {
+        Ok(Some(r)) => r,
+        Ok(None) => {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
+        }
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    };
+    if let Some(e) = validate_qty(qty, Unit::from_db(&row.unit)) {
+        let _ = tx.rollback().await;
+        return from_err(e);
+    }
+    // Option A (batch locking): a scanned batch QR locks its batchId onto the
+    // cart line; the locked batch must belong to this product.
+    if let Some(bid) = &batch_id {
+        let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM product_batches WHERE id = ? AND product_id = ?")
+            .bind(bid).bind(&product_id).fetch_one(&mut *tx).await {
+            Ok(c) => c,
+            Err(e) => { let _ = tx.rollback().await; return db_err(e); }
+        };
+        if count == 0 {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::NotFound, "Batch not found");
+        }
+    }
+    let existing_qty: Option<f64> =
+        match sqlx::query_scalar("SELECT qty FROM cart_items WHERE product_id = ?")
+            .bind(&product_id)
+            .fetch_optional(&mut *tx)
+            .await
+        {
+            Ok(q) => q,
+            Err(e) => {
+                let _ = tx.rollback().await;
+                return db_err(e);
+            }
+        };
+    let new_qty = match existing_qty {
+        Some(cur_qty) => {
+            let sum = cur_qty + qty;
+            if !sum.is_finite() {
+                let _ = tx.rollback().await;
+                return PosResult::err(
+                    PosApiErrorCode::InvalidQty,
+                    "Resulting cart qty must be finite",
+                );
+            }
+            sum
+        }
+        None => {
+            let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM cart_items")
+                .fetch_one(&mut *tx)
+                .await
+            {
+                Ok(c) => c,
+                Err(e) => {
+                    let _ = tx.rollback().await;
+                    return db_err(e);
+                }
+            };
+            if count >= MAX_CART_ITEMS {
+                let _ = tx.rollback().await;
+                return PosResult::err(
+                    PosApiErrorCode::MaxCartItems,
+                    "Cart is full (max 200 distinct lines)",
+                );
+            }
+            qty
+        }
+    };
+    let res = if let Some(bid) = &batch_id {
+        sqlx::query("INSERT INTO cart_items (product_id, qty, unit_price_paise, batch_id) VALUES (?, ?, ?, ?) ON CONFLICT(product_id) DO UPDATE SET qty = excluded.qty, unit_price_paise = excluded.unit_price_paise, batch_id = excluded.batch_id")
+            .bind(&product_id).bind(new_qty).bind(row.unit_price_paise).bind(bid).execute(&mut *tx).await
+    } else {
+        sqlx::query("INSERT INTO cart_items (product_id, qty, unit_price_paise) VALUES (?, ?, ?) ON CONFLICT(product_id) DO UPDATE SET qty = excluded.qty, unit_price_paise = excluded.unit_price_paise")
+            .bind(&product_id).bind(new_qty).bind(row.unit_price_paise).execute(&mut *tx).await
+    };
+    if let Err(e) = res {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    match fetch_cart(&state.pool).await {
+        Ok(items) => PosResult::ok(items),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn cart_update_core(
+    state: &DbState,
+    product_id: String,
+    qty: f64,
+) -> PosResult<Vec<CartItem>> {
+    let row = match fetch_product_row(&state.pool, &product_id).await {
+        Ok(Some(r)) => r,
+        Ok(None) => return PosResult::err(PosApiErrorCode::NotFound, "Product not found"),
+        Err(e) => return db_err(e),
+    };
+    if let Some(e) = validate_qty(qty, Unit::from_db(&row.unit)) {
+        return from_err(e);
+    }
+    let res =
+        sqlx::query("UPDATE cart_items SET qty = ?, unit_price_paise = ? WHERE product_id = ?")
+            .bind(qty)
+            .bind(row.unit_price_paise)
+            .bind(&product_id)
+            .execute(&state.pool)
+            .await;
+    match res {
+        Ok(r) if r.rows_affected() == 0 => {
+            PosResult::err(PosApiErrorCode::NotFound, "Cart item not found")
+        }
+        Ok(_) => match fetch_cart(&state.pool).await {
+            Ok(items) => PosResult::ok(items),
+            Err(e) => db_err(e),
+        },
+        Err(e) => db_err(e),
+    }
+}
+
+async fn cart_remove_core(state: &DbState, product_id: String) -> PosResult<Vec<CartItem>> {
+    match sqlx::query("DELETE FROM cart_items WHERE product_id = ?")
+        .bind(&product_id)
+        .execute(&state.pool)
+        .await
+    {
+        Ok(r) if r.rows_affected() == 0 => {
+            PosResult::err(PosApiErrorCode::NotFound, "Cart item not found")
+        }
+        Ok(_) => match fetch_cart(&state.pool).await {
+            Ok(items) => PosResult::ok(items),
+            Err(e) => db_err(e),
+        },
+        Err(e) => db_err(e),
+    }
+}
+
+async fn cart_clear_core(state: &DbState) -> PosResult<()> {
+    match sqlx::query("DELETE FROM cart_items")
+        .execute(&state.pool)
+        .await
+    {
+        Ok(_) => PosResult::ok(()),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn held_bill_list_core(state: &DbState) -> PosResult<Vec<HeldBill>> {
+    match sqlx::query_as::<_, HeldRow>("SELECT * FROM held_bills ORDER BY rowid")
+        .fetch_all(&state.pool)
+        .await
+    {
+        Ok(rows) => {
+            let mut bills = Vec::with_capacity(rows.len());
+            for r in rows {
+                match held_from_row(r) {
+                    Ok(b) => bills.push(b),
+                    Err(e) => return from_err(e),
+                }
+            }
+            PosResult::ok(bills)
+        }
+        Err(e) => db_err(e),
+    }
+}
+
+async fn held_bill_hold_core(
+    state: &DbState,
+    label: String,
+    customer_id: Option<String>,
+) -> PosResult<HeldBill> {
+    let mut tx = match state.pool.begin_with("BEGIN IMMEDIATE").await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    let cart = match fetch_cart(&mut *tx).await {
+        Ok(c) => c,
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    };
+    if cart.is_empty() {
+        let _ = tx.rollback().await;
+        return PosResult::err(PosApiErrorCode::EmptyCart, "Cannot hold an empty cart");
+    }
+    if let Some(cid) = &customer_id {
+        let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM customers WHERE id = ?")
+            .bind(cid)
+            .fetch_one(&mut *tx)
+            .await
+        {
+            Ok(c) => c,
+            Err(e) => {
+                let _ = tx.rollback().await;
+                return db_err(e);
+            }
+        };
+        if count == 0 {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::NotFound, "Customer not found");
+        }
+    }
+    if cart.iter().any(|item| !item.qty.is_finite()) {
+        let _ = tx.rollback().await;
+        return PosResult::err(PosApiErrorCode::InvalidQty, "Cart item qty must be finite");
+    }
+    let bill = HeldBill {
+        id: new_id(),
+        label: if label.is_empty() {
+            "Held bill".to_string()
+        } else {
+            label
+        },
+        items: cart,
+        created_at: now_iso(),
+        customer_id,
+    };
+    let items_json = match serialize_held_items(&bill.items) {
+        Ok(j) => j,
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return from_err(e);
+        }
+    };
+    let r = sqlx::query("INSERT INTO held_bills (id, label, items_json, customer_id, created_at) SELECT ?, ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM held_bills) < ?")
+        .bind(&bill.id).bind(&bill.label).bind(&items_json).bind(&bill.customer_id).bind(&bill.created_at).bind(MAX_HELD_BILLS)
+        .execute(&mut *tx).await;
+    match r {
+        Ok(result) if result.rows_affected() == 0 => {
+            let _ = tx.rollback().await;
+            return PosResult::err(
+                PosApiErrorCode::MaxHeldBills,
+                "Maximum held bills reached (3)",
+            );
+        }
+        Ok(_) => {}
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    }
+    let r = sqlx::query("DELETE FROM cart_items")
+        .execute(&mut *tx)
+        .await;
+    if let Err(e) = r {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    PosResult::ok(bill)
+}
+
+async fn held_bill_recall_core(state: &DbState, id: String) -> PosResult<HeldBill> {
+    let row = match sqlx::query_as::<_, HeldRow>("SELECT * FROM held_bills WHERE id = ?")
+        .bind(&id)
+        .fetch_optional(&state.pool)
+        .await
+    {
+        Ok(r) => r,
+        Err(e) => return db_err(e),
+    };
+    let Some(row) = row else {
+        return PosResult::err(PosApiErrorCode::NotFound, "Held bill not found");
+    };
+    let bill = match held_from_row(row) {
+        Ok(b) => b,
+        Err(e) => return from_err(e),
+    };
+    let mut tx = match state.pool.begin().await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    if let Err(e) = sqlx::query("DELETE FROM cart_items")
+        .execute(&mut *tx)
+        .await
+    {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    for item in &bill.items {
+        let r = sqlx::query("INSERT INTO cart_items (product_id, qty, unit_price_paise, batch_id, cost_price_paise) VALUES (?, ?, ?, ?, ?) ON CONFLICT(product_id) DO UPDATE SET qty = excluded.qty, unit_price_paise = excluded.unit_price_paise, batch_id = excluded.batch_id, cost_price_paise = excluded.cost_price_paise")
+            .bind(&item.product_id).bind(item.qty).bind(item.unit_price_paise).bind(&item.batch_id).bind(&item.cost_price_paise).execute(&mut *tx).await;
+        if let Err(e) = r {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+    }
+    if let Err(e) = sqlx::query("DELETE FROM held_bills WHERE id = ?")
+        .bind(&id)
+        .execute(&mut *tx)
+        .await
+    {
+        let _ = tx.rollback().await;
+        return db_err(e);
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    PosResult::ok(bill)
+}
+
+async fn held_bill_delete_core(state: &DbState, id: String) -> PosResult<()> {
+    match sqlx::query("DELETE FROM held_bills WHERE id = ?")
+        .bind(&id)
+        .execute(&state.pool)
+        .await
+    {
+        Ok(r) if r.rows_affected() == 0 => {
+            PosResult::err(PosApiErrorCode::NotFound, "Held bill not found")
+        }
+        Ok(_) => PosResult::ok(()),
+        Err(e) => db_err(e),
+    }
+}
+
+#[derive(Debug, FromRow)]
+struct CheckoutLine {
+    product_id: String,
+    qty: f64,
+    unit_price_paise: i64,
+    gst_rate_bps: Option<i64>,
+    batch_id: Option<String>,
+}
+
+async fn checkout_core(state: &DbState, input: CheckoutInput) -> PosResult<Invoice> {
+    let discount_paise = input.discount_paise.unwrap_or(0);
+    let round_off_paise = input.round_off_paise.unwrap_or(0);
+    // b-03.1 D4: |roundOffPaise| < 100 paise (reject >= ₹1 round-off).
+    if round_off_paise < -99 || round_off_paise > 99 {
+        return PosResult::err(
+            PosApiErrorCode::InvalidAmount,
+            "roundOffPaise must be between -99 and 99",
+        );
+    }
+    if discount_paise < 0 {
+        return PosResult::err(
+            PosApiErrorCode::InvalidAmount,
+            "discountPaise must not be negative",
+        );
+    }
+    let payment_mode = match parse_payment_mode(&input.payment_mode) {
+        Ok(m) => m,
+        Err(e) => return from_err(e),
+    };
+    let mut tx = match state.pool.begin_with("BEGIN IMMEDIATE").await {
+        Ok(t) => t,
+        Err(e) => return tx_err(e),
+    };
+    let lines = match sqlx::query_as::<_, CheckoutLine>(
+        "SELECT c.product_id AS product_id, c.qty AS qty, c.unit_price_paise AS unit_price_paise, p.gst_rate_bps AS gst_rate_bps, c.batch_id AS batch_id FROM cart_items c LEFT JOIN products p ON p.id = c.product_id ORDER BY c.rowid",
+    ).fetch_all(&mut *tx).await {
+        Ok(l) => l,
+        Err(e) => { let _ = tx.rollback().await; return tx_err(e); }
+    };
+    if lines.is_empty() {
+        let _ = tx.rollback().await;
+        return PosResult::err(PosApiErrorCode::EmptyCart, "Cart is empty");
+    }
+    // LEFT JOIN seam: a cart line whose product was deleted mid-flight has NULL
+    // gst_rate_bps -> typed not_found with rollback (cart preserved, no invoice).
+    if lines.iter().any(|l| l.gst_rate_bps.is_none()) {
+        let _ = tx.rollback().await;
+        return PosResult::err(PosApiErrorCode::NotFound, "Product not found");
+    }
+    // Pre-check customer_id existence whenever provided, regardless of payment mode,
+    // so an unknown customer never reaches the invoices FK constraint.
+    if let Some(cid) = &input.customer_id {
+        let count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM customers WHERE id = ?")
+            .bind(cid)
+            .fetch_one(&mut *tx)
+            .await
+        {
+            Ok(c) => c,
+            Err(e) => {
+                let _ = tx.rollback().await;
+                return tx_err(e);
+            }
+        };
+        if count == 0 {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::NotFound, "Customer not found");
+        }
+    }
+    if payment_mode == PaymentMode::CreditKhata {
+        let Some(_cid) = &input.customer_id else {
+            let _ = tx.rollback().await;
+            return PosResult::err(
+                PosApiErrorCode::CustomerRequired,
+                "Customer is required for credit_khata",
+            );
+        };
+    }
+    let mut subtotal_paise: i64 = 0;
+    let mut gst_paise: i64 = 0;
+    for line in &lines {
+        let bps = line.gst_rate_bps.unwrap_or(0);
+        if !GST_RATES_BPS.contains(&bps) {
+            let _ = tx.rollback().await;
+            return PosResult::err(
+                PosApiErrorCode::InvalidGstRate,
+                "GST rate must be one of 0, 500, 1200, 1800, 2800 bps",
+            );
+        }
+        let gross = match line_gross_paise(line.unit_price_paise, line.qty) {
+            Ok(g) => g,
+            Err(e) => {
+                let _ = tx.rollback().await;
+                return from_err(e);
+            }
+        };
+        assert!(gross >= 0, "lineGrossPaise >= 0 invariant");
+        let Some(new_subtotal) = subtotal_paise.checked_add(gross) else {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::InvalidAmount, "subtotal paise overflow");
+        };
+        subtotal_paise = new_subtotal;
+        let Some(new_gst) = gst_paise.checked_add(line_gst_paise(gross, bps)) else {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::InvalidAmount, "gst paise overflow");
+        };
+        gst_paise = new_gst;
+    }
+    let cgst_paise = gst_paise.div_euclid(2);
+    let sgst_paise = gst_paise - cgst_paise;
+    // Paired airlock (b-03.1 B5): discount must not exceed the tax-inclusive
+    // subtotal, and the final total must never go negative.
+    if discount_paise > subtotal_paise {
+        let _ = tx.rollback().await;
+        return PosResult::err(
+            PosApiErrorCode::InvalidAmount,
+            "discountPaise exceeds subtotal",
+        );
+    }
+    // Formula: total = subtotal - discount + roundOff, where subtotal is
+    // tax-inclusive (gst_paise is extracted from it, never added on top).
+    // Checked arithmetic first: overflow (None) or a negative total both
+    // roll back as invalid_amount — never an unchecked subtraction/addition.
+    let total_paise = match subtotal_paise
+        .checked_sub(discount_paise)
+        .and_then(|v| v.checked_add(round_off_paise))
+    {
+        Some(v) if v >= 0 => v,
+        Some(_) => {
+            let _ = tx.rollback().await;
+            return PosResult::err(
+                PosApiErrorCode::InvalidAmount,
+                "roundOffPaise makes total negative",
+            );
+        }
+        None => {
+            let _ = tx.rollback().await;
+            return PosResult::err(PosApiErrorCode::InvalidAmount, "total paise overflow");
+        }
+    };
+    assert!(cgst_paise + sgst_paise == gst_paise, "cgst+sgst invariant");
+    assert!(total_paise >= 0, "totalPaise >= 0 invariant");
+
+    let invoice_id = new_id();
+    let created_at = now_iso();
+    let invoice_count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
+        .fetch_one(&mut *tx)
+        .await
+    {
+        Ok(c) => c,
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return tx_err(e);
+        }
+    };
+    let invoice_no = format!("INV-{:04}", invoice_count + 1);
+    let r = sqlx::query("INSERT INTO invoices (id, invoice_no, subtotal_paise, gst_paise, cgst_paise, sgst_paise, total_paise, round_off_paise, discount_paise, payment_mode, customer_id, created_at, device_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
+        .bind(&invoice_id).bind(&invoice_no).bind(subtotal_paise).bind(gst_paise).bind(cgst_paise).bind(sgst_paise)
+        .bind(total_paise).bind(round_off_paise).bind(discount_paise).bind(payment_mode.as_str())
+        .bind(&input.customer_id).bind(&created_at).bind(DEVICE_ID).execute(&mut *tx).await;
+    if let Err(e) = r {
+        let _ = tx.rollback().await;
+        return tx_err(e);
+    }
+    // FEFO/FIFO batch deduction (spec §6.4): locked batch first if present,
+    // else expiry ASC NULLS LAST, created_at ASC across active batches.
+    #[derive(Debug, FromRow)]
+    struct BatchDeductRow {
+        id: String,
+        qty_remaining: f64,
+        cost_price_paise: i64,
+    }
+    let mut invoice_items: Vec<InvoiceItem> = Vec::new();
+    for line in &lines {
+        let mut segments: Vec<InvoiceItem> = Vec::new();
+        let mut remaining = line.qty;
+        if let Some(locked_id) = &line.batch_id {
+            let batch = match sqlx::query_as::<_, BatchDeductRow>(
+                "SELECT id, qty_remaining, cost_price_paise FROM product_batches WHERE id = ? AND product_id = ?",
+            )
+            .bind(locked_id)
+            .bind(&line.product_id)
+            .fetch_optional(&mut *tx)
+            .await
+            {
+                Ok(b) => b,
+                Err(e) => {
+                    let _ = tx.rollback().await;
+                    return tx_err(e);
+                }
+            };
+            match batch {
+                Some(b) if b.qty_remaining + 1e-9 >= remaining => {
+                    let r = sqlx::query(
+                        "UPDATE product_batches SET qty_remaining = qty_remaining - ? WHERE id = ?",
+                    )
+                    .bind(remaining)
+                    .bind(&b.id)
+                    .execute(&mut *tx)
+                    .await;
+                    if let Err(e) = r {
+                        let _ = tx.rollback().await;
+                        return tx_err(e);
+                    }
+                    segments.push(InvoiceItem {
+                        product_id: line.product_id.clone(),
+                        qty: remaining,
+                        unit_price_paise: line.unit_price_paise,
+                        batch_id: Some(b.id.clone()),
+                        cost_price_paise: Some(b.cost_price_paise),
+                    });
+                    remaining = 0.0;
+                }
+                _ => {
+                    let _ = tx.rollback().await;
+                    return PosResult::err(
+                        PosApiErrorCode::InvalidAmount,
+                        "Locked batch has insufficient qtyRemaining",
+                    );
+                }
+            }
+        } else {
+            let batches = match sqlx::query_as::<_, BatchDeductRow>(
+                "SELECT id, qty_remaining, cost_price_paise FROM product_batches \
+                 WHERE product_id = ? AND qty_remaining > 0 \
+                 ORDER BY CASE WHEN expiry_date IS NULL THEN 1 ELSE 0 END, expiry_date ASC, created_at ASC, rowid ASC",
+            )
+            .bind(&line.product_id)
+            .fetch_all(&mut *tx)
+            .await
+            {
+                Ok(b) => b,
+                Err(e) => {
+                    let _ = tx.rollback().await;
+                    return tx_err(e);
+                }
+            };
+            for b in batches {
+                if remaining <= 0.0 {
+                    break;
+                }
+                let take = remaining.min(b.qty_remaining);
+                if take <= 0.0 {
+                    continue;
+                }
+                let r = sqlx::query(
+                    "UPDATE product_batches SET qty_remaining = qty_remaining - ? WHERE id = ?",
+                )
+                .bind(take)
+                .bind(&b.id)
+                .execute(&mut *tx)
+                .await;
+                if let Err(e) = r {
+                    let _ = tx.rollback().await;
+                    return tx_err(e);
+                }
+                segments.push(InvoiceItem {
+                    product_id: line.product_id.clone(),
+                    qty: take,
+                    unit_price_paise: line.unit_price_paise,
+                    batch_id: Some(b.id.clone()),
+                    cost_price_paise: Some(b.cost_price_paise),
+                });
+                remaining -= take;
+            }
+            if remaining > 0.0 {
+                // Oversell / untracked stock tolerance: unattributed segment.
+                segments.push(InvoiceItem {
+                    product_id: line.product_id.clone(),
+                    qty: remaining,
+                    unit_price_paise: line.unit_price_paise,
+                    batch_id: None,
+                    cost_price_paise: None,
+                });
+                remaining = 0.0;
+            }
+        }
+        assert!(remaining.abs() < 1e-9, "FEFO deduction must cover line qty");
+        for seg in &segments {
+            let r = sqlx::query("INSERT INTO invoice_items (id, invoice_id, product_id, qty, unit_price_paise, batch_id, cost_price_paise) VALUES (?, ?, ?, ?, ?, ?, ?)")
+                .bind(new_id()).bind(&invoice_id).bind(&seg.product_id).bind(seg.qty).bind(seg.unit_price_paise)
+                .bind(&seg.batch_id).bind(seg.cost_price_paise)
+                .execute(&mut *tx).await;
+            if let Err(e) = r {
+                let _ = tx.rollback().await;
+                return tx_err(e);
+            }
+        }
+        invoice_items.extend(segments);
+        if let Err(e) = insert_ledger(
+            &mut *tx,
+            &line.product_id,
+            -line.qty,
+            "sale",
+            Some(&invoice_id),
+        )
+        .await
+        {
+            let _ = tx.rollback().await;
+            return tx_err(e);
+        }
+        let r = sqlx::query(
+            "UPDATE products SET stock_qty = stock_qty - ?, updated_at = ? WHERE id = ?",
+        )
+        .bind(line.qty)
+        .bind(&created_at)
+        .bind(&line.product_id)
+        .execute(&mut *tx)
+        .await;
+        if let Err(e) = r {
+            let _ = tx.rollback().await;
+            return tx_err(e);
+        }
+    }
+    if payment_mode == PaymentMode::CreditKhata {
+        let cid = input.customer_id.clone().unwrap_or_default();
+        let r = sqlx::query("INSERT INTO khata_ledger (id, customer_id, amount_paise, kind, note, created_at, device_id) VALUES (?, ?, ?, 'charge', ?, ?, ?)")
+            .bind(new_id()).bind(&cid).bind(total_paise).bind(format!("Invoice {invoice_id}")).bind(&created_at).bind(DEVICE_ID)
+            .execute(&mut *tx).await;
+        if let Err(e) = r {
+            let _ = tx.rollback().await;
+            return tx_err(e);
+        }
+        let r = sqlx::query("UPDATE customers SET credit_balance_paise = credit_balance_paise + ?, updated_at = ? WHERE id = ?")
+            .bind(total_paise).bind(&created_at).bind(&cid).execute(&mut *tx).await;
+        if let Err(e) = r {
+            let _ = tx.rollback().await;
+            return tx_err(e);
+        }
+    }
+    if let Err(e) = sqlx::query("DELETE FROM cart_items")
+        .execute(&mut *tx)
+        .await
+    {
+        let _ = tx.rollback().await;
+        return tx_err(e);
+    }
+    // Pre-commit seam asserts: still inside the transaction, and the invoice
+    // written above is visible in this transaction before commit.
+    assert!(
+        tx.is_in_transaction(),
+        "checkout tx must be in transaction before commit"
+    );
+    let in_tx_count: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM invoices WHERE id = ?")
+        .bind(&invoice_id)
+        .fetch_one(&mut *tx)
+        .await
+    {
+        Ok(count) => count,
+        Err(e) => {
+            let _ = tx.rollback().await;
+            return tx_err(e);
+        }
+    };
+    assert!(
+        in_tx_count == 1,
+        "checkout tx must contain the new invoice before commit"
+    );
+    if let Err(e) = tx.commit().await {
+        return tx_err(e);
+    }
+    PosResult::ok(Invoice {
+        id: invoice_id,
+        invoice_no,
+        items: invoice_items,
+        subtotal_paise,
+        gst_paise,
+        cgst_paise,
+        sgst_paise,
+        total_paise,
+        round_off_paise,
+        discount_paise,
+        payment_mode,
+        customer_id: input.customer_id.clone(),
+        created_at,
+    })
+}
+
+#[derive(Debug, FromRow)]
+struct InsightLineRow {
+    product_id: String,
+    stock_qty: f64,
+    cost_paise: i64,
+    item_qty: Option<f64>,
+    item_unit_price_paise: Option<i64>,
+    sold_at: Option<String>,
+}
+
+struct InsightAcc {
+    product_id: String,
+    stock_qty: f64,
+    revenue_paise: i64,
+    cost_paise_total: i64,
+    qty30: f64,
+    last_sold_at: Option<String>,
+}
+
+async fn insights_list_core(state: &DbState) -> PosResult<Vec<StockInsight>> {
+    let cutoff = format_iso(now_secs() - 30 * 86_400);
+    let rows = match sqlx::query_as::<_, InsightLineRow>(
+        "SELECT p.id AS product_id, p.stock_qty AS stock_qty, p.cost_paise AS cost_paise, \
+         ii.qty AS item_qty, ii.unit_price_paise AS item_unit_price_paise, inv.created_at AS sold_at \
+         FROM products p \
+         LEFT JOIN invoice_items ii ON ii.product_id = p.id \
+         LEFT JOIN invoices inv ON inv.id = ii.invoice_id \
+         ORDER BY p.rowid, ii.rowid",
+    )
+    .fetch_all(&state.pool)
+    .await
+    {
+        Ok(rows) => rows,
+        Err(e) => return db_err(e),
+    };
+
+    let mut accs: Vec<InsightAcc> = Vec::new();
+    for r in rows {
+        let acc = match accs.last_mut() {
+            Some(last) if last.product_id == r.product_id => last,
+            _ => {
+                accs.push(InsightAcc {
+                    product_id: r.product_id,
+                    stock_qty: r.stock_qty,
+                    revenue_paise: 0,
+                    cost_paise_total: 0,
+                    qty30: 0.0,
+                    last_sold_at: None,
+                });
+                accs.last_mut().expect("pushed insight accumulator")
+            }
+        };
+        if let (Some(qty), Some(unit_price_paise)) = (r.item_qty, r.item_unit_price_paise) {
+            let line_rev = match line_gross_paise(unit_price_paise, qty) {
+                Ok(v) => v,
+                Err(e) => return from_err(e),
+            };
+            let Some(new_rev) = acc.revenue_paise.checked_add(line_rev) else {
+                return PosResult::err(
+                    PosApiErrorCode::InvalidAmount,
+                    "insight revenue paise overflow",
+                );
+            };
+            acc.revenue_paise = new_rev;
+
+            let line_cost = match line_gross_paise(r.cost_paise, qty) {
+                Ok(v) => v,
+                Err(e) => return from_err(e),
+            };
+            let Some(new_cost) = acc.cost_paise_total.checked_add(line_cost) else {
+                return PosResult::err(
+                    PosApiErrorCode::InvalidAmount,
+                    "insight cost paise overflow",
+                );
+            };
+            acc.cost_paise_total = new_cost;
+
+            if r.sold_at.as_deref().is_some_and(|ts| ts >= cutoff.as_str()) {
+                acc.qty30 += qty;
+            }
+            if let Some(ts) = r.sold_at {
+                match &mut acc.last_sold_at {
+                    Some(prev) if ts > *prev => *prev = ts,
+                    None => acc.last_sold_at = Some(ts),
+                    _ => {}
+                }
+            }
+        }
+    }
+
+    let mut insights = Vec::with_capacity(accs.len());
+    for r in accs {
+        let Some(gross_margin_paise) = r.revenue_paise.checked_sub(r.cost_paise_total) else {
+            return PosResult::err(
+                PosApiErrorCode::InvalidAmount,
+                "insight gross margin paise overflow",
+            );
+        };
+        let velocity = r.qty30 / 30.0;
+        let days_left = if velocity == 0.0 {
+            None
+        } else if r.stock_qty <= 0.0 {
+            Some(0.0)
+        } else {
+            Some(r.stock_qty / velocity)
+        };
+        insights.push(StockInsight {
+            product_id: r.product_id,
+            revenue_paise: r.revenue_paise,
+            gross_margin_paise,
+            days_left,
+            last_sold_at: r.last_sold_at,
+        });
+    }
+    PosResult::ok(insights)
+}
+
+// ---------- b-03 cores: settings / batches / import / image / scan ----------
+
+#[derive(Debug, FromRow)]
+struct StoreSettingsRow {
+    id: String,
+    shop_name: String,
+    upi_id: Option<String>,
+    phone: Option<String>,
+    address: Option<String>,
+    gstin: Option<String>,
+    updated_at: String,
+    printer_type: String,
+    printer_name: String,
+    printer_address: String,
+    paper_width_mm: i64,
+    auto_print: i64,
+}
+
+impl From<StoreSettingsRow> for StoreSettings {
+    fn from(r: StoreSettingsRow) -> Self {
+        Self {
+            id: r.id,
+            shop_name: r.shop_name,
+            upi_id: r.upi_id,
+            phone: r.phone,
+            address: r.address,
+            gstin: r.gstin,
+            updated_at: r.updated_at,
+            printer_type: r.printer_type,
+            printer_name: r.printer_name,
+            printer_address: r.printer_address,
+            paper_width_mm: r.paper_width_mm,
+            auto_print: r.auto_print != 0,
+        }
+    }
+}
+
+async fn fetch_store_settings<'e, E>(exec: E) -> Result<Option<StoreSettings>, sqlx::Error>
+where
+    E: sqlx::Executor<'e, Database = sqlx::Sqlite>,
+{
+    let row = sqlx::query_as::<_, StoreSettingsRow>(
+        "SELECT id, shop_name, upi_id, phone, address, gstin, updated_at, printer_type, printer_name, printer_address, paper_width_mm, auto_print FROM store_settings WHERE id = '1'",
+    )
+    .fetch_optional(exec)
+    .await?;
+    Ok(row.map(StoreSettings::from))
+}
+
+async fn store_settings_get_core(state: &DbState) -> PosResult<StoreSettings> {
+    match fetch_store_settings(&state.pool).await {
+        Ok(Some(s)) => PosResult::ok(s),
+        Ok(None) => {
+            let now = now_iso();
+            let r = sqlx::query(
+                "INSERT INTO store_settings (id, shop_name, upi_id, phone, address, gstin, updated_at) VALUES ('1', 'Hal-Khata', NULL, NULL, NULL, NULL, ?)",
+            )
+            .bind(&now)
+            .execute(&state.pool)
+            .await;
+            if let Err(e) = r {
+                return db_err(e);
+            }
+            match fetch_store_settings(&state.pool).await {
+                Ok(Some(s)) => PosResult::ok(s),
+                Ok(None) => PosResult::err(PosApiErrorCode::NotFound, "Store settings not found"),
+                Err(e) => db_err(e),
+            }
+        }
+        Err(e) => db_err(e),
+    }
+}
+
+async fn store_settings_update_core(
+    state: &DbState,
+    input: NewStoreSettings,
+) -> PosResult<StoreSettings> {
+    if let Some(name) = &input.shop_name {
+        if name.trim().is_empty() {
+            return PosResult::err(PosApiErrorCode::InvalidAmount, "shopName must not be empty");
+        }
+    }
+    if let Some(pt) = &input.printer_type {
+        if !matches!(pt.as_str(), "none" | "bluetooth" | "usb") {
+            return PosResult::err(PosApiErrorCode::InvalidAmount, "printer_type must be one of none, bluetooth, usb");
+        }
+    }
+    if let Some(pw) = input.paper_width_mm {
+        if pw != 58 && pw != 80 {
+            return PosResult::err(PosApiErrorCode::InvalidAmount, "paper_width_mm must be 58 or 80");
+        }
+    }
+    if let Some(addr) = &input.printer_address {
+        if !addr.is_empty() && !printer::is_valid_printer_address(addr) {
+            return PosResult::err(PosApiErrorCode::InvalidAmount, "printer_address is invalid");
+        }
+    }
+    let current = match store_settings_get_core(state).await {
+        r if r.ok => r.value.unwrap(),
+        r => return r,
+    };
+    // Partial update: None keeps the stored value; empty string clears
+    // nullable fields (TS sends "" when a field is cleared in the sheet).
+    let nullable = |v: &Option<String>, cur: &Option<String>| -> Option<String> {
+        match v {
+            None => cur.clone(),
+            Some(s) if s.is_empty() => None,
+            Some(s) => Some(s.clone()),
+        }
+    };
+    let merged = StoreSettings {
+        id: current.id.clone(),
+        shop_name: input.shop_name.clone().unwrap_or_else(|| current.shop_name.clone()),
+        upi_id: nullable(&input.upi_id, &current.upi_id),
+        phone: nullable(&input.phone, &current.phone),
+        address: nullable(&input.address, &current.address),
+        gstin: nullable(&input.gstin, &current.gstin),
+        updated_at: now_iso(),
+        printer_type: input.printer_type.clone().unwrap_or_else(|| current.printer_type.clone()),
+        printer_name: input.printer_name.clone().unwrap_or_else(|| current.printer_name.clone()),
+        printer_address: input.printer_address.clone().unwrap_or_else(|| current.printer_address.clone()),
+        paper_width_mm: input.paper_width_mm.unwrap_or(current.paper_width_mm),
+        auto_print: input.auto_print.unwrap_or(current.auto_print),
+    };
+    let auto_print_int = if input.auto_print.unwrap_or(current.auto_print) { 1 } else { 0 };
+    let r = sqlx::query(
+        "UPDATE store_settings SET shop_name=?, upi_id=?, phone=?, address=?, gstin=?, updated_at=?, printer_type=?, printer_name=?, printer_address=?, paper_width_mm=?, auto_print=? WHERE id='1'",
+    )
+    .bind(&merged.shop_name)
+    .bind(&merged.upi_id)
+    .bind(&merged.phone)
+    .bind(&merged.address)
+    .bind(&merged.gstin)
+    .bind(&merged.updated_at)
+    .bind(&merged.printer_type)
+    .bind(&merged.printer_name)
+    .bind(&merged.printer_address)
+    .bind(merged.paper_width_mm)
+    .bind(auto_print_int)
+    .execute(&state.pool)
+    .await;
+    match r {
+        Ok(_) => PosResult::ok(merged),
+        Err(e) => db_err(e),
+    }
+}
+
+fn parse_import_unit(s: &str) -> Option<Unit> {
+    match s.to_lowercase().as_str() {
+        "pcs" => Some(Unit::Pcs),
+        "kg" => Some(Unit::Kg),
+        "g" => Some(Unit::G),
+        "ltr" | "l" => Some(Unit::Ltr),
+        _ => None,
+    }
+}
+
+async fn bulk_import_products_core(
+    state: &DbState,
+    items: Vec<ImportProduct>,
+) -> PosResult<ImportResult> {
+    if items.len() > MAX_IMPORT_ROWS {
+        return PosResult::err(
+            PosApiErrorCode::MaxProducts,
+            "Maximum import rows reached (1000)",
+        );
+    }
+    // Row-level validation (spec §6.6): invalid rows reported, valid imported.
+    let mut errors: Vec<ImportRowResult> = Vec::new();
+    let mut valid_rows: Vec<(i64, ImportProduct)> = Vec::new();
+    for (idx, item) in items.iter().enumerate() {
+        let row_err: Option<String> = if item.name.trim().is_empty() {
+            Some("name is required".to_string())
+        } else if !item.selling_price_rupees.is_finite() || item.selling_price_rupees < 0.0 {
+            Some("sellingPriceRupees must be finite and >= 0".to_string())
+        } else if !item.cost_price_rupees.is_finite() || item.cost_price_rupees < 0.0 {
+            Some("costPriceRupees must be finite and >= 0".to_string())
+        } else if !item.stock_qty.is_finite() || item.stock_qty < 0.0 {
+            Some("stockQty must be finite and >= 0".to_string())
+        } else if parse_import_unit(&item.unit).is_none() {
+            Some("unit must be one of pcs, kg, g, ltr".to_string())
+        } else if ![0, 5, 12, 18, 28].contains(&item.gst_rate_percent) {
+            Some("gstRatePercent must be one of 0, 5, 12, 18, 28".to_string())
+        } else {
+            None
+        };
+        match row_err {
+            Some(e) => errors.push(ImportRowResult {
+                index: idx as i64,
+                valid: false,
+                product: None,
+                error: Some(e),
+            }),
+            None => valid_rows.push((idx as i64, item.clone())),
+        }
+    }
+    // b-03.1 D6/B1: barcodes are non-unique — no duplicate-barcode check
+    // (within batch or against DB). Empty barcodes normalize to NULL on insert.
+    let existing: i64 = match sqlx::query_scalar("SELECT COUNT(*) FROM products")
+        .fetch_one(&state.pool)
+        .await
+    {
+        Ok(c) => c,
+        Err(e) => return db_err(e),
+    };
+    if existing + valid_rows.len() as i64 > MAX_PRODUCTS {
+        return PosResult::err(PosApiErrorCode::MaxProducts, "Maximum products reached");
+    }
+    errors.sort_by_key(|e| e.index);
+    if valid_rows.is_empty() {
+        return PosResult::ok(ImportResult {
+            imported: 0,
+            errors,
+        });
+    }
+    let mut tx = match state.pool.begin().await {
+        Ok(t) => t,
+        Err(e) => return db_err(e),
+    };
+    let now = now_iso();
+    let mut seq = (existing + 1) as u32;
+    let mut imported: i64 = 0;
+    for (_orig_index, item) in &valid_rows {
+        let unit = parse_import_unit(&item.unit).unwrap_or(Unit::Pcs);
+        // Unique generated SKU.
+        let sku = loop {
+            let cand = generate_sku(&item.name, seq);
+            seq += 1;
+            let exists: i64 = match sqlx::query_scalar(
+                "SELECT COUNT(*) FROM products WHERE sku = ?",
+            )
+            .bind(&cand)
+            .fetch_one(&mut *tx)
+            .await
+            {
+                Ok(c) => c,
+                Err(e) => {
+                    let _ = tx.rollback().await;
+                    return db_err(e);
+                }
+            };
+            if exists == 0 {
+                break cand;
+            }
+        };
+        let id = new_id();
+        let unit_price = (item.selling_price_rupees * 100.0).round() as i64;
+        let cost = (item.cost_price_rupees * 100.0).round() as i64;
+        let r = sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id, barcode) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
+            .bind(&id).bind(&item.name).bind(&sku).bind(unit.as_str())
+            .bind(unit_price).bind(unit_price).bind(item.gst_rate_percent * 100)
+            .bind(item.stock_qty).bind(0.0f64).bind(cost).bind(&now).bind(DEVICE_ID).bind(&normalize_barcode(&item.barcode))
+            .execute(&mut *tx).await;
+        if let Err(e) = r {
+            let _ = tx.rollback().await;
+            return db_err(e);
+        }
+        if item.stock_qty > 0.0 {
+            if let Err(e) = insert_ledger(&mut *tx, &id, item.stock_qty, "adjustment", None).await {
+                let _ = tx.rollback().await;
+                return db_err(e);
+            }
+            // Bound guard (spec §6.2): a freshly imported product starts with
+            // zero batches, so the initial -B01 is always within the cap;
+            // the count check keeps the invariant explicit at this seam.
+            let batch_count: i64 = match sqlx::query_scalar(
+                "SELECT COUNT(*) FROM product_batches WHERE product_id = ?",
+            )
+            .bind(&id)
+            .fetch_one(&mut *tx)
+            .await
+            {
+                Ok(c) => c,
+                Err(e) => {
+                    let _ = tx.rollback().await;
+                    return db_err(e);
+                }
+            };
+            if batch_count >= MAX_BATCHES_PER_PRODUCT {
+                let _ = tx.rollback().await;
+                return PosResult::err(
+                    PosApiErrorCode::InvalidAmount,
+                    "Maximum batches per product reached (100)",
+                );
+            }
+            let r = sqlx::query("INSERT INTO product_batches (id, product_id, batch_code, cost_price_paise, qty_received, qty_remaining, expiry_date, created_at) VALUES (?, ?, ?, ?, ?, ?, NULL, ?)")
+                .bind(new_id()).bind(&id).bind(generate_batch_code(&sku, 1)).bind(cost)
+                .bind(item.stock_qty).bind(item.stock_qty).bind(&now)
+                .execute(&mut *tx).await;
+            if let Err(e) = r {
+                let _ = tx.rollback().await;
+                return db_err(e);
+            }
+        }
+        imported += 1;
+    }
+    if tx.commit().await.is_err() {
+        return PosResult::err(PosApiErrorCode::InvalidAmount, "db commit failed");
+    }
+    // Re-sort errors by original row index (DB-duplicate demotions appended late).
+    errors.sort_by_key(|e| e.index);
+    PosResult::ok(ImportResult { imported, errors })
+}
+
+async fn save_product_image_core(
+    state: &DbState,
+    image_dir: &Path,
+    product_id: &str,
+    base64_webp: &str,
+) -> PosResult<String> {
+    let bytes = match decode_base64(base64_webp) {
+        Ok(b) => b,
+        Err(()) => {
+            return PosResult::err(
+                PosApiErrorCode::InvalidAmount,
+                "base64Webp is not valid base64",
+            )
+        }
+    };
+    if bytes.is_empty() || bytes.len() > MAX_IMAGE_SIZE_BYTES {
+        return PosResult::err(
+            PosApiErrorCode::InvalidAmount,
+            "image must be between 1 and 500000 bytes",
+        );
+    }
+    match fetch_product_row(&state.pool, product_id).await {
+        Ok(Some(_)) => {}
+        Ok(None) => return PosResult::err(PosApiErrorCode::NotFound, "Product not found"),
+        Err(e) => return db_err(e),
+    }
+    if let Err(e) = std::fs::create_dir_all(image_dir) {
+        return PosResult::err(
+            PosApiErrorCode::InvalidAmount,
+            format!("failed to create image dir: {e}"),
+        );
+    }
+    let file_name = format!("{product_id}.webp");
+    let dest = image_dir.join(&file_name);
+    if let Err(e) = std::fs::write(&dest, &bytes) {
+        return PosResult::err(
+            PosApiErrorCode::InvalidAmount,
+            format!("failed to write image: {e}"),
+        );
+    }
+    // Store the absolute path so the frontend can load it via the
+    // assetProtocol scope ($APPDATA/product_images/**) in tauri.conf.json.
+    let stored = dest.to_string_lossy().into_owned();
+    let r = sqlx::query("UPDATE products SET image_path = ?, updated_at = ? WHERE id = ?")
+        .bind(&stored)
+        .bind(now_iso())
+        .bind(product_id)
+        .execute(&state.pool)
+        .await;
+    match r {
+        Ok(_) => PosResult::ok(stored),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn list_product_batches_core(
+    state: &DbState,
+    product_id: &str,
+) -> PosResult<Vec<ProductBatch>> {
+    match fetch_product_row(&state.pool, product_id).await {
+        Ok(Some(_)) => {}
+        Ok(None) => return PosResult::err(PosApiErrorCode::NotFound, "Product not found"),
+        Err(e) => return db_err(e),
+    }
+    #[derive(Debug, FromRow)]
+    struct ProductBatchRow {
+        id: String,
+        product_id: String,
+        batch_code: String,
+        cost_price_paise: i64,
+        qty_received: f64,
+        qty_remaining: f64,
+        expiry_date: Option<String>,
+        created_at: String,
+    }
+    match sqlx::query_as::<_, ProductBatchRow>(
+        "SELECT id, product_id, batch_code, cost_price_paise, qty_received, qty_remaining, expiry_date, created_at FROM product_batches WHERE product_id = ? ORDER BY created_at, batch_code",
+    )
+    .bind(product_id)
+    .fetch_all(&state.pool)
+    .await
+    {
+        Ok(rows) => PosResult::ok(
+            rows.into_iter()
+                .map(|r| ProductBatch {
+                    id: r.id,
+                    product_id: r.product_id,
+                    batch_code: r.batch_code,
+                    cost_price_paise: r.cost_price_paise,
+                    qty_received: r.qty_received,
+                    qty_remaining: r.qty_remaining,
+                    expiry_date: r.expiry_date,
+                    created_at: r.created_at,
+                })
+                .collect(),
+        ),
+        Err(e) => db_err(e),
+    }
+}
+
+async fn resolve_scan_code_core(state: &DbState, code: &str) -> PosResult<ScanResolution> {
+    let code = code.trim();
+    if code.is_empty() {
+        return PosResult::err(PosApiErrorCode::NotFound, "Scan code not found");
+    }
+    // 1. batch_code exact match -> ScanResolution::Batch
+    #[derive(Debug, FromRow)]
+    struct BatchHit {
+        batch_id: String,
+        product_id: String,
+        batch_code: String,
+        product_name: String,
+        sku: String,
+    }
+    match sqlx::query_as::<_, BatchHit>(
+        "SELECT b.id AS batch_id, b.product_id AS product_id, b.batch_code AS batch_code, p.name AS product_name, p.sku AS sku \
+         FROM product_batches b JOIN products p ON p.id = b.product_id WHERE b.batch_code = ?",
+    )
+    .bind(code)
+    .fetch_optional(&state.pool)
+    .await
+    {
+        Ok(Some(h)) => {
+            return PosResult::ok(ScanResolution::Batch {
+                product_id: h.product_id,
+                product_name: h.product_name,
+                sku: h.sku,
+                batch_id: h.batch_id,
+                batch_code: h.batch_code,
+            })
+        }
+        Ok(None) => {}
+        Err(e) => return db_err(e),
+    }
+    // 2. sku exact match -> ScanResolution::Product
+    match sqlx::query_as::<_, ProductRow>("SELECT * FROM products WHERE sku = ? ORDER BY rowid LIMIT 1")
+        .bind(code)
+        .fetch_optional(&state.pool)
+        .await
+    {
+        Ok(Some(row)) => {
+            let p = Product::from(row);
+            return PosResult::ok(ScanResolution::Product {
+                product_id: p.id,
+                product_name: p.name,
+                sku: p.sku,
+                batch_id: None,
+                batch_code: None,
+            });
+        }
+        Ok(None) => {}
+        Err(e) => return db_err(e),
+    }
+    // 3. barcode matches: 0 -> NotFound, 1 -> Product, 2+ -> Variant (each item carries unit)
+    let rows = match sqlx::query_as::<_, ProductRow>("SELECT * FROM products WHERE barcode = ? ORDER BY rowid")
+        .bind(code)
+        .fetch_all(&state.pool)
+        .await
+    {
+        Ok(r) => r,
+        Err(e) => return db_err(e),
+    };
+    if rows.is_empty() {
+        return PosResult::ok(ScanResolution::NotFound { code: code.to_string() });
+    }
+    let products: Vec<Product> = rows.into_iter().map(Product::from).collect();
+    if products.len() == 1 {
+        let p = &products[0];
+        return PosResult::ok(ScanResolution::Product {
+            product_id: p.id.clone(),
+            product_name: p.name.clone(),
+            sku: p.sku.clone(),
+            batch_id: None,
+            batch_code: None,
+        });
+    }
+    PosResult::ok(ScanResolution::Variant {
+        products: products.into_iter().map(|p| ScanVariantItem {
+            product_id: p.id,
+            product_name: p.name,
+            sku: p.sku,
+            stock_qty: p.stock_qty,
+            unit_price_paise: p.unit_price_paise,
+            unit: p.unit.as_str().to_string(),
+        }).collect(),
+    })
+}
+
+// ---------- b-04 printer cores ----------
+
+async fn list_printers_core(state: &DbState) -> PosResult<Vec<PrinterInfo>> {
+    let settings = match store_settings_get_core(state).await {
+        r if r.ok => r.value.unwrap(),
+        r => { let e = r.error.unwrap(); return PosResult::err(e.code, e.message); }
+    };
+    PosResult::ok(printer::list_printers_discovered(settings.paper_width_mm))
+}
+
+fn write_bytes_to_printer(settings: &StoreSettings, bytes: &[u8]) -> PosResult<PrintResult> {
+    if settings.printer_type == "none" || settings.printer_address.trim().is_empty() {
+        return printer::printer_not_configured_result();
+    }
+    let transport = match printer::create_transport(settings) {
+        Ok(t) => t,
+        Err(e) => return PosResult::err(PosApiErrorCode::InvalidAmount, e.0),
+    };
+    match transport.write(bytes).and_then(|()| transport.flush()) {
+        Ok(()) => PosResult::ok(PrintResult { success: true, message: None }),
+        Err(e) => PosResult::err(PosApiErrorCode::InvalidAmount, e.0),
+    }
+}
+
+async fn print_receipt_core(state: &DbState, invoice_id: &str) -> PosResult<PrintResult> {
+    let settings = match store_settings_get_core(state).await {
+        r if r.ok => r.value.unwrap(),
+        r => { let e = r.error.unwrap(); return PosResult::err(e.code, e.message); }
+    };
+    if settings.printer_type == "none" || settings.printer_address.trim().is_empty() {
+        return printer::printer_not_configured_result();
+    }
+    #[derive(Debug, FromRow)]
+    struct InvRow {
+        id: String,
+        invoice_no: String,
+        subtotal_paise: i64,
+        gst_paise: i64,
+        cgst_paise: i64,
+        sgst_paise: i64,
+        total_paise: i64,
+        round_off_paise: i64,
+        discount_paise: i64,
+        payment_mode: String,
+        customer_id: Option<String>,
+        created_at: String,
+    }
+    #[derive(Debug, FromRow)]
+    struct ItemRow {
+        product_id: String,
+        qty: f64,
+        unit_price_paise: i64,
+        batch_id: Option<String>,
+        cost_price_paise: Option<i64>,
+    }
+    let inv_row = match sqlx::query_as::<_, InvRow>("SELECT id, invoice_no, subtotal_paise, gst_paise, cgst_paise, sgst_paise, total_paise, round_off_paise, discount_paise, payment_mode, customer_id, created_at FROM invoices WHERE id = ?")
+        .bind(invoice_id).fetch_optional(&state.pool).await {
+        Ok(Some(r)) => r,
+        Ok(None) => return PosResult::err(PosApiErrorCode::NotFound, "Invoice not found"),
+        Err(e) => return db_err(e),
+    };
+    let item_rows = match sqlx::query_as::<_, ItemRow>("SELECT product_id, qty, unit_price_paise, batch_id, cost_price_paise FROM invoice_items WHERE invoice_id = ? ORDER BY rowid")
+        .bind(invoice_id).fetch_all(&state.pool).await {
+        Ok(r) => r,
+        Err(e) => return db_err(e),
+    };
+    let products = match product_list_core(state).await {
+        r if r.ok => r.value.unwrap(),
+        r => { let e = r.error.unwrap(); return PosResult::err(e.code, e.message); }
+    };
+    let invoice = Invoice {
+        id: inv_row.id,
+        invoice_no: inv_row.invoice_no,
+        items: item_rows.into_iter().map(|r| InvoiceItem { product_id: r.product_id, qty: r.qty, unit_price_paise: r.unit_price_paise, batch_id: r.batch_id, cost_price_paise: r.cost_price_paise }).collect(),
+        subtotal_paise: inv_row.subtotal_paise,
+        gst_paise: inv_row.gst_paise,
+        cgst_paise: inv_row.cgst_paise,
+        sgst_paise: inv_row.sgst_paise,
+        total_paise: inv_row.total_paise,
+        round_off_paise: inv_row.round_off_paise,
+        discount_paise: inv_row.discount_paise,
+        payment_mode: parse_payment_mode(&inv_row.payment_mode).unwrap_or(PaymentMode::Cash),
+        customer_id: inv_row.customer_id,
+        created_at: inv_row.created_at,
+    };
+    let width = escpos::PaperWidth::from_mm(settings.paper_width_mm);
+    let mut builder = escpos::EscPosBuilder::new(width);
+    let bytes = escpos::format_invoice_receipt(&mut builder, &invoice, &settings, &products);
+    write_bytes_to_printer(&settings, &bytes)
+}
+
+async fn print_test_receipt_core(state: &DbState) -> PosResult<PrintResult> {
+    let settings = match store_settings_get_core(state).await {
+        r if r.ok => r.value.unwrap(),
+        r => { let e = r.error.unwrap(); return PosResult::err(e.code, e.message); }
+    };
+    if settings.printer_type == "none" || settings.printer_address.trim().is_empty() {
+        return printer::printer_not_configured_result();
+    }
+    let width = escpos::PaperWidth::from_mm(settings.paper_width_mm);
+    let bytes = escpos::format_test_receipt(width, &settings.shop_name);
+    write_bytes_to_printer(&settings, &bytes)
+}
+
+// ---------- thin #[tauri::command] wrappers ----------
+
+#[tauri::command]
+async fn product_list(app: tauri::AppHandle) -> Result<PosResult<Vec<Product>>, String> {
+    let state = app.state::<DbState>();
+    Ok(product_list_core(&state).await)
+}
+#[tauri::command]
+async fn product_add(app: tauri::AppHandle, p: NewProduct) -> Result<PosResult<Product>, String> {
+    let state = app.state::<DbState>();
+    Ok(product_add_core(&state, p).await)
+}
+#[tauri::command]
+async fn product_update(
+    app: tauri::AppHandle,
+    id: String,
+    patch: ProductPatch,
+) -> Result<PosResult<Product>, String> {
+    let state = app.state::<DbState>();
+    Ok(product_update_core(&state, id, patch).await)
+}
+#[tauri::command]
+async fn product_get(
+    app: tauri::AppHandle,
+    id: String,
+) -> Result<PosResult<Option<Product>>, String> {
+    let state = app.state::<DbState>();
+    Ok(product_get_core(&state, id).await)
+}
+#[tauri::command]
+async fn stock_in(
+    app: tauri::AppHandle,
+    product_id: String,
+    qty: f64,
+) -> Result<PosResult<Product>, String> {
+    let state = app.state::<DbState>();
+    Ok(stock_in_core(&state, product_id, qty).await)
+}
+#[tauri::command]
+async fn customer_list(app: tauri::AppHandle) -> Result<PosResult<Vec<Customer>>, String> {
+    let state = app.state::<DbState>();
+    Ok(customer_list_core(&state).await)
+}
+#[tauri::command]
+async fn payment_record(
+    app: tauri::AppHandle,
+    customer_id: String,
+    amount_paise: i64,
+    note: Option<String>,
+) -> Result<PosResult<KhataEntry>, String> {
+    let state = app.state::<DbState>();
+    Ok(payment_record_core(&state, customer_id, amount_paise, note).await)
+}
+#[tauri::command]
+async fn khata_list(
+    app: tauri::AppHandle,
+    customer_id: String,
+) -> Result<PosResult<Vec<KhataEntry>>, String> {
+    let state = app.state::<DbState>();
+    Ok(khata_list_core(&state, customer_id).await)
+}
+#[tauri::command]
+async fn cart_list(app: tauri::AppHandle) -> Result<PosResult<Vec<CartItem>>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_list_core(&state).await)
+}
+#[tauri::command]
+async fn cart_add(
+    app: tauri::AppHandle,
+    product_id: String,
+    qty: f64,
+    batch_id: Option<String>,
+) -> Result<PosResult<Vec<CartItem>>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_add_core(&state, product_id, qty, batch_id).await)
+}
+#[tauri::command]
+async fn cart_update(
+    app: tauri::AppHandle,
+    product_id: String,
+    qty: f64,
+) -> Result<PosResult<Vec<CartItem>>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_update_core(&state, product_id, qty).await)
+}
+#[tauri::command]
+async fn cart_remove(
+    app: tauri::AppHandle,
+    product_id: String,
+) -> Result<PosResult<Vec<CartItem>>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_remove_core(&state, product_id).await)
+}
+#[tauri::command]
+async fn cart_clear(app: tauri::AppHandle) -> Result<PosResult<()>, String> {
+    let state = app.state::<DbState>();
+    Ok(cart_clear_core(&state).await)
+}
+#[tauri::command]
+async fn held_bill_list(app: tauri::AppHandle) -> Result<PosResult<Vec<HeldBill>>, String> {
+    let state = app.state::<DbState>();
+    Ok(held_bill_list_core(&state).await)
+}
+#[tauri::command]
+async fn held_bill_hold(
+    app: tauri::AppHandle,
+    label: String,
+    customer_id: Option<String>,
+) -> Result<PosResult<HeldBill>, String> {
+    let state = app.state::<DbState>();
+    Ok(held_bill_hold_core(&state, label, customer_id).await)
+}
+#[tauri::command]
+async fn held_bill_recall(
+    app: tauri::AppHandle,
+    id: String,
+) -> Result<PosResult<HeldBill>, String> {
+    let state = app.state::<DbState>();
+    Ok(held_bill_recall_core(&state, id).await)
+}
+#[tauri::command]
+async fn held_bill_delete(app: tauri::AppHandle, id: String) -> Result<PosResult<()>, String> {
+    let state = app.state::<DbState>();
+    Ok(held_bill_delete_core(&state, id).await)
+}
+fn auto_print_payload(settings: &StoreSettings, printed: PosResult<PrintResult>) -> PrintResult {
+    if settings.printer_type == "none" {
+        return PrintResult {
+            success: false,
+            message: Some("Auto-print enabled, but no printer is configured in Store Settings.".into()),
+        };
+    }
+    if printed.ok {
+        printed.value.unwrap_or(PrintResult { success: true, message: None })
+    } else {
+        PrintResult {
+            success: false,
+            message: Some(printed.error.map(|e| e.message).unwrap_or_else(|| "Printer offline".into())),
+        }
+    }
+}
+
+#[tauri::command]
+async fn checkout(
+    app: tauri::AppHandle,
+    input: CheckoutInput,
+) -> Result<PosResult<Invoice>, String> {
+    let state = app.state::<DbState>();
+    let result = checkout_core(&state, input).await;
+    // Auto-print hook (D5): fire-and-forget after commit; checkout never fails.
+    if result.ok {
+        if let Some(inv) = &result.value {
+            if let Some(settings) = store_settings_get_core(&state).await.value {
+                if settings.auto_print {
+                    let app_handle = app.clone();
+                    let invoice_id = inv.id.clone();
+                    let state_for_print = (*state).clone();
+                    let settings_for_event = settings.clone();
+                    tauri::async_runtime::spawn(async move {
+                        let printed = if settings_for_event.printer_type == "none" {
+                            PosResult::err(PosApiErrorCode::PrinterNotConfigured, "Auto-print enabled, but no printer is configured in Store Settings.")
+                        } else {
+                            print_receipt_core(&state_for_print, &invoice_id).await
+                        };
+                        // Payload is exactly PrintResult (not PosResult<PrintResult>).
+                        let payload = auto_print_payload(&settings_for_event, printed);
+                        let _ = app_handle.emit("printer:auto-print-result", payload);
+                    });
+                }
+            }
+        }
+    }
+    Ok(result)
+}
+#[tauri::command]
+async fn insights_list(app: tauri::AppHandle) -> Result<PosResult<Vec<StockInsight>>, String> {
+    let state = app.state::<DbState>();
+    Ok(insights_list_core(&state).await)
+}
+#[tauri::command]
+async fn store_settings_get(
+    app: tauri::AppHandle,
+) -> Result<PosResult<StoreSettings>, String> {
+    let state = app.state::<DbState>();
+    Ok(store_settings_get_core(&state).await)
+}
+#[tauri::command]
+async fn store_settings_update(
+    state: tauri::State<'_, DbState>,
+    input: NewStoreSettings,
+) -> Result<PosResult<StoreSettings>, String> {
+    Ok(store_settings_update_core(&state, input).await)
+}
+#[tauri::command]
+async fn bulk_import_products(
+    app: tauri::AppHandle,
+    items: Vec<ImportProduct>,
+) -> Result<PosResult<ImportResult>, String> {
+    let state = app.state::<DbState>();
+    Ok(bulk_import_products_core(&state, items).await)
+}
+#[tauri::command]
+async fn save_product_image(
+    app: tauri::AppHandle,
+    product_id: String,
+    base64_webp: String,
+) -> Result<PosResult<String>, String> {
+    let state = app.state::<DbState>();
+    let dir = app
+        .path()
+        .app_data_dir()
+        .map_err(|e| e.to_string())?
+        .join("product_images");
+    Ok(save_product_image_core(&state, &dir, &product_id, &base64_webp).await)
+}
+#[tauri::command]
+async fn list_product_batches(
+    app: tauri::AppHandle,
+    product_id: String,
+) -> Result<PosResult<Vec<ProductBatch>>, String> {
+    let state = app.state::<DbState>();
+    Ok(list_product_batches_core(&state, &product_id).await)
+}
+#[tauri::command]
+async fn list_printers(_app: tauri::AppHandle, state: tauri::State<'_, DbState>) -> Result<PosResult<Vec<PrinterInfo>>, String> {
+    Ok(list_printers_core(&state).await)
+}
+#[tauri::command]
+async fn print_receipt(_app: tauri::AppHandle, state: tauri::State<'_, DbState>, invoice_id: String) -> Result<PosResult<PrintResult>, String> {
+    Ok(print_receipt_core(&state, &invoice_id).await)
+}
+#[tauri::command]
+async fn print_test_receipt(_app: tauri::AppHandle, state: tauri::State<'_, DbState>) -> Result<PosResult<PrintResult>, String> {
+    Ok(print_test_receipt_core(&state).await)
+}
+#[tauri::command]
+async fn resolve_scan_code(
+    app: tauri::AppHandle,
+    code: String,
+) -> Result<PosResult<ScanResolution>, String> {
+    let state = app.state::<DbState>();
+    Ok(resolve_scan_code_core(&state, &code).await)
+}
+
+#[cfg_attr(mobile, tauri::mobile_entry_point)]
+pub fn run() {
+    let builder = tauri::Builder::default()
+        .plugin(tauri_plugin_sharekit::init())
+        .plugin(tauri_plugin_opener::init())
+        .plugin(tauri_plugin_fs::init());
+    #[cfg(mobile)]
+    let builder = builder.plugin(tauri_plugin_barcode_scanner::init());
+    builder
+        .setup(|app| {
+            if cfg!(debug_assertions) {
+                app.handle().plugin(
+                    tauri_plugin_log::Builder::default()
+                        .level(log::LevelFilter::Info)
+                        .build(),
+                )?;
+            }
+            let dir = app.path().app_data_dir()?;
+            std::fs::create_dir_all(&dir)?;
+            let db_path = dir.join("hal-khata.db");
+            let state = tauri::async_runtime::block_on(async move { init_db(&db_path).await })
+                .map_err(|e| -> Box<dyn std::error::Error> { e.into() })?;
+            app.manage(state);
+            Ok(())
+        })
+        .invoke_handler(tauri::generate_handler![
+            product_list,
+            product_add,
+            product_update,
+            product_get,
+            stock_in,
+            customer_list,
+            payment_record,
+            khata_list,
+            cart_list,
+            cart_add,
+            cart_update,
+            cart_remove,
+            cart_clear,
+            held_bill_list,
+            held_bill_hold,
+            held_bill_recall,
+            held_bill_delete,
+            checkout,
+            insights_list,
+            store_settings_get,
+            store_settings_update,
+            bulk_import_products,
+            save_product_image,
+            list_product_batches,
+            resolve_scan_code,
+            list_printers,
+            print_receipt,
+            print_test_receipt
+        ])
+        .run(tauri::generate_context!())
+        .expect("error while building tauri application");
+}
+
+#[cfg(test)]
+mod tests {
+    use super::*;
+
+    fn run<F: std::future::Future>(f: F) -> F::Output {
+        tauri::async_runtime::block_on(f)
+    }
+
+    fn temp_db(tag: &str) -> PathBuf {
+        std::env::temp_dir().join(format!("hal-khata-test-{tag}-{}.db", Uuid::new_v4()))
+    }
+
+    async fn cleanup(state: &DbState) {
+        let _ = state.pool.close().await;
+        let _ = std::fs::remove_file(&state.db_path);
+        let _ = std::fs::remove_file(format!("{}-wal", state.db_path.display()));
+        let _ = std::fs::remove_file(format!("{}-shm", state.db_path.display()));
+    }
+
+    fn new_product(sku: &str, price: i64, gst: i64, stock: f64) -> NewProduct {
+        NewProduct {
+            name: format!("Item {sku}"),
+            sku: sku.to_string(),
+            unit: Unit::Pcs,
+            unit_price_paise: price,
+            mrp_paise: price,
+            gst_rate_bps: gst,
+            stock_qty: stock,
+            low_threshold: 1.0,
+            cost_paise: price / 2,
+            barcode: None,
+        }
+    }
+
+    fn unwrap<T: Clone>(r: PosResult<T>) -> T {
+        assert!(r.ok, "expected ok, got {:?}", r.error);
+        r.value.expect("value present")
+    }
+
+    fn errcode<T>(r: &PosResult<T>) -> PosApiErrorCode {
+        assert!(!r.ok, "expected error, got ok");
+        r.error.as_ref().expect("error present").code.clone()
+    }
+
+    async fn add_ok(state: &DbState, sku: &str, price: i64, gst: i64, stock: f64) -> Product {
+        unwrap(product_add_core(state, new_product(sku, price, gst, stock)).await)
+    }
+
+    async fn insert_customer(state: &DbState, id: &str, balance: i64) {
+        sqlx::query("INSERT INTO customers (id, name, phone, credit_balance_paise, updated_at, device_id) VALUES (?, ?, ?, ?, ?, ?)")
+            .bind(id).bind("Test Customer").bind("9000000000").bind(balance).bind(now_iso()).bind(DEVICE_ID)
+            .execute(&state.pool).await.expect("insert customer");
+    }
+
+    #[test]
+    fn migrations_apply_with_pragmas_and_version_cap() {
+        run(async {
+            let state = init_db(&temp_db("mig")).await.expect("init_db");
+            assert_eq!(MAX_MIGRATION_VERSION, 4);
+            let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(fk, 1);
+            let jm: String = sqlx::query_scalar("PRAGMA journal_mode")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert!(jm.eq_ignore_ascii_case("wal"), "journal_mode={jm}");
+            let version: i64 = sqlx::query_scalar("SELECT MAX(version) FROM _sqlx_migrations")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert!(version <= MAX_MIGRATION_VERSION);
+            assert_eq!(version, 4);
+            let tables: Vec<String> = sqlx::query_scalar("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name != '_sqlx_migrations' ORDER BY name")
+                .fetch_all(&state.pool).await.unwrap();
+            assert_eq!(
+                tables,
+                vec![
+                    "cart_items",
+                    "customers",
+                    "held_bills",
+                    "invoice_items",
+                    "invoices",
+                    "khata_ledger",
+                    "product_batches",
+                    "products",
+                    "stock_ledger",
+                    "store_settings"
+                ]
+            );
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn b03_canonical_sku_and_batch_codes() {
+        assert_eq!(generate_sku("Tata Salt 1kg", 1), "TS1K-0001");
+        assert_eq!(generate_sku("Colgate Toothpaste", 2), "CT-0002");
+        assert_eq!(generate_sku("Amul Butter 500g", 3), "AB500G-0003");
+        assert_eq!(generate_sku("Loose Rice", 5), "LR-0005");
+        assert_eq!(generate_sku("Colgate", 4), "COL-0004");
+        assert_eq!(generate_sku("Milk", 6), "MIL-0006");
+        assert_eq!(generate_sku("123", 7), "HK-0007");
+        assert_eq!(generate_sku("Coca-Cola 750ml", 8), "CC750L-0008");
+        assert_eq!(generate_batch_code("TS1K-0001", 1), "TS1K-0001-B01");
+        assert_eq!(generate_batch_code("TS1K-0001", 2), "TS1K-0001-B02");
+    }
+
+    #[test]
+    fn b03_settings_import_image_scan_and_fifo() {
+        run(async {
+            let state = init_db(&temp_db("b03")).await.expect("init_db");
+            // Settings: default row, update, empty shopName rejected.
+            let def = unwrap(store_settings_get_core(&state).await);
+            assert_eq!(def.id, "1");
+            assert_eq!(def.shop_name, "Hal-Khata");
+            assert_eq!(def.upi_id, None);
+            let upd = unwrap(
+                store_settings_update_core(
+                    &state,
+                    NewStoreSettings {
+                        shop_name: Some("My Kirana".into()),
+                        upi_id: Some("shop@okicici".into()),
+                        phone: None,
+                        address: None,
+                        gstin: None,
+                        printer_type: None,
+                        printer_name: None,
+                        printer_address: None,
+                        paper_width_mm: None,
+                        auto_print: None,
+                    },
+                )
+                .await,
+            );
+            assert_eq!(upd.shop_name, "My Kirana");
+            assert_eq!(upd.upi_id.as_deref(), Some("shop@okicici"));
+            assert_eq!(def.printer_type, "none");
+            assert_eq!(def.paper_width_mm, 58);
+            assert_eq!(def.auto_print, false);
+            assert_eq!(
+                errcode(
+                    &store_settings_update_core(
+                        &state,
+                        NewStoreSettings {
+                            shop_name: Some("".into()),
+                            upi_id: None,
+                            phone: None,
+                            address: None,
+                            gstin: None,
+                            printer_type: None,
+                            printer_name: None,
+                            printer_address: None,
+                            paper_width_mm: None,
+                            auto_print: None,
+                        },
+                    )
+                    .await
+                ),
+                PosApiErrorCode::InvalidAmount
+            );
+
+            // Blank SKU generated; B01 auto-created; rename preserves SKU.
+            let mut np = new_product("", 2800, 0, 10.0);
+            np.name = "Tata Salt 1kg".into();
+            np.cost_paise = 2400;
+            np.barcode = Some("890100100001".into());
+            let p = unwrap(product_add_core(&state, np).await);
+            assert_eq!(p.sku, "TS1K-0001");
+            assert_eq!(p.barcode.as_deref(), Some("890100100001"));
+            let batches = unwrap(list_product_batches_core(&state, &p.id).await);
+            assert_eq!(batches.len(), 1);
+            assert_eq!(batches[0].batch_code, "TS1K-0001-B01");
+            assert_eq!(batches[0].qty_remaining, 10.0);
+            let renamed = unwrap(
+                product_update_core(
+                    &state,
+                    p.id.clone(),
+                    ProductPatch {
+                        name: Some("Renamed Salt".into()),
+                        sku: Some("HACK-1".into()),
+                        ..Default::default()
+                    },
+                )
+                .await,
+            );
+            assert_eq!(renamed.sku, "TS1K-0001");
+
+            // Stock-in creates B02; checkout of 12 drains B01 then B02 (FIFO).
+            unwrap(stock_in_core(&state, p.id.clone(), 5.0).await);
+            let scanned = unwrap(resolve_scan_code_core(&state, "890100100001").await);
+            match &scanned {
+                ScanResolution::Product { product_id, batch_id, batch_code, .. } => {
+                    assert_eq!(product_id, &p.id);
+                    assert_eq!(*batch_id, None);
+                    assert_eq!(*batch_code, None);
+                }
+                other => panic!("expected Product resolution, got {other:?}"),
+            }
+            let scanned_batch = unwrap(resolve_scan_code_core(&state, "TS1K-0001-B02").await);
+            match &scanned_batch {
+                ScanResolution::Batch { batch_code, .. } => assert_eq!(batch_code, "TS1K-0001-B02"),
+                other => panic!("expected Batch resolution, got {other:?}"),
+            }
+            // Unknown barcode -> Ok(NotFound{code}), NOT an error (b-04 §6).
+            let missing = unwrap(resolve_scan_code_core(&state, "NOPE-404").await);
+            assert_eq!(missing, ScanResolution::NotFound { code: "NOPE-404".into() });
+            // Empty code -> typed not_found error.
+            assert_eq!(errcode(&resolve_scan_code_core(&state, "  ").await), PosApiErrorCode::NotFound);
+            // Duplicate barcode (2+) -> Variant with unit per item.
+            let mut dup = new_product("DUP-SCAN", 100, 0, 5.0);
+            dup.barcode = Some("DUP-SCANCODE".into());
+            let d1 = unwrap(product_add_core(&state, dup).await);
+            let mut dup2 = new_product("DUP-SCAN2", 200, 0, 7.0);
+            dup2.barcode = Some("DUP-SCANCODE".into());
+            let d2 = unwrap(product_add_core(&state, dup2).await);
+            let variant = unwrap(resolve_scan_code_core(&state, "DUP-SCANCODE").await);
+            match &variant {
+                ScanResolution::Variant { products } => {
+                    assert_eq!(products.len(), 2);
+                    assert_eq!(products[0].product_id, d1.id);
+                    assert_eq!(products[1].product_id, d2.id);
+                    assert!(products.iter().all(|x| x.unit == "pcs"));
+                    assert_eq!(products[0].stock_qty, 5.0);
+                }
+                other => panic!("expected Variant resolution, got {other:?}"),
+            }
+            // Wire shape (camelCase fields + type tag).
+            let wire = serde_json::to_string(&variant).unwrap();
+            assert!(wire.contains(r#""type":"variant""#), "{wire}");
+            assert!(wire.contains(r#""productId""#), "{wire}");
+            unwrap(cart_add_core(&state, p.id.clone(), 12.0, None).await);
+            let inv = unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: None,
+                        round_off_paise: None,
+                        customer_id: None,
+                    },
+                )
+                .await,
+            );
+            assert_eq!(inv.invoice_no, "INV-0001");
+            assert_eq!(inv.items.len(), 2);
+            assert_eq!(inv.items[0].qty, 10.0);
+            assert_eq!(inv.items[1].qty, 2.0);
+            let after = unwrap(list_product_batches_core(&state, &p.id).await);
+            assert_eq!(after[0].qty_remaining, 0.0);
+            assert_eq!(after[1].qty_remaining, 3.0);
+
+            // Bulk import: valid + duplicate-barcode (allowed, b-03.1) + bad-GST rows.
+            let imp = unwrap(
+                bulk_import_products_core(
+                    &state,
+                    vec![
+                        ImportProduct {
+                            name: "Imported Tea 250g".into(),
+                            selling_price_rupees: 28.5,
+                            cost_price_rupees: 24.0,
+                            stock_qty: 40.0,
+                            unit: "pcs".into(),
+                            gst_rate_percent: 5,
+                            barcode: Some("IMP-001".into()),
+                        },
+                        ImportProduct {
+                            name: "Dup Tea".into(),
+                            selling_price_rupees: 10.0,
+                            cost_price_rupees: 8.0,
+                            stock_qty: 1.0,
+                            unit: "pcs".into(),
+                            gst_rate_percent: 5,
+                            barcode: Some("IMP-001".into()),
+                        },
+                        ImportProduct {
+                            name: "Bad GST".into(),
+                            selling_price_rupees: 10.0,
+                            cost_price_rupees: 8.0,
+                            stock_qty: 1.0,
+                            unit: "pcs".into(),
+                            gst_rate_percent: 7,
+                            barcode: None,
+                        },
+                    ],
+                )
+                .await,
+            );
+            assert_eq!(imp.imported, 2);
+            assert_eq!(imp.errors.len(), 1);
+            assert_eq!(imp.errors[0].index, 2);
+
+            // Image: valid base64 writes file + sets image_path; invalid rejected.
+            let dir = std::env::temp_dir().join(format!("hal-khata-img-{}", Uuid::new_v4()));
+            let stored = unwrap(save_product_image_core(&state, &dir, &p.id, "aGVsbG8=").await);
+            assert!(stored.ends_with(&format!("{}.webp", p.id)), "stored path: {stored}");
+            assert!(
+                stored.starts_with(&dir.to_string_lossy().into_owned()),
+                "stored path under image dir: {stored}"
+            );
+            assert!(dir.join(format!("{}.webp", p.id)).exists());
+            assert_eq!(
+                errcode(&save_product_image_core(&state, &dir, &p.id, "not-base64!!").await),
+                PosApiErrorCode::InvalidAmount
+            );
+            assert_eq!(
+                errcode(&save_product_image_core(&state, &dir, "missing", "aGVsbG8=").await),
+                PosApiErrorCode::NotFound
+            );
+            let _ = std::fs::remove_dir_all(&dir);
+
+            // Migration idempotency: re-running on the same pool/file is safe.
+            run_migrations(&state.pool).await.expect("re-run migrations");
+            run_migrations(&state.pool).await.expect("re-run migrations again");
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn b03_migration_rerun_on_same_file_is_idempotent() {
+        run(async {
+            let path = temp_db("b03-idem");
+            let s1 = init_db(&path).await.expect("init 1");
+            let mut np = new_product("IDEM-1", 100, 0, 3.0);
+            np.sku = "IDEM-1".into();
+            unwrap(product_add_core(&s1, np).await);
+            // Close WITHOUT deleting the file: reopen the same DB file.
+            let _ = s1.pool.close().await;
+            let s2 = init_db(&path).await.expect("init 2 on same file");
+            let products = unwrap(product_list_core(&s2).await);
+            assert_eq!(products.len(), 1);
+            let batches = unwrap(list_product_batches_core(&s2, &products[0].id).await);
+            assert_eq!(batches.len(), 1);
+            assert_eq!(batches[0].batch_code, "IDEM-1-B01");
+            cleanup(&s2).await;
+        });
+    }
+
+    #[test]
+    fn b03_overflow_bounds_and_batch_incrementing() {
+        run(async {
+            let state = init_db(&temp_db("b03-bounds")).await.expect("init_db");
+            // Product with no initial batch: stock_in increments -B01, -B02, -B03...
+            let mut np = new_product("BND-1", 100, 0, 0.0);
+            np.sku = "BND-1".into();
+            let p = unwrap(product_add_core(&state, np).await);
+            for _ in 0..3 {
+                unwrap(stock_in_core(&state, p.id.clone(), 1.0).await);
+            }
+            let batches = unwrap(list_product_batches_core(&state, &p.id).await);
+            assert_eq!(
+                batches.iter().map(|b| b.batch_code.as_str()).collect::<Vec<_>>(),
+                vec!["BND-1-B01", "BND-1-B02", "BND-1-B03"]
+            );
+            // Fill to MAX_BATCHES_PER_PRODUCT (100); the 101st stock_in fails typed.
+            for _ in 3..100 {
+                unwrap(stock_in_core(&state, p.id.clone(), 1.0).await);
+            }
+            let batches = unwrap(list_product_batches_core(&state, &p.id).await);
+            assert_eq!(batches.len() as i64, MAX_BATCHES_PER_PRODUCT);
+            // created_at has 1s resolution, so list order is by batch_code text.
+            assert!(batches.iter().any(|b| b.batch_code == "BND-1-B100"));
+            let over = stock_in_core(&state, p.id.clone(), 1.0).await;
+            assert_eq!(errcode(&over), PosApiErrorCode::InvalidAmount);
+            assert!(over.error.unwrap().message.contains("Maximum batches per product"));
+
+            // 1001 import rows -> typed max_products error, nothing imported.
+            let many: Vec<ImportProduct> = (0..1001)
+                .map(|i| ImportProduct {
+                    name: format!("Row {i}"),
+                    selling_price_rupees: 10.0,
+                    cost_price_rupees: 5.0,
+                    stock_qty: 1.0,
+                    unit: "pcs".into(),
+                    gst_rate_percent: 0,
+                    barcode: None,
+                })
+                .collect();
+            let imp = bulk_import_products_core(&state, many).await;
+            assert_eq!(errcode(&imp), PosApiErrorCode::MaxProducts);
+            let products = unwrap(product_list_core(&state).await);
+            assert_eq!(products.len(), 1);
+
+            // Bulk import creates exactly the initial -B01 batch per product.
+            let one = unwrap(
+                bulk_import_products_core(
+                    &state,
+                    vec![ImportProduct {
+                        name: "Bounded Import".into(),
+                        selling_price_rupees: 10.0,
+                        cost_price_rupees: 5.0,
+                        stock_qty: 7.0,
+                        unit: "pcs".into(),
+                        gst_rate_percent: 0,
+                        barcode: None,
+                    }],
+                )
+                .await,
+            );
+            assert_eq!(one.imported, 1);
+            let products = unwrap(product_list_core(&state).await);
+            let imported = products.iter().find(|x| x.name == "Bounded Import").unwrap();
+            let ib = unwrap(list_product_batches_core(&state, &imported.id).await);
+            assert_eq!(ib.len(), 1);
+            assert!(ib[0].batch_code.ends_with("-B01"));
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn all_19_core_handlers_smoke() {
+        run(async {
+            let state = init_db(&temp_db("smoke")).await.expect("init_db");
+            // products: add/list/get/update/stock_in
+            let p = add_ok(&state, "SMOKE-1", 1000, 1200, 10.0).await;
+            let adj: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM stock_ledger WHERE product_id=? AND kind='adjustment' AND delta_qty=10.0")
+                .bind(&p.id).fetch_one(&state.pool).await.unwrap();
+            assert_eq!(adj, 1);
+            assert_eq!(unwrap(product_list_core(&state).await).len(), 1);
+            assert_eq!(
+                unwrap(product_get_core(&state, p.id.clone()).await).map(|x| x.id),
+                Some(p.id.clone())
+            );
+            assert!(unwrap(product_get_core(&state, "missing".into()).await).is_none());
+            let upd = unwrap(
+                product_update_core(
+                    &state,
+                    p.id.clone(),
+                    ProductPatch {
+                        unit_price_paise: Some(900),
+                        ..Default::default()
+                    },
+                )
+                .await,
+            );
+            assert_eq!(upd.unit_price_paise, 900);
+            let stocked = unwrap(stock_in_core(&state, p.id.clone(), 5.0).await);
+            assert_eq!(stocked.stock_qty, 15.0);
+            let purch: i64 = sqlx::query_scalar(
+                "SELECT COUNT(*) FROM stock_ledger WHERE product_id=? AND kind='purchase'",
+            )
+            .bind(&p.id)
+            .fetch_one(&state.pool)
+            .await
+            .unwrap();
+            assert_eq!(purch, 1);
+            // customers + khata
+            insert_customer(&state, "cust-1", 0).await;
+            assert_eq!(unwrap(customer_list_core(&state).await).len(), 1);
+            let pay = unwrap(
+                payment_record_core(&state, "cust-1".into(), 500, Some("seed".into())).await,
+            );
+            assert_eq!(pay.kind, KhataKind::Payment);
+            assert_eq!(
+                unwrap(khata_list_core(&state, "cust-1".into()).await).len(),
+                1
+            );
+            // cart: add/list/update/remove/clear
+            let p2 = add_ok(&state, "SMOKE-2", 2000, 0, 20.0).await;
+            let cart = unwrap(cart_add_core(&state, p.id.clone(), 2.0, None).await);
+            assert_eq!(cart.len(), 1);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            assert_eq!(
+                unwrap(cart_update_core(&state, p.id.clone(), 3.0).await)[0].qty,
+                3.0
+            );
+            unwrap(cart_add_core(&state, p2.id.clone(), 1.0, None).await);
+            let cart = unwrap(cart_remove_core(&state, p2.id.clone()).await);
+            assert_eq!(cart.len(), 1);
+            // held: hold/list/recall/hold/delete
+            let held = unwrap(held_bill_hold_core(&state, "Table 1".into(), None).await);
+            assert_eq!(unwrap(held_bill_list_core(&state).await).len(), 1);
+            assert!(unwrap(cart_list_core(&state).await).is_empty());
+            let recalled = unwrap(held_bill_recall_core(&state, held.id.clone()).await);
+            assert_eq!(recalled.items.len(), 1);
+            assert_eq!(unwrap(cart_list_core(&state).await)[0].qty, 3.0);
+            let held2 = unwrap(held_bill_hold_core(&state, "Table 2".into(), None).await);
+            unwrap(held_bill_delete_core(&state, held2.id.clone()).await);
+            assert!(unwrap(held_bill_list_core(&state).await).is_empty());
+            // checkout + insights + clearCart
+            unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
+            unwrap(cart_clear_core(&state).await);
+            assert!(unwrap(cart_list_core(&state).await).is_empty());
+            unwrap(cart_add_core(&state, p.id.clone(), 2.0, None).await);
+            let inv = unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: None,
+                        round_off_paise: None,
+                        customer_id: None,
+                    },
+                )
+                .await,
+            );
+            assert_eq!(inv.items.len(), 1);
+            assert_eq!(unwrap(insights_list_core(&state).await).len(), 2);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn checkout_rollback_preserves_cart_and_writes_no_invoice() {
+        run(async {
+            let state = init_db(&temp_db("rollback")).await.expect("init_db");
+            let p = add_ok(&state, "ROLL-1", 1000, 0, 10.0).await;
+            unwrap(cart_add_core(&state, p.id.clone(), 2.0, None).await);
+            let bad = checkout_core(
+                &state,
+                CheckoutInput {
+                    payment_mode: "credit_khata".into(),
+                    discount_paise: None,
+                    round_off_paise: None,
+                    customer_id: Some("ghost".into()),
+                },
+            )
+            .await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(invoices, 0);
+            let sales: i64 =
+                sqlx::query_scalar("SELECT COUNT(*) FROM stock_ledger WHERE kind='sale'")
+                    .fetch_one(&state.pool)
+                    .await
+                    .unwrap();
+            assert_eq!(sales, 0);
+            let bad2 = checkout_core(
+                &state,
+                CheckoutInput {
+                    payment_mode: "cash".into(),
+                    discount_paise: Some(-1),
+                    round_off_paise: None,
+                    customer_id: None,
+                },
+            )
+            .await;
+            assert_eq!(errcode(&bad2), PosApiErrorCode::InvalidAmount);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn checkout_unknown_customer_rejected_any_mode() {
+        run(async {
+            let state = init_db(&temp_db("unknown-cust")).await.expect("init_db");
+            let p = add_ok(&state, "UNK-1", 1000, 0, 10.0).await;
+            unwrap(cart_add_core(&state, p.id.clone(), 2.0, None).await);
+            let bad = checkout_core(
+                &state,
+                CheckoutInput {
+                    payment_mode: "cash".into(),
+                    discount_paise: None,
+                    round_off_paise: None,
+                    customer_id: Some("ghost".into()),
+                },
+            )
+            .await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(invoices, 0);
+            let bad2 = checkout_core(
+                &state,
+                CheckoutInput {
+                    payment_mode: "upi".into(),
+                    discount_paise: None,
+                    round_off_paise: None,
+                    customer_id: Some("ghost2".into()),
+                },
+            )
+            .await;
+            assert_eq!(errcode(&bad2), PosApiErrorCode::NotFound);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(invoices, 0);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn boundary_error_codes() {
+        run(async {
+            let state = init_db(&temp_db("bounds")).await.expect("init_db");
+            let pcs = add_ok(&state, "BND-PCS", 1000, 0, 100.0).await;
+            // qty: zero/negative/NaN/infinite/fractional-pcs -> invalid_qty; fractional kg ok
+            for q in [0.0, -1.0, f64::NAN, f64::INFINITY, 1.5] {
+                assert_eq!(
+                    errcode(&stock_in_core(&state, pcs.id.clone(), q).await),
+                    PosApiErrorCode::InvalidQty,
+                    "qty={q}"
+                );
+                assert_eq!(
+                    errcode(&cart_add_core(&state, pcs.id.clone(), q, None).await),
+                    PosApiErrorCode::InvalidQty,
+                    "qty={q}"
+                );
+            }
+            let mut kg = new_product("BND-KG", 1000, 0, 100.0);
+            kg.unit = Unit::Kg;
+            let kg = unwrap(product_add_core(&state, kg).await);
+            unwrap(cart_add_core(&state, kg.id.clone(), 2.5, None).await);
+            unwrap(cart_clear_core(&state).await);
+            // amount / price / gst / update validation
+            assert_eq!(
+                errcode(&payment_record_core(&state, "nobody".into(), 0, None).await),
+                PosApiErrorCode::InvalidAmount
+            );
+            assert_eq!(
+                errcode(&payment_record_core(&state, "nobody".into(), -5, None).await),
+                PosApiErrorCode::InvalidAmount
+            );
+            let mut over = new_product("BND-OVER", 2000, 0, 1.0);
+            over.mrp_paise = 1000;
+            assert_eq!(
+                errcode(&product_add_core(&state, over).await),
+                PosApiErrorCode::InvalidAmount
+            );
+            assert_eq!(
+                errcode(&product_add_core(&state, new_product("BND-GST", 1000, 999, 1.0)).await),
+                PosApiErrorCode::InvalidGstRate
+            );
+            assert_eq!(
+                errcode(
+                    &product_update_core(
+                        &state,
+                        pcs.id.clone(),
+                        ProductPatch {
+                            unit_price_paise: Some(99999),
+                            ..Default::default()
+                        }
+                    )
+                    .await
+                ),
+                PosApiErrorCode::InvalidAmount
+            );
+            assert_eq!(
+                errcode(
+                    &product_update_core(
+                        &state,
+                        pcs.id.clone(),
+                        ProductPatch {
+                            gst_rate_bps: Some(777),
+                            ..Default::default()
+                        }
+                    )
+                    .await
+                ),
+                PosApiErrorCode::InvalidGstRate
+            );
+            assert_eq!(
+                errcode(
+                    &product_update_core(
+                        &state,
+                        pcs.id.clone(),
+                        ProductPatch {
+                            cost_paise: Some(-1),
+                            ..Default::default()
+                        }
+                    )
+                    .await
+                ),
+                PosApiErrorCode::InvalidAmount
+            );
+            // not_found family
+            assert_eq!(
+                errcode(&stock_in_core(&state, "nope".into(), 1.0).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&product_update_core(&state, "nope".into(), ProductPatch::default()).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&payment_record_core(&state, "nope".into(), 100, None).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&khata_list_core(&state, "nope".into()).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&held_bill_recall_core(&state, "nope".into()).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&held_bill_delete_core(&state, "nope".into()).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&cart_remove_core(&state, pcs.id.clone()).await),
+                PosApiErrorCode::NotFound
+            );
+            // empty_cart checkout + hold; invalid payment mode; customer_required
+            assert_eq!(
+                errcode(
+                    &checkout_core(
+                        &state,
+                        CheckoutInput {
+                            payment_mode: "cash".into(),
+                            discount_paise: None,
+                            round_off_paise: None,
+                            customer_id: None
+                        }
+                    )
+                    .await
+                ),
+                PosApiErrorCode::EmptyCart
+            );
+            assert_eq!(
+                errcode(&held_bill_hold_core(&state, "x".into(), None).await),
+                PosApiErrorCode::EmptyCart
+            );
+            unwrap(cart_add_core(&state, pcs.id.clone(), 1.0, None).await);
+            assert_eq!(
+                errcode(
+                    &checkout_core(
+                        &state,
+                        CheckoutInput {
+                            payment_mode: "card".into(),
+                            discount_paise: None,
+                            round_off_paise: None,
+                            customer_id: None
+                        }
+                    )
+                    .await
+                ),
+                PosApiErrorCode::InvalidPaymentMode
+            );
+            assert_eq!(
+                errcode(
+                    &checkout_core(
+                        &state,
+                        CheckoutInput {
+                            payment_mode: "credit_khata".into(),
+                            discount_paise: None,
+                            round_off_paise: None,
+                            customer_id: None
+                        }
+                    )
+                    .await
+                ),
+                PosApiErrorCode::CustomerRequired
+            );
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn capacity_caps() {
+        run(async {
+            // held bills cap = 3
+            let state = init_db(&temp_db("capheld")).await.expect("init_db");
+            let p = add_ok(&state, "CAP-H", 100, 0, 1000.0).await;
+            insert_customer(&state, "cap-cust", 0).await;
+            for i in 0..3 {
+                unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
+                unwrap(held_bill_hold_core(&state, format!("H{i}"), None).await);
+            }
+            unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
+            assert_eq!(
+                errcode(&held_bill_hold_core(&state, "H4".into(), None).await),
+                PosApiErrorCode::MaxHeldBills
+            );
+            assert_eq!(
+                errcode(&held_bill_hold_core(&state, "Hx".into(), Some("ghost".into())).await),
+                PosApiErrorCode::NotFound
+            );
+            cleanup(&state).await;
+
+            // cart cap = 200 (seed 201 products directly, then drive cart_add)
+            let state = init_db(&temp_db("capcart")).await.expect("init_db");
+            {
+                let mut tx = state.pool.begin().await.unwrap();
+                for i in 0..201 {
+                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 10, 0, 50, ?, ?)")
+                        .bind(format!("cap-{i}")).bind(format!("Cap {i}")).bind(format!("CAP-{i}"))
+                        .bind(now_iso()).bind(DEVICE_ID).execute(&mut *tx).await.unwrap();
+                }
+                tx.commit().await.unwrap();
+            }
+            for i in 0..200 {
+                unwrap(cart_add_core(&state, format!("cap-{i}"), 1.0, None).await);
+            }
+            assert_eq!(
+                errcode(&cart_add_core(&state, "cap-200".into(), 1.0, None).await),
+                PosApiErrorCode::MaxCartItems
+            );
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 200);
+            // At cap, incrementing an EXISTING line is allowed (not a new distinct line).
+            let cart = unwrap(cart_add_core(&state, "cap-0".into(), 1.0, None).await);
+            assert_eq!(cart.len(), 200);
+            assert_eq!(
+                cart.iter().find(|i| i.product_id == "cap-0").unwrap().qty,
+                2.0
+            );
+            cleanup(&state).await;
+
+            // products cap = 10000 (seed 9999 directly, addProduct reaches cap)
+            let state = init_db(&temp_db("capprod")).await.expect("init_db");
+            {
+                let mut tx = state.pool.begin().await.unwrap();
+                for i in 0..9999 {
+                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 1, 0, 50, ?, ?)")
+                        .bind(format!("seed-{i}")).bind(format!("Seed {i}")).bind(format!("SEED-{i}"))
+                        .bind(now_iso()).bind(DEVICE_ID).execute(&mut *tx).await.unwrap();
+                }
+                tx.commit().await.unwrap();
+            }
+            unwrap(product_add_core(&state, new_product("CAP-10000", 100, 0, 1.0)).await);
+            assert_eq!(
+                errcode(&product_add_core(&state, new_product("CAP-10001", 100, 0, 1.0)).await),
+                PosApiErrorCode::MaxProducts
+            );
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn gst_parity_credit_only_charge_and_stock_ledger() {
+        run(async {
+            let state = init_db(&temp_db("parity")).await.expect("init_db");
+            insert_customer(&state, "par-cust", 0).await;
+            let a = add_ok(&state, "PAR-A", 10000, 1200, 100.0).await;
+            let b = add_ok(&state, "PAR-B", 5555, 2800, 100.0).await;
+            let mut cnp = new_product("PAR-C", 4200, 500, 100.0);
+            cnp.unit = Unit::Kg;
+            let c = unwrap(product_add_core(&state, cnp).await);
+            unwrap(cart_add_core(&state, a.id.clone(), 2.0, None).await);
+            unwrap(cart_add_core(&state, b.id.clone(), 3.0, None).await);
+            unwrap(cart_add_core(&state, c.id.clone(), 2.5, None).await);
+            // gross: 20000 + 16665 + 10500 = 47165; gst: 2143 + 3645 + 500 = 6288
+            let inv = unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: Some(1165),
+                        round_off_paise: Some(-99),
+                        customer_id: Some("par-cust".into()),
+                    },
+                )
+                .await,
+            );
+            assert_eq!(inv.subtotal_paise, 47165);
+            assert_eq!(inv.gst_paise, 6288);
+            assert_eq!(inv.cgst_paise, 3144);
+            assert_eq!(inv.sgst_paise, 3144);
+            assert_eq!(inv.cgst_paise + inv.sgst_paise, inv.gst_paise);
+            assert_eq!(inv.total_paise, 47165 - 1165 - 99);
+            // Cash never charges khata, even with customer_id present.
+            let khata = unwrap(khata_list_core(&state, "par-cust".into()).await);
+            assert!(khata.is_empty());
+            let cust = unwrap(customer_list_core(&state).await);
+            assert_eq!(cust[0].credit_balance_paise, 0);
+            // Stock decremented; sale ledger refs invoice.
+            let a_now = unwrap(product_get_core(&state, a.id.clone()).await).unwrap();
+            assert_eq!(a_now.stock_qty, 98.0);
+            let sales: i64 = sqlx::query_scalar(
+                "SELECT COUNT(*) FROM stock_ledger WHERE kind='sale' AND ref_id=?",
+            )
+            .bind(&inv.id)
+            .fetch_one(&state.pool)
+            .await
+            .unwrap();
+            assert_eq!(sales, 3);
+            // Credit checkout charges khata exactly total.
+            unwrap(cart_add_core(&state, a.id.clone(), 1.0, None).await);
+            let inv2 = unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "credit_khata".into(),
+                        discount_paise: None,
+                        round_off_paise: Some(0),
+                        customer_id: Some("par-cust".into()),
+                    },
+                )
+                .await,
+            );
+            // Tax-inclusive: total = gross subtotal (10000); GST 1071 is the extracted part.
+            assert_eq!(inv2.gst_paise, 1071);
+            assert_eq!(inv2.total_paise, 10000);
+            let khata = unwrap(khata_list_core(&state, "par-cust".into()).await);
+            assert_eq!(khata.len(), 1);
+            assert_eq!(khata[0].kind, KhataKind::Charge);
+            assert_eq!(khata[0].amount_paise, 10000);
+            let cust = unwrap(customer_list_core(&state).await);
+            assert_eq!(cust[0].credit_balance_paise, 10000);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn insights_days_left_none_some_and_clamped_zero() {
+        run(async {
+            let state = init_db(&temp_db("insights")).await.expect("init_db");
+            let p = add_ok(&state, "INS-1", 1000, 0, 60.0).await;
+            let ins = unwrap(insights_list_core(&state).await);
+            let row = ins.iter().find(|i| i.product_id == p.id).unwrap();
+            assert_eq!(row.days_left, None);
+            assert_eq!(row.revenue_paise, 0);
+            // Sell 30 today: velocity 30/30 = 1/day, stock 30 left => 30 days.
+            unwrap(cart_add_core(&state, p.id.clone(), 30.0, None).await);
+            unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: None,
+                        round_off_paise: None,
+                        customer_id: None,
+                    },
+                )
+                .await,
+            );
+            let ins = unwrap(insights_list_core(&state).await);
+            let row = ins.iter().find(|i| i.product_id == p.id).unwrap();
+            assert_eq!(row.revenue_paise, 30_000);
+            assert_eq!(row.gross_margin_paise, 30_000 - 15_000);
+            assert_eq!(row.days_left, Some(30.0));
+            assert!(row.last_sold_at.is_some());
+            // Oversell past zero: daysLeft clamps to Some(0.0), never negative/None.
+            unwrap(cart_add_core(&state, p.id.clone(), 40.0, None).await);
+            unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: None,
+                        round_off_paise: None,
+                        customer_id: None,
+                    },
+                )
+                .await,
+            );
+            let ins = unwrap(insights_list_core(&state).await);
+            let row = ins.iter().find(|i| i.product_id == p.id).unwrap();
+            assert_eq!(row.days_left, Some(0.0));
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn backup_vacuum_into_and_restore_integrity() {
+        run(async {
+            let state = init_db(&temp_db("backup")).await.expect("init_db");
+            add_ok(&state, "BKP-1", 1000, 0, 5.0).await;
+            let dest = temp_db("backup-dest");
+            backup_database(&state, dest.to_str().unwrap())
+                .await
+                .expect("backup ok");
+            assert!(dest.exists());
+            // Invalid destinations are typed errors, never raw copy/assert.
+            assert!(backup_database(&state, "").await.is_err());
+            assert!(
+                backup_database(&state, state.db_path.to_str().unwrap())
+                    .await
+                    .is_err()
+            );
+            assert!(
+                backup_database(&state, "/nonexistent-dir-xyz/bkp.db")
+                    .await
+                    .is_err()
+            );
+            // Restore integrity against the bundled SQLite version.
+            let restored = init_db(&dest).await.expect("open backup");
+            let integrity: String = sqlx::query_scalar("PRAGMA integrity_check")
+                .fetch_one(&restored.pool)
+                .await
+                .unwrap();
+            assert_eq!(integrity, "ok");
+            let version: String = sqlx::query_scalar("SELECT sqlite_version()")
+                .fetch_one(&restored.pool)
+                .await
+                .unwrap();
+            assert!(!version.is_empty());
+            assert_eq!(unwrap(product_list_core(&restored).await).len(), 1);
+            cleanup(&restored).await;
+            let _ = std::fs::remove_file(&dest);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn in_memory_init_no_wal_panic_and_fk_on_every_connection() {
+        run(async {
+            // :memory: must not panic on the WAL assert (journal stays "memory").
+            let mem = init_db(Path::new(":memory:")).await.expect("init :memory:");
+            let p = unwrap(product_add_core(&mem, new_product("MEM-1", 100, 0, 5.0)).await);
+            assert_eq!(unwrap(product_list_core(&mem).await).len(), 1);
+            {
+                let mut conn = mem.pool.acquire().await.unwrap();
+                let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys")
+                    .fetch_one(&mut *conn)
+                    .await
+                    .unwrap();
+                assert_eq!(fk, 1);
+                // Exact locked invariant: in-memory journal is "memory" only (never WAL).
+                let jm: String = sqlx::query_scalar("PRAGMA journal_mode")
+                    .fetch_one(&mut *conn)
+                    .await
+                    .unwrap();
+                assert_eq!(jm, "memory");
+            }
+            assert_eq!(
+                unwrap(product_get_core(&mem, p.id.clone()).await).map(|x| x.id),
+                Some(p.id.clone())
+            );
+            // File-backed: two simultaneously-acquired pooled connections both have FK ON.
+            let state = init_db(&temp_db("fkpool")).await.expect("init file db");
+            let mut c1 = state.pool.acquire().await.unwrap();
+            let mut c2 = state.pool.acquire().await.unwrap();
+            for c in [&mut *c1, &mut *c2] {
+                let fk: i64 = sqlx::query_scalar("PRAGMA foreign_keys")
+                    .fetch_one(&mut *c)
+                    .await
+                    .unwrap();
+                assert_eq!(fk, 1);
+            }
+            // Release both pooled connections before pool.close() in cleanup,
+            // otherwise close() waits forever for the held guards.
+            drop(c1);
+            drop(c2);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn cart_held_state_transitions_and_not_found_prechecks() {
+        run(async {
+            let state = init_db(&temp_db("transitions")).await.expect("init_db");
+            let a = add_ok(&state, "TR-A", 1000, 0, 100.0).await;
+            let b = add_ok(&state, "TR-B", 2000, 0, 100.0).await;
+            // cart_add on existing line increments (does not replace).
+            unwrap(cart_add_core(&state, a.id.clone(), 1.0, None).await);
+            let cart = unwrap(cart_add_core(&state, a.id.clone(), 2.0, None).await);
+            assert_eq!(cart.len(), 1);
+            assert_eq!(cart[0].qty, 3.0);
+            // holdBill clears the active cart.
+            let held = unwrap(held_bill_hold_core(&state, "T1".into(), None).await);
+            assert!(unwrap(cart_list_core(&state).await).is_empty());
+            assert_eq!(unwrap(held_bill_list_core(&state).await).len(), 1);
+            // recallHeldBill REPLACES the active cart (does not merge) and deletes the held row.
+            unwrap(cart_add_core(&state, b.id.clone(), 7.0, None).await);
+            let recalled = unwrap(held_bill_recall_core(&state, held.id.clone()).await);
+            assert_eq!(recalled.items.len(), 1);
+            let cart = unwrap(cart_list_core(&state).await);
+            assert_eq!(cart.len(), 1);
+            assert_eq!(cart[0].product_id, a.id);
+            assert_eq!(cart[0].qty, 3.0);
+            assert!(unwrap(held_bill_list_core(&state).await).is_empty());
+            assert_eq!(
+                errcode(&held_bill_recall_core(&state, held.id.clone()).await),
+                PosApiErrorCode::NotFound
+            );
+            // not_found pre-checks (typed errors, never raw FK failures) before FK-constrained writes.
+            assert_eq!(
+                errcode(&cart_add_core(&state, "ghost".into(), 1.0, None).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&cart_update_core(&state, "ghost".into(), 1.0).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&stock_in_core(&state, "ghost".into(), 1.0).await),
+                PosApiErrorCode::NotFound
+            );
+            assert_eq!(
+                errcode(&payment_record_core(&state, "ghost".into(), 100, None).await),
+                PosApiErrorCode::NotFound
+            );
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn line_gross_rounds_half_away_from_zero() {
+        run(async {
+            let state = init_db(&temp_db("rounding")).await.expect("init_db");
+            let mut np = new_product("RND-1", 5, 0, 100.0);
+            np.unit = Unit::Kg;
+            let p = unwrap(product_add_core(&state, np).await);
+            unwrap(cart_add_core(&state, p.id.clone(), 0.5, None).await);
+            let inv = unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: None,
+                        round_off_paise: None,
+                        customer_id: None,
+                    },
+                )
+                .await,
+            );
+            // round(5 * 0.5) = round(2.5) = 3 (AwayFromZero / JS Math.round), not banker's 2.
+            assert_eq!(inv.subtotal_paise, 3);
+            assert_eq!(inv.total_paise, 3);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn format_iso_known_epochs() {
+        // civil_from_days must reproduce exact UTC calendar dates.
+        assert_eq!(format_iso(0), "1970-01-01T00:00:00Z");
+        assert_eq!(format_iso(3_661), "1970-01-01T01:01:01Z");
+        assert_eq!(format_iso(-86_400), "1969-12-31T00:00:00Z");
+        // Leap days, including the 2000 leap year and non-leap 1900.
+        assert_eq!(format_iso(951_782_400), "2000-02-29T00:00:00Z");
+        assert_eq!(format_iso(951_868_800), "2000-03-01T00:00:00Z");
+        assert_eq!(format_iso(1_709_164_800), "2024-02-29T00:00:00Z");
+        assert_eq!(format_iso(-2_203_891_200), "1900-03-01T00:00:00Z");
+        assert_eq!(format_iso(1_767_225_600), "2026-01-01T00:00:00Z");
+        // A date deep in a later century catches era/yoe boundary drift
+        // (2100 is a non-leap century year).
+        assert_eq!(format_iso(4_107_542_400), "2100-03-01T00:00:00Z");
+    }
+
+    #[test]
+    fn product_add_rolls_back_product_when_ledger_fails() {
+        run(async {
+            let state = init_db(&temp_db("rb-add")).await.expect("init_db");
+            // Force the paired ledger write to fail after the product INSERT.
+            sqlx::query("DROP TABLE stock_ledger")
+                .execute(&state.pool)
+                .await
+                .unwrap();
+            let bad = product_add_core(&state, new_product("RB-ADD", 1000, 0, 5.0)).await;
+            assert!(!bad.ok, "product_add must surface the ledger failure");
+            let count: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM products")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(count, 0, "product row must roll back with the ledger");
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn stock_in_rolls_back_when_ledger_fails() {
+        run(async {
+            let state = init_db(&temp_db("rb-stock")).await.expect("init_db");
+            let p = add_ok(&state, "RB-STK", 1000, 0, 5.0).await;
+            sqlx::query("DROP TABLE stock_ledger")
+                .execute(&state.pool)
+                .await
+                .unwrap();
+            let bad = stock_in_core(&state, p.id.clone(), 3.0).await;
+            assert!(!bad.ok, "stock_in must surface the ledger failure");
+            let stock: f64 = sqlx::query_scalar("SELECT stock_qty FROM products WHERE id = ?")
+                .bind(&p.id)
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(
+                stock, 5.0,
+                "stock_qty must not change without a ledger entry"
+            );
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn line_gross_rejects_unrepresentable_values() {
+        // 2.5 * 5 paise rounds half away from zero -> 13.
+        assert_eq!(line_gross_paise(5, 2.5).unwrap(), 13);
+        // f64::MAX is finite but not representable as rust_decimal::Decimal.
+        assert_eq!(
+            line_gross_paise(100, f64::MAX).unwrap_err().code,
+            PosApiErrorCode::InvalidQty
+        );
+        // Huge but representable qty can overflow i64 paise -> InvalidAmount.
+        let huge = line_gross_paise(i64::MAX, 4.0).unwrap_err();
+        assert_eq!(huge.code, PosApiErrorCode::InvalidAmount);
+    }
+
+    #[test]
+    fn checkout_rejects_unrepresentable_qty_and_amount_overflow() {
+        run(async {
+            // Unrepresentable cart qty -> typed InvalidQty, cart preserved.
+            let state = init_db(&temp_db("ovf-qty")).await.expect("init_db");
+            let mut np = new_product("OVF-KG", i64::MAX / 2, 0, 1.0);
+            np.unit = Unit::Kg;
+            np.mrp_paise = i64::MAX;
+            let p = unwrap(product_add_core(&state, np).await);
+            unwrap(cart_add_core(&state, p.id.clone(), 1e300, None).await);
+            let bad = checkout_core(
+                &state,
+                CheckoutInput {
+                    payment_mode: "cash".into(),
+                    discount_paise: None,
+                    round_off_paise: None,
+                    customer_id: None,
+                },
+            )
+            .await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::InvalidQty);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(invoices, 0);
+            cleanup(&state).await;
+
+            // Subtotal accumulation overflow -> typed InvalidAmount, tx rolled back.
+            let state = init_db(&temp_db("ovf-sub")).await.expect("init_db");
+            let mut n1 = new_product("OVF-A", i64::MAX, 0, 1.0);
+            n1.mrp_paise = i64::MAX;
+            let a = unwrap(product_add_core(&state, n1).await);
+            let mut n2 = new_product("OVF-B", i64::MAX, 0, 1.0);
+            n2.mrp_paise = i64::MAX;
+            let b = unwrap(product_add_core(&state, n2).await);
+            unwrap(cart_add_core(&state, a.id.clone(), 1.0, None).await);
+            unwrap(cart_add_core(&state, b.id.clone(), 1.0, None).await);
+            let bad = checkout_core(
+                &state,
+                CheckoutInput {
+                    payment_mode: "cash".into(),
+                    discount_paise: None,
+                    round_off_paise: None,
+                    customer_id: None,
+                },
+            )
+            .await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::InvalidAmount);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 2);
+            let invoices: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices")
+                .fetch_one(&state.pool)
+                .await
+                .unwrap();
+            assert_eq!(invoices, 0);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn cart_add_locks_batch_id_option_a() {
+        run(async {
+            let state = init_db(&temp_db("batch-lock")).await.expect("init_db");
+            let prod = add_ok(&state, "LOCK-1", 1000, 0, 10.0).await;
+            let batches = unwrap(list_product_batches_core(&state, &prod.id).await);
+            assert_eq!(batches.len(), 1);
+            let bid = batches[0].id.clone();
+            let cart = unwrap(cart_add_core(&state, prod.id.clone(), 2.0, Some(bid.clone())).await);
+            assert_eq!(cart[0].batch_id.as_deref(), Some(bid.as_str()));
+            // Unknown batch for this product -> typed not_found, cart unchanged.
+            let bad = cart_add_core(&state, prod.id.clone(), 1.0, Some("no-such-batch".into())).await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
+            let cart = unwrap(cart_list_core(&state).await);
+            assert_eq!(cart[0].qty, 2.0);
+            // Hold + recall must preserve batch_id AND cost_price_paise.
+            let batch_cost = batches[0].cost_price_paise;
+            sqlx::query("UPDATE cart_items SET cost_price_paise = ? WHERE product_id = ?")
+                .bind(batch_cost).bind(&prod.id).execute(&state.pool).await.expect("set cost");
+            let held = unwrap(held_bill_hold_core(&state, "Locked".into(), None).await);
+            assert_eq!(held.items[0].batch_id.as_deref(), Some(bid.as_str()));
+            assert_eq!(held.items[0].cost_price_paise, Some(batch_cost));
+            let recalled = unwrap(held_bill_recall_core(&state, held.id.clone()).await);
+            assert_eq!(recalled.items[0].batch_id.as_deref(), Some(bid.as_str()));
+            assert_eq!(recalled.items[0].cost_price_paise, Some(batch_cost));
+            let cart = unwrap(cart_list_core(&state).await);
+            assert_eq!(cart[0].batch_id.as_deref(), Some(bid.as_str()), "batch_id must survive hold+recall");
+            assert_eq!(cart[0].cost_price_paise, Some(batch_cost), "cost_price_paise must survive hold+recall");
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn b04_hardware_airlocks() {
+        run(async {
+            let state = init_db(&temp_db("b04-airlock")).await.expect("init_db");
+            let _ = unwrap(store_settings_get_core(&state).await);
+            // (a) store_settings_update_core rejects invalid hardware values.
+            let bad_type = store_settings_update_core(&state, NewStoreSettings {
+                shop_name: None, upi_id: None, phone: None, address: None, gstin: None,
+                printer_type: Some("wifi".into()), printer_name: None, printer_address: None,
+                paper_width_mm: None, auto_print: None,
+            }).await;
+            assert_eq!(errcode(&bad_type), PosApiErrorCode::InvalidAmount);
+            let bad_width = store_settings_update_core(&state, NewStoreSettings {
+                shop_name: None, upi_id: None, phone: None, address: None, gstin: None,
+                printer_type: None, printer_name: None, printer_address: None,
+                paper_width_mm: Some(99), auto_print: None,
+            }).await;
+            assert_eq!(errcode(&bad_width), PosApiErrorCode::InvalidAmount);
+            // printer_address shell/flag injection + over-length (sanitized seam).
+            for bad_addr in ["-dEvil", "queue; rm -rf /", "a".repeat(300).as_str(), "bad|pipe"] {
+                let bad = store_settings_update_core(&state, NewStoreSettings {
+                    shop_name: None, upi_id: None, phone: None, address: None, gstin: None,
+                    printer_type: Some("usb".into()), printer_name: None,
+                    printer_address: Some(bad_addr.to_string()),
+                    paper_width_mm: None, auto_print: None,
+                }).await;
+                assert_eq!(errcode(&bad), PosApiErrorCode::InvalidAmount, "addr={bad_addr}");
+            }
+            // (b) Migration 0004 triggers abort invalid direct-SQL updates.
+            let r1 = sqlx::query("UPDATE store_settings SET paper_width_mm = 99 WHERE id = '1'")
+                .execute(&state.pool).await;
+            assert!(r1.is_err(), "paper_width trigger must abort");
+            let r2 = sqlx::query("UPDATE store_settings SET printer_type = 'wifi' WHERE id = '1'")
+                .execute(&state.pool).await;
+            assert!(r2.is_err(), "printer_type trigger must abort");
+            // Valid direct update still works.
+            sqlx::query("UPDATE store_settings SET paper_width_mm = 80, printer_type = 'usb' WHERE id = '1'")
+                .execute(&state.pool).await.expect("valid update");
+            let cur = unwrap(store_settings_get_core(&state).await);
+            assert_eq!(cur.paper_width_mm, 80);
+            assert_eq!(cur.printer_type, "usb");
+            // Reset to unconfigured for (c).
+            sqlx::query("UPDATE store_settings SET printer_type = 'none', printer_address = '' WHERE id = '1'")
+                .execute(&state.pool).await.expect("reset unconfigured");
+            // (c) print cores return PrinterNotConfigured when printer_type == "none".
+            assert_eq!(
+                errcode(&print_receipt_core(&state, "missing-invoice").await),
+                PosApiErrorCode::PrinterNotConfigured
+            );
+            assert_eq!(
+                errcode(&print_test_receipt_core(&state).await),
+                PosApiErrorCode::PrinterNotConfigured
+            );
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn scan_resolution_wire_casing_camel_case() {
+        let batch = ScanResolution::Batch {
+            product_id: "p1".into(), product_name: "Tata Salt 1kg".into(), sku: "SKU-002".into(),
+            batch_id: "b1".into(), batch_code: "SKU-002-B01".into(),
+        };
+        let bv = serde_json::to_value(&batch).unwrap();
+        assert_eq!(bv["type"], "batch");
+        assert_eq!(bv["productId"], "p1");
+        assert_eq!(bv["productName"], "Tata Salt 1kg");
+        assert_eq!(bv["batchId"], "b1");
+        assert_eq!(bv["batchCode"], "SKU-002-B01");
+        assert!(bv.get("product_id").is_none(), "snake_case leaked: {bv}");
+        let product = ScanResolution::Product {
+            product_id: "p2".into(), product_name: "Sugar 1kg".into(), sku: "SKU-006".into(),
+            batch_id: None, batch_code: None,
+        };
+        let pv = serde_json::to_value(&product).unwrap();
+        assert_eq!(pv["type"], "product");
+        assert_eq!(pv["productId"], "p2");
+        assert_eq!(pv["productName"], "Sugar 1kg");
+        assert_eq!(pv["batchId"], serde_json::Value::Null);
+        assert_eq!(pv["batchCode"], serde_json::Value::Null);
+        let variant = ScanResolution::Variant { products: vec![ScanVariantItem {
+            product_id: "p3".into(), product_name: "Cola".into(), sku: "SKU-010".into(),
+            stock_qty: 10.0, unit_price_paise: 2800, unit: "pcs".into(),
+        }]};
+        let vv = serde_json::to_value(&variant).unwrap();
+        assert_eq!(vv["type"], "variant");
+        assert_eq!(vv["products"][0]["productId"], "p3");
+        assert_eq!(vv["products"][0]["unitPricePaise"], 2800);
+        assert_eq!(vv["products"][0]["stockQty"], 10.0);
+        assert_eq!(vv["products"][0]["unit"], "pcs");
+        let nf = serde_json::to_value(&ScanResolution::NotFound { code: "X1".into() }).unwrap();
+        assert_eq!(nf, serde_json::json!({"type": "not_found", "code": "X1"}));
+        // Round-trip.
+        let back: ScanResolution = serde_json::from_value(bv.clone()).unwrap();
+        assert_eq!(back, batch);
+    }
+
+    #[test]
+    fn auto_print_payload_unwraps_to_print_result() {
+        let mut settings = StoreSettings {
+            id: "1".into(), shop_name: "S".into(), upi_id: None, phone: None, address: None,
+            gstin: None, updated_at: "t".into(), printer_type: "none".into(),
+            printer_name: String::new(), printer_address: String::new(), paper_width_mm: 58, auto_print: true,
+        };
+        let p = auto_print_payload(&settings, PosResult::err(PosApiErrorCode::PrinterNotConfigured, "x"));
+        assert!(!p.success);
+        assert!(p.message.unwrap().contains("no printer is configured"));
+        settings.printer_type = "usb".into();
+        let okp = auto_print_payload(&settings, PosResult::ok(PrintResult { success: true, message: None }));
+        assert!(okp.success);
+        let badp = auto_print_payload(&settings, PosResult::err(PosApiErrorCode::InvalidAmount, "offline"));
+        assert!(!badp.success);
+        assert_eq!(badp.message.as_deref(), Some("offline"));
+        let wire = serde_json::to_string(&okp).unwrap();
+        assert_eq!(wire, r#"{"success":true,"message":null}"#);
+    }
+
+    #[test]
+    fn ipc_serialization_shapes() {
+        use serde::Serialize;
+        fn keys<T: Serialize>(v: &T) -> Vec<String> {
+            let val = serde_json::to_value(v).unwrap();
+            let mut k: Vec<String> = val.as_object().unwrap().keys().cloned().collect();
+            k.sort();
+            k
+        }
+        fn wire<T: Serialize>(v: &T) -> String {
+            serde_json::to_string(v).unwrap()
+        }
+
+        // ---- every enum variant, both directions ----
+        let codes = [
+            (PosApiErrorCode::InvalidQty, "invalid_qty"),
+            (PosApiErrorCode::InvalidAmount, "invalid_amount"),
+            (PosApiErrorCode::InvalidGstRate, "invalid_gst_rate"),
+            (PosApiErrorCode::InvalidPaymentMode, "invalid_payment_mode"),
+            (PosApiErrorCode::NotFound, "not_found"),
+            (PosApiErrorCode::EmptyCart, "empty_cart"),
+            (PosApiErrorCode::CustomerRequired, "customer_required"),
+            (PosApiErrorCode::MaxCartItems, "max_cart_items"),
+            (PosApiErrorCode::MaxHeldBills, "max_held_bills"),
+            (PosApiErrorCode::MaxProducts, "max_products"),
+            (PosApiErrorCode::NotImplemented, "not_implemented"),
+            (PosApiErrorCode::PrinterNotConfigured, "printer_not_configured"),
+        ];
+        assert_eq!(codes.len(), 12);
+        for (variant, expected) in &codes {
+            assert_eq!(wire(variant), format!("\"{expected}\""), "code {expected}");
+            assert_eq!(
+                &serde_json::from_str::<PosApiErrorCode>(&wire(variant)).unwrap(),
+                variant
+            );
+        }
+        for (variant, expected) in [
+            (Unit::Pcs, "pcs"),
+            (Unit::Kg, "kg"),
+            (Unit::G, "g"),
+            (Unit::Ltr, "ltr"),
+        ] {
+            assert_eq!(wire(&variant), format!("\"{expected}\""));
+            assert_eq!(
+                serde_json::from_str::<Unit>(&wire(&variant)).unwrap(),
+                variant
+            );
+        }
+        for (variant, expected) in [
+            (PaymentMode::Cash, "cash"),
+            (PaymentMode::Upi, "upi"),
+            (PaymentMode::CreditKhata, "credit_khata"),
+        ] {
+            assert_eq!(wire(&variant), format!("\"{expected}\""));
+            assert_eq!(
+                serde_json::from_str::<PaymentMode>(&wire(&variant)).unwrap(),
+                variant
+            );
+        }
+        for (variant, expected) in [
+            (KhataKind::Charge, "charge"),
+            (KhataKind::Payment, "payment"),
+        ] {
+            assert_eq!(wire(&variant), format!("\"{expected}\""));
+            assert_eq!(
+                serde_json::from_str::<KhataKind>(&wire(&variant)).unwrap(),
+                variant
+            );
+        }
+
+        // ---- PosApiError / PosResult shapes ----
+        let e = PosApiError {
+            code: PosApiErrorCode::InvalidQty,
+            message: "bad".into(),
+        };
+        assert_eq!(keys(&e), vec!["code", "message"]);
+        assert!(wire(&e).contains(r#""code":"invalid_qty""#));
+        let ok_res = PosResult::ok(42i64);
+        assert_eq!(keys(&ok_res), vec!["ok", "value"]);
+        assert_eq!(wire(&ok_res), r#"{"ok":true,"value":42}"#);
+        let err_res = PosResult::<()>::err(PosApiErrorCode::MaxProducts, "full");
+        assert_eq!(keys(&err_res), vec!["error", "ok"]);
+        assert!(wire(&err_res).contains(r#""code":"max_products""#));
+
+        // ---- Product / NewProduct / ProductPatch ----
+        let product = Product {
+            id: "x".into(),
+            name: "N".into(),
+            sku: "S".into(),
+            unit: Unit::Kg,
+            unit_price_paise: 100,
+            mrp_paise: 120,
+            gst_rate_bps: 1200,
+            stock_qty: 1.5,
+            low_threshold: 0.5,
+            cost_paise: 50,
+            image_path: None,
+            barcode: None,
+            updated_at: "2026-01-01T00:00:00Z".into(),
+            device_id: "local-device".into(),
+        };
+        assert_eq!(
+            keys(&product),
+            vec![
+                "barcode",
+                "cost_paise",
+                "device_id",
+                "gst_rate_bps",
+                "id",
+                "image_path",
+                "low_threshold",
+                "mrp_paise",
+                "name",
+                "sku",
+                "stock_qty",
+                "unit",
+                "unit_price_paise",
+                "updated_at"
+            ]
+        );
+        let pv = serde_json::to_value(&product).unwrap();
+        assert_eq!(pv["unit"], "kg");
+        assert_eq!(pv["stock_qty"], 1.5);
+        let np: NewProduct = serde_json::from_str(r#"{"name":"N","sku":"S","unit":"ltr","unit_price_paise":100,"mrp_paise":120,"gst_rate_bps":500,"stock_qty":2.5,"low_threshold":0.5,"cost_paise":50}"#).unwrap();
+        assert_eq!(np.unit, Unit::Ltr);
+        assert_eq!(
+            keys(&np),
+            vec![
+                "barcode",
+                "cost_paise",
+                "gst_rate_bps",
+                "low_threshold",
+                "mrp_paise",
+                "name",
+                "sku",
+                "stock_qty",
+                "unit",
+                "unit_price_paise"
+            ]
+        );
+        let patch_all_none = ProductPatch::default();
+        assert_eq!(keys(&patch_all_none).len(), 11);
+        assert!(wire(&patch_all_none).contains(r#""unit_price_paise":null"#));
+        let patch: ProductPatch =
+            serde_json::from_str(r#"{"unit_price_paise":900,"name":"X"}"#).unwrap();
+        assert_eq!(patch.unit_price_paise, Some(900));
+        assert_eq!(patch.mrp_paise, None);
+        assert_eq!(patch.unit, None);
+
+        // ---- CartItem / HeldBill ----
+        let item = CartItem {
+            product_id: "p1".into(),
+            qty: 2.5,
+            unit_price_paise: 4200,
+            batch_id: None,
+            cost_price_paise: None,
+        };
+        assert_eq!(keys(&item), vec!["batch_id", "cost_price_paise", "product_id", "qty", "unit_price_paise"]);
+        let held_none = HeldBill {
+            id: "h1".into(),
+            label: "T1".into(),
+            items: vec![item.clone()],
+            created_at: "2026-01-01T00:00:00Z".into(),
+            customer_id: None,
+        };
+        assert_eq!(keys(&held_none), vec!["createdAt", "id", "items", "label"]);
+        let held_some = HeldBill {
+            customer_id: Some("c1".into()),
+            ..held_none.clone()
+        };
+        assert_eq!(
+            keys(&held_some),
+            vec!["createdAt", "customerId", "id", "items", "label"]
+        );
+        assert_eq!(
+            serde_json::to_value(&held_some).unwrap()["items"][0]["product_id"],
+            "p1"
+        );
+
+        // ---- Customer / KhataEntry ----
+        let cust = Customer {
+            id: "c1".into(),
+            name: "Asha".into(),
+            phone: "98".into(),
+            credit_balance_paise: -500,
+        };
+        assert_eq!(
+            keys(&cust),
+            vec!["creditBalancePaise", "id", "name", "phone"]
+        );
+        let khata = KhataEntry {
+            id: "k1".into(),
+            customer_id: "c1".into(),
+            amount_paise: 700,
+            kind: KhataKind::Charge,
+            note: "n".into(),
+            created_at: "2026-01-01T00:00:00Z".into(),
+        };
+        assert_eq!(
+            keys(&khata),
+            vec![
+                "amountPaise",
+                "createdAt",
+                "customerId",
+                "id",
+                "kind",
+                "note"
+            ]
+        );
+        assert_eq!(serde_json::to_value(&khata).unwrap()["kind"], "charge");
+
+        // ---- Invoice (with/without customerId) ----
+        let inv_none = Invoice {
+            id: "i1".into(),
+            invoice_no: "INV-0001".into(),
+            items: vec![InvoiceItem {
+                product_id: item.product_id.clone(),
+                qty: item.qty,
+                unit_price_paise: item.unit_price_paise,
+                batch_id: None,
+                cost_price_paise: None,
+            }],
+            subtotal_paise: 10500,
+            gst_paise: 500,
+            cgst_paise: 250,
+            sgst_paise: 250,
+            total_paise: 10500,
+            round_off_paise: 0,
+            discount_paise: 0,
+            payment_mode: PaymentMode::Cash,
+            customer_id: None,
+            created_at: "2026-01-01T00:00:00Z".into(),
+        };
+        assert_eq!(
+            keys(&inv_none),
+            vec![
+                "cgst_paise",
+                "created_at",
+                "discount_paise",
+                "gst_paise",
+                "id",
+                "invoice_no",
+                "items",
+                "payment_mode",
+                "round_off_paise",
+                "sgst_paise",
+                "subtotal_paise",
+                "total_paise"
+            ]
+        );
+        assert_eq!(
+            serde_json::to_value(&inv_none).unwrap()["payment_mode"],
+            "cash"
+        );
+        let inv_some = Invoice {
+            payment_mode: PaymentMode::CreditKhata,
+            customer_id: Some("c1".into()),
+            ..inv_none.clone()
+        };
+        assert!(keys(&inv_some).contains(&"customer_id".to_string()));
+        assert_eq!(
+            serde_json::to_value(&inv_some).unwrap()["payment_mode"],
+            "credit_khata"
+        );
+
+        // ---- CheckoutInput wire (string payment_mode, Option defaults) ----
+        let full: CheckoutInput = serde_json::from_str(r#"{"paymentMode":"credit_khata","discountPaise":5,"roundOffPaise":-3,"customerId":"c1"}"#).unwrap();
+        assert_eq!(full.payment_mode, "credit_khata");
+        assert_eq!(full.discount_paise, Some(5));
+        assert_eq!(full.round_off_paise, Some(-3));
+        assert_eq!(full.customer_id.as_deref(), Some("c1"));
+        assert_eq!(
+            keys(&full),
+            vec![
+                "customerId",
+                "discountPaise",
+                "paymentMode",
+                "roundOffPaise"
+            ]
+        );
+        let minimal: CheckoutInput = serde_json::from_str(r#"{"paymentMode":"cash"}"#).unwrap();
+        assert_eq!(minimal.discount_paise, None);
+        assert_eq!(minimal.round_off_paise, None);
+        assert_eq!(minimal.customer_id, None);
+
+        // ---- StockInsight (daysLeft null present, lastSoldAt skipped when None) ----
+        let ins_none = StockInsight {
+            product_id: "x".into(),
+            revenue_paise: 0,
+            gross_margin_paise: 0,
+            days_left: None,
+            last_sold_at: None,
+        };
+        assert_eq!(
+            keys(&ins_none),
+            vec!["daysLeft", "grossMarginPaise", "productId", "revenuePaise"]
+        );
+        assert_eq!(
+            serde_json::to_value(&ins_none).unwrap()["daysLeft"],
+            serde_json::Value::Null
+        );
+        let ins_some = StockInsight {
+            days_left: Some(2.5),
+            last_sold_at: Some("2026-01-01T00:00:00Z".into()),
+            ..ins_none.clone()
+        };
+        assert_eq!(
+            keys(&ins_some),
+            vec![
+                "daysLeft",
+                "grossMarginPaise",
+                "lastSoldAt",
+                "productId",
+                "revenuePaise"
+            ]
+        );
+        assert_eq!(serde_json::to_value(&ins_some).unwrap()["daysLeft"], 2.5);
+    }
+
+    #[test]
+    fn product_update_records_stock_ledger_delta_atomically() {
+        run(async {
+            let state = init_db(&temp_db("upd-ledger")).await.expect("init_db");
+            let mut np = new_product("UPD-LED", 1000, 0, 10.0);
+            np.unit = Unit::Kg;
+            let p = unwrap(product_add_core(&state, np).await);
+
+            // Non-stock update and zero-delta stock update must not insert extra ledger entries.
+            unwrap(
+                product_update_core(
+                    &state,
+                    p.id.clone(),
+                    ProductPatch {
+                        unit_price_paise: Some(900),
+                        ..Default::default()
+                    },
+                )
+                .await,
+            );
+            unwrap(
+                product_update_core(
+                    &state,
+                    p.id.clone(),
+                    ProductPatch {
+                        stock_qty: Some(10.0),
+                        ..Default::default()
+                    },
+                )
+                .await,
+            );
+            let count: i64 = sqlx::query_scalar(
+                "SELECT COUNT(*) FROM stock_ledger WHERE product_id = ?",
+            )
+            .bind(&p.id)
+            .fetch_one(&state.pool)
+            .await
+            .unwrap();
+            assert_eq!(count, 1);
+
+            // Increasing stock records positive adjustment delta.
+            let inc = unwrap(
+                product_update_core(
+                    &state,
+                    p.id.clone(),
+                    ProductPatch {
+                        stock_qty: Some(17.5),
+                        ..Default::default()
+                    },
+                )
+                .await,
+            );
+            assert_eq!(inc.stock_qty, 17.5);
+            let pos_delta: f64 = sqlx::query_scalar(
+                "SELECT delta_qty FROM stock_ledger WHERE product_id = ? AND kind = 'adjustment' ORDER BY rowid DESC LIMIT 1",
+            )
+            .bind(&p.id)
+            .fetch_one(&state.pool)
+            .await
+            .unwrap();
+            assert_eq!(pos_delta, 7.5);
+
+            // Decreasing stock records negative adjustment delta.
+            let dec = unwrap(
+                product_update_core(
+                    &state,
+                    p.id.clone(),
+                    ProductPatch {
+                        stock_qty: Some(12.0),
+                        ..Default::default()
+                    },
+                )
+                .await,
+            );
+            assert_eq!(dec.stock_qty, 12.0);
+            let neg_delta: f64 = sqlx::query_scalar(
+                "SELECT delta_qty FROM stock_ledger WHERE product_id = ? AND kind = 'adjustment' ORDER BY rowid DESC LIMIT 1",
+            )
+            .bind(&p.id)
+            .fetch_one(&state.pool)
+            .await
+            .unwrap();
+            assert_eq!(neg_delta, -5.5);
+
+            // Ledger failure rolls back the product update atomically.
+            sqlx::query("DROP TABLE stock_ledger")
+                .execute(&state.pool)
+                .await
+                .unwrap();
+            let bad = product_update_core(
+                &state,
+                p.id.clone(),
+                ProductPatch {
+                    name: Some("Should Roll Back".into()),
+                    stock_qty: Some(99.0),
+                    ..Default::default()
+                },
+            )
+            .await;
+            assert!(!bad.ok, "product_update must fail when ledger write fails");
+            let current = unwrap(product_get_core(&state, p.id.clone()).await).unwrap();
+            assert_eq!(current.stock_qty, 12.0);
+            assert_eq!(current.name, "Item UPD-LED");
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn insights_exact_arithmetic_beyond_f64_integer_range() {
+        run(async {
+            let state = init_db(&temp_db("ins-exact")).await.expect("init_db");
+
+            // 3_002_399_751_580_331 * 3 = 9_007_199_254_740_993 = 2^53 + 1 (not exact in f64).
+            // 3_002_399_751_580_329 * 3 = 9_007_199_254_740_987 (not exact in f64).
+            let mut p1_np = new_product("EXACT-1", 3_002_399_751_580_331, 0, 100.0);
+            p1_np.cost_paise = 3_002_399_751_580_329;
+            let p1 = unwrap(product_add_core(&state, p1_np).await);
+            unwrap(cart_add_core(&state, p1.id.clone(), 3.0, None).await);
+            let inv1 = unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: None,
+                        round_off_paise: None,
+                        customer_id: None,
+                    },
+                )
+                .await,
+            );
+            assert_eq!(inv1.subtotal_paise, 9_007_199_254_740_993);
+
+            // Fractional qty with price > 2^53: 10_000_000_000_000_003 * 1.5 = 15_000_000_000_000_004.5 -> 15_000_000_000_000_005.
+            let mut p2_np = new_product("EXACT-2", 10_000_000_000_000_003, 0, 100.0);
+            p2_np.unit = Unit::Kg;
+            p2_np.cost_paise = 10_000_000_000_000_001; // * 1.5 = 15_000_000_000_000_001.5 -> 15_000_000_000_000_002
+            let p2 = unwrap(product_add_core(&state, p2_np).await);
+            unwrap(cart_add_core(&state, p2.id.clone(), 1.5, None).await);
+            unwrap(
+                checkout_core(
+                    &state,
+                    CheckoutInput {
+                        payment_mode: "cash".into(),
+                        discount_paise: None,
+                        round_off_paise: None,
+                        customer_id: None,
+                    },
+                )
+                .await,
+            );
+
+            let ins = unwrap(insights_list_core(&state).await);
+            let r1 = ins.iter().find(|i| i.product_id == p1.id).unwrap();
+            assert_eq!(r1.revenue_paise, 9_007_199_254_740_993);
+            assert_eq!(r1.gross_margin_paise, 6);
+
+            let r2 = ins.iter().find(|i| i.product_id == p2.id).unwrap();
+            assert_eq!(r2.revenue_paise, 15_000_000_000_000_005);
+            assert_eq!(r2.gross_margin_paise, 3);
+
+            // Checked addition overflow across multiple sales returns InvalidAmount.
+            let mut p3_np = new_product("EXACT-OVF", i64::MAX, 0, 10.0);
+            p3_np.cost_paise = 1;
+            let p3 = unwrap(product_add_core(&state, p3_np).await);
+            for _ in 0..2 {
+                unwrap(cart_add_core(&state, p3.id.clone(), 1.0, None).await);
+                unwrap(
+                    checkout_core(
+                        &state,
+                        CheckoutInput {
+                            payment_mode: "cash".into(),
+                            discount_paise: None,
+                            round_off_paise: None,
+                            customer_id: None,
+                        },
+                    )
+                    .await,
+                );
+            }
+            assert_eq!(
+                errcode(&insights_list_core(&state).await),
+                PosApiErrorCode::InvalidAmount
+            );
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn stock_in_and_cart_add_reject_quantity_sum_overflow() {
+        run(async {
+            let state = init_db(&temp_db("qty-ovf")).await.expect("init_db");
+            let mut np = new_product("OVF-SUM", 100, 0, 1e308);
+            np.unit = Unit::Kg;
+            let p = unwrap(product_add_core(&state, np).await);
+
+            // stock_in overflow: 1e308 + 1e308 = inf -> InvalidQty, no ledger row, stock unchanged.
+            assert_eq!(
+                errcode(&stock_in_core(&state, p.id.clone(), 1e308).await),
+                PosApiErrorCode::InvalidQty
+            );
+            let current = unwrap(product_get_core(&state, p.id.clone()).await).unwrap();
+            assert_eq!(current.stock_qty, 1e308);
+            let purchases: i64 = sqlx::query_scalar(
+                "SELECT COUNT(*) FROM stock_ledger WHERE product_id = ? AND kind = 'purchase'",
+            )
+            .bind(&p.id)
+            .fetch_one(&state.pool)
+            .await
+            .unwrap();
+            assert_eq!(purchases, 0);
+
+            // cart_add overflow: 1e308 + 1e308 = inf -> InvalidQty, cart qty unchanged.
+            let cart = unwrap(cart_add_core(&state, p.id.clone(), 1e308, None).await);
+            assert_eq!(cart[0].qty, 1e308);
+            assert_eq!(
+                errcode(&cart_add_core(&state, p.id.clone(), 1e308, None).await),
+                PosApiErrorCode::InvalidQty
+            );
+            let cart_after = unwrap(cart_list_core(&state).await);
+            assert_eq!(cart_after.len(), 1);
+            assert_eq!(cart_after[0].qty, 1e308);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn held_bill_hold_rejects_serialization_failure_and_non_finite_qty() {
+        struct FailingSerialize;
+        impl serde::Serialize for FailingSerialize {
+            fn serialize<S: serde::Serializer>(&self, _s: S) -> Result<S::Ok, S::Error> {
+                Err(serde::ser::Error::custom("forced serialization failure"))
+            }
+        }
+        let ser_err = serialize_held_items(&FailingSerialize).unwrap_err();
+        assert_eq!(ser_err.code, PosApiErrorCode::InvalidAmount);
+
+        run(async {
+            let state = init_db(&temp_db("hold-ser")).await.expect("init_db");
+            let mut np = new_product("HOLD-INF", 100, 0, 10.0);
+            np.unit = Unit::Kg;
+            let p = unwrap(product_add_core(&state, np).await);
+            unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
+            // Simulate a corrupt non-finite qty already in cart_items (SQLite 1e999 -> +Inf).
+            sqlx::query("UPDATE cart_items SET qty = 1e999 WHERE product_id = ?")
+                .bind(&p.id)
+                .execute(&state.pool)
+                .await
+                .unwrap();
+
+            assert_eq!(
+                errcode(&held_bill_hold_core(&state, "Bad".into(), None).await),
+                PosApiErrorCode::InvalidQty
+            );
+            assert!(unwrap(held_bill_list_core(&state).await).is_empty());
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn capacity_checks_are_atomic() {
+        run(async {
+            use std::sync::Arc;
+            // Concurrent cart_add for 210 distinct products: BEGIN IMMEDIATE
+            // serializes check+insert, so exactly 200 succeed, 10 get max_cart_items.
+            let state = Arc::new(init_db(&temp_db("capatomic")).await.expect("init_db"));
+            {
+                let mut tx = state.pool.begin().await.unwrap();
+                for i in 0..210 {
+                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 10, 0, 50, ?, ?)")
+                        .bind(format!("cc-{i}")).bind(format!("CC {i}")).bind(format!("CC-{i}"))
+                        .bind(now_iso()).bind(DEVICE_ID).execute(&mut *tx).await.unwrap();
+                }
+                tx.commit().await.unwrap();
+            }
+            let mut handles = Vec::new();
+            for i in 0..210 {
+                let s = state.clone();
+                handles.push(tauri::async_runtime::spawn(async move {
+                    cart_add_core(&s, format!("cc-{i}"), 1.0, None).await
+                }));
+            }
+            let (mut ok_count, mut capped) = (0, 0);
+            for h in handles {
+                let r = h.await.expect("spawn join");
+                if r.ok { ok_count += 1; } else {
+                    assert_eq!(errcode(&r), PosApiErrorCode::MaxCartItems);
+                    capped += 1;
+                }
+            }
+            assert_eq!(ok_count, 200);
+            assert_eq!(capped, 10);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 200);
+            cleanup(&state).await;
+
+            // Concurrent held_bill_hold: pre-fill 2, then 4 racers (each adds its own
+            // product first) — exactly one wins the last slot; held never exceeds 3.
+            let state = Arc::new(init_db(&temp_db("capheldatomic")).await.expect("init_db"));
+            let p = add_ok(&state, "CHA-0", 100, 0, 100.0).await;
+            for i in 0..2 {
+                unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
+                unwrap(held_bill_hold_core(&state, format!("pre-{i}"), None).await);
+            }
+            {
+                let mut tx = state.pool.begin().await.unwrap();
+                for i in 0..4 {
+                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 10, 0, 50, ?, ?)")
+                        .bind(format!("ch-{i}")).bind(format!("CH {i}")).bind(format!("CH-{i}"))
+                        .bind(now_iso()).bind(DEVICE_ID).execute(&mut *tx).await.unwrap();
+                }
+                tx.commit().await.unwrap();
+            }
+            let mut handles = Vec::new();
+            for i in 0..4 {
+                let s = state.clone();
+                handles.push(tauri::async_runtime::spawn(async move {
+                    let _ = cart_add_core(&s, format!("ch-{i}"), 1.0, None).await;
+                    held_bill_hold_core(&s, format!("race-{i}"), None).await
+                }));
+            }
+            let mut wins = 0;
+            for h in handles {
+                let r = h.await.expect("spawn join");
+                if r.ok { wins += 1; } else {
+                    let code = errcode(&r);
+                    assert!(code == PosApiErrorCode::MaxHeldBills || code == PosApiErrorCode::EmptyCart, "unexpected {code:?}");
+                }
+            }
+            assert_eq!(wins, 1);
+            assert_eq!(unwrap(held_bill_list_core(&state).await).len(), 3);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn checkout_precommit_error_paths() {
+        run(async {
+            // Product deleted after cart_add (via FK-off side pool): LEFT JOIN seam
+            // yields typed not_found, cart preserved, no invoice written.
+            let state = init_db(&temp_db("precommit-prod")).await.expect("init_db");
+            let p = add_ok(&state, "PRE-1", 1000, 0, 0.0).await;
+            unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
+            {
+                let opts = SqliteConnectOptions::from_str(&format!("sqlite://{}", state.db_path.display()))
+                    .unwrap().foreign_keys(false);
+                let pool2 = SqlitePool::connect_with(opts).await.unwrap();
+                sqlx::query("DELETE FROM products WHERE id = ?").bind(&p.id).execute(&pool2).await.unwrap();
+                pool2.close().await;
+            }
+            let bad = checkout_core(&state, CheckoutInput {
+                payment_mode: "cash".into(), discount_paise: None, round_off_paise: None, customer_id: None,
+            }).await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            let n: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices").fetch_one(&state.pool).await.unwrap();
+            assert_eq!(n, 0);
+            cleanup(&state).await;
+
+            // Customer deleted after cart_add: in-tx pre-check -> not_found, cart preserved.
+            let state = init_db(&temp_db("precommit-cust")).await.expect("init_db");
+            insert_customer(&state, "pre-cust", 0).await;
+            let p = add_ok(&state, "PRE-2", 1000, 0, 10.0).await;
+            unwrap(cart_add_core(&state, p.id.clone(), 1.0, None).await);
+            sqlx::query("DELETE FROM customers WHERE id = ?").bind("pre-cust").execute(&state.pool).await.unwrap();
+            let bad = checkout_core(&state, CheckoutInput {
+                payment_mode: "credit_khata".into(), discount_paise: None, round_off_paise: None,
+                customer_id: Some("pre-cust".into()),
+            }).await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::NotFound);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            let n: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM invoices").fetch_one(&state.pool).await.unwrap();
+            assert_eq!(n, 0);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn b031_roundoff_bound_formula_negative_airlock_and_barcode_normalization() {
+        run(async {
+            let state = init_db(&temp_db("b031")).await.expect("init_db");
+            // Barcode "" -> NULL on add; duplicate/empty barcodes allowed.
+            let mut np = new_product("B031-A", 10000, 1800, 10.0);
+            np.barcode = Some("".into());
+            let a = unwrap(product_add_core(&state, np).await);
+            assert_eq!(a.barcode, None);
+            let mut np2 = new_product("B031-B", 5000, 0, 10.0);
+            np2.barcode = Some("DUP-1".into());
+            let b = unwrap(product_add_core(&state, np2.clone()).await);
+            let mut np3 = new_product("B031-C", 5000, 0, 10.0);
+            np3.barcode = Some("DUP-1".into());
+            let c = unwrap(product_add_core(&state, np3).await);
+            assert_eq!(b.barcode.as_deref(), Some("DUP-1"));
+            assert_eq!(c.barcode.as_deref(), Some("DUP-1"));
+            // Update with "" clears barcode to NULL.
+            let cleared = unwrap(product_update_core(&state, b.id.clone(), ProductPatch {
+                barcode: Some("".into()), ..Default::default()
+            }).await);
+            assert_eq!(cleared.barcode, None);
+            // stock_in_core accepts no barcode and persists normalize_barcode:
+            // a legacy '' written directly must not survive a restock.
+            sqlx::query("UPDATE products SET barcode = '' WHERE id = ?")
+                .bind(&a.id).execute(&state.pool).await.unwrap();
+            let restocked = unwrap(stock_in_core(&state, a.id.clone(), 1.0).await);
+            assert_eq!(restocked.barcode, None);
+
+            // Formula: total = subtotal - discount + roundOff (subtotal tax-inclusive).
+            unwrap(cart_add_core(&state, a.id.clone(), 1.0, None).await);
+            let inv = unwrap(checkout_core(&state, CheckoutInput {
+                payment_mode: "cash".into(), discount_paise: Some(100), round_off_paise: Some(50), customer_id: None,
+            }).await);
+            assert_eq!(inv.subtotal_paise, 10000);
+            assert_eq!(inv.total_paise, 10000 - 100 + 50);
+            assert_eq!(inv.gst_paise, 1525);
+            assert_eq!(inv.cgst_paise + inv.sgst_paise, inv.gst_paise);
+
+            // Round-off bound: ±99 ok, ±100 ₹1.00 rejected.
+            for ro in [100i64, -100, 124000] {
+                unwrap(cart_add_core(&state, a.id.clone(), 1.0, None).await);
+                let bad = checkout_core(&state, CheckoutInput {
+                    payment_mode: "cash".into(), discount_paise: None, round_off_paise: Some(ro), customer_id: None,
+                }).await;
+                assert_eq!(errcode(&bad), PosApiErrorCode::InvalidAmount, "roundOff {ro}");
+                unwrap(cart_clear_core(&state).await);
+            }
+            for ro in [99i64, -99] {
+                unwrap(cart_add_core(&state, a.id.clone(), 1.0, None).await);
+                let ok_inv = unwrap(checkout_core(&state, CheckoutInput {
+                    payment_mode: "cash".into(), discount_paise: None, round_off_paise: Some(ro), customer_id: None,
+                }).await);
+                assert_eq!(ok_inv.total_paise, 10000 + ro);
+            }
+
+            // Negative-total airlocks: discount > subtotal; roundOff making total < 0.
+            unwrap(cart_add_core(&state, a.id.clone(), 1.0, None).await);
+            let bad = checkout_core(&state, CheckoutInput {
+                payment_mode: "cash".into(), discount_paise: Some(10001), round_off_paise: None, customer_id: None,
+            }).await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::InvalidAmount);
+            let bad = checkout_core(&state, CheckoutInput {
+                payment_mode: "cash".into(), discount_paise: Some(10000), round_off_paise: Some(-99), customer_id: None,
+            }).await;
+            assert_eq!(errcode(&bad), PosApiErrorCode::InvalidAmount);
+            assert_eq!(unwrap(cart_list_core(&state).await).len(), 1);
+            cleanup(&state).await;
+        });
+    }
+
+    #[test]
+    fn b031_migration_0003_idempotent_and_normalizes_empty_barcode() {
+        run(async {
+            // Part A: exercise REAL pre-v3 data. Apply 0001+0002 by hand,
+            // insert a product with barcode='' plus a UNIQUE index on
+            // barcode, then run migration 0003 itself.
+            let path = temp_db("b031-mig-pre");
+            let opts = SqliteConnectOptions::from_str(&format!("sqlite://{}", path.display()))
+                .unwrap().create_if_missing(true).foreign_keys(true);
+            let pool = SqlitePool::connect_with(opts).await.unwrap();
+            sqlx::raw_sql(include_str!("../migrations/0001_init.sql")).execute(&pool).await.unwrap();
+            sqlx::raw_sql(include_str!("../migrations/0002_batches_settings_images.sql")).execute(&pool).await.unwrap();
+            let ins = |id: &'static str, sku: &'static str, barcode: &'static str| {
+                let pool = pool.clone();
+                async move {
+                    sqlx::query("INSERT INTO products (id, name, sku, unit, unit_price_paise, mrp_paise, gst_rate_bps, stock_qty, low_threshold, cost_paise, updated_at, device_id, barcode) VALUES (?, ?, ?, 'pcs', 100, 100, 0, 1, 0, 50, '2026-01-01T00:00:00Z', 'local-device', ?)")
+                        .bind(id).bind(format!("Item {sku}")).bind(sku).bind(barcode)
+                        .execute(&pool).await
+                }
+            };
+            ins("pre-1", "PRE3-1", "").await.unwrap();
+            ins("pre-2", "PRE3-2", "SHARED-1").await.unwrap();
+            sqlx::query("CREATE UNIQUE INDEX idx_products_barcode ON products(barcode)")
+                .execute(&pool).await.unwrap();
+            let idx_before: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM sqlite_master WHERE type='index' AND name='idx_products_barcode'")
+                .fetch_one(&pool).await.unwrap();
+            assert_eq!(idx_before, 1);
+            // The pre-v3 UNIQUE index really forbids a second SHARED-1.
+            assert!(ins("pre-dup", "PRE3-DUP", "SHARED-1").await.is_err());
+
+            // Run migration 0003 (twice: idempotency).
+            sqlx::raw_sql(include_str!("../migrations/0003_non_unique_barcode.sql")).execute(&pool).await.unwrap();
+            sqlx::raw_sql(include_str!("../migrations/0003_non_unique_barcode.sql")).execute(&pool).await.unwrap();
+
+            let idx_after: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM sqlite_master WHERE type='index' AND name='idx_products_barcode'")
+                .fetch_one(&pool).await.unwrap();
+            assert_eq!(idx_after, 0, "0003 must drop idx_products_barcode");
+            let empty: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM products WHERE barcode = ''")
+                .fetch_one(&pool).await.unwrap();
+            assert_eq!(empty, 0, "0003 must normalize '' -> NULL");
+            let bc1: Option<String> = sqlx::query_scalar("SELECT barcode FROM products WHERE id='pre-1'")
+                .fetch_one(&pool).await.unwrap();
+            assert_eq!(bc1, None);
+            // A second product with the same non-empty barcode now inserts cleanly.
+            ins("pre-3", "PRE3-3", "SHARED-1").await.unwrap();
+            let shared: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM products WHERE barcode='SHARED-1'")
+                .fetch_one(&pool).await.unwrap();
+            assert_eq!(shared, 2);
+            pool.close().await;
+            let _ = std::fs::remove_file(&path);
+            let _ = std::fs::remove_file(format!("{}-wal", path.display()));
+            let _ = std::fs::remove_file(format!("{}-shm", path.display()));
+
+            // Part B: full migrate! path reaches v3 and is re-runnable.
+            let state = init_db(&temp_db("b031-mig")).await.expect("init_db");
+            let mut np = new_product("B031-MIG", 100, 0, 1.0);
+            np.barcode = Some("  ".into());
+            let p = unwrap(product_add_core(&state, np).await);
+            assert_eq!(p.barcode, None);
+            run_migrations(&state.pool).await.expect("re-run migrations");
+            run_migrations(&state.pool).await.expect("re-run migrations again");
+            let empty: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM products WHERE barcode = ''")
+                .fetch_one(&state.pool).await.unwrap();
+            assert_eq!(empty, 0);
+            let version: i64 = sqlx::query_scalar("SELECT MAX(version) FROM _sqlx_migrations")
+                .fetch_one(&state.pool).await.unwrap();
+            assert_eq!(version, 4);
+            cleanup(&state).await;
+        });
+    }
+}
```

### §5 `apps/pos/src/services/posApi.ts`
```diff
diff --git a/apps/pos/src/services/posApi.ts b/apps/pos/src/services/posApi.ts
new file mode 100644
index 00000000..defd2b34
--- /dev/null
+++ b/apps/pos/src/services/posApi.ts
@@ -0,0 +1,1097 @@
+import { invoke } from '@tauri-apps/api/core';
+
+export type Unit = 'pcs' | 'kg' | 'g' | 'ltr';
+
+export type Result<T, E = PosApiError> =
+  | { readonly ok: true; readonly value: T }
+  | { readonly ok: false; readonly error: E };
+
+export type PosApiErrorCode =
+  | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
+  | 'not_found' | 'empty_cart' | 'customer_required'
+  | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'not_implemented'
+  | 'printer_not_configured';
+
+export interface PosApiError { readonly code: PosApiErrorCode; readonly message: string; }
+
+export interface Product {
+  id: string; name: string; sku: string; unit: Unit;
+  unitPricePaise: number; mrpPaise: number; gstRateBps: 0|500|1200|1800|2800;
+  stockQty: number; lowThreshold: number; costPaise: number;
+  imagePath: string | null;
+  barcode: string | null;
+}
+export interface CartItem {
+  productId: string; qty: number; unitPricePaise: number;
+  batchId: string | null;
+  costPricePaise: number | null;
+}
+
+export type PrinterDeviceType = 'bluetooth' | 'usb';
+export type PrinterType = 'none' | 'bluetooth' | 'usb';
+export type PaperWidth = 58 | 80;
+
+export interface PrinterInfo {
+  readonly id: string;
+  readonly name: string;
+  readonly type: PrinterDeviceType;
+  readonly address: string;
+  readonly paperWidth: PaperWidth;
+}
+
+export interface StoreSettingsHardware {
+  readonly printerType: PrinterType;
+  readonly printerName: string;
+  readonly printerAddress: string;
+  readonly paperWidth: PaperWidth;
+  readonly autoPrint: boolean;
+}
+
+export interface PrintResult {
+  readonly success: boolean;
+  readonly message?: string;
+}
+
+export interface StoreSettings {
+  readonly id: string;
+  readonly shopName: string;
+  readonly upiId: string | null;
+  readonly phone: string | null;
+  readonly address: string | null;
+  readonly gstin: string | null;
+  readonly updatedAt: string;
+  readonly hardware: StoreSettingsHardware;
+}
+
+export interface ProductBatch {
+  readonly id: string;
+  readonly productId: string;
+  readonly batchCode: string;
+  readonly costPricePaise: number;
+  readonly qtyReceived: number;
+  readonly qtyRemaining: number;
+  readonly expiryDate: string | null;
+  readonly createdAt: string;
+}
+
+export type ScanResolution =
+  | { type: 'batch'; productId: string; productName: string; sku: string; batchId: string; batchCode: string }
+  | { type: 'product'; productId: string; productName: string; sku: string; batchId: null; batchCode: null }
+  | { type: 'variant'; products: readonly ScanVariantItem[] }
+  | { type: 'not_found'; code: string };
+
+export interface ScanVariantItem {
+  readonly productId: string;
+  readonly productName: string;
+  readonly sku: string;
+  readonly stockQty: number;
+  readonly unitPricePaise: number;
+  readonly unit: string;
+}
+
+export interface ImportProduct {
+  readonly name: string;
+  readonly sellingPriceRupees: number;
+  readonly costPriceRupees: number;
+  readonly stockQty: number;
+  readonly unit: Unit;
+  readonly gstRatePercent: 0 | 5 | 12 | 18 | 28;
+  readonly barcode: string | null;
+}
+
+export interface ImportRowResult {
+  readonly index: number;
+  readonly valid: boolean;
+  readonly product: ImportProduct | null;
+  readonly error: string | null;
+}
+
+export interface ImportResult {
+  readonly imported: number;
+  readonly errors: ImportRowResult[];
+}
+export interface HeldBill { id: string; label: string; items: CartItem[]; createdAt: string; customerId?: string; }
+export interface Customer { id: string; name: string; phone: string; creditBalancePaise: number; }
+export interface KhataEntry { id: string; customerId: string; amountPaise: number; kind: 'charge'|'payment'; note: string; createdAt: string; }
+export interface Invoice {
+  id: string; invoiceNo: string; items: CartItem[]; subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
+  totalPaise: number; roundOffPaise: number; discountPaise: number;
+  paymentMode: 'cash'|'upi'|'credit_khata'; customerId?: string; createdAt: string;
+}
+export interface StockInsight { productId: string; revenuePaise: number; grossMarginPaise: number; daysLeft: number | null; lastSoldAt?: string; }
+
+export const MAX_HELD_BILLS = 3;
+export const MAX_CART_ITEMS = 200;
+export const MAX_PRODUCTS = 10000;
+export const MAX_INVOICES = 1000;
+export const MAX_BATCHES_PER_PRODUCT = 100;
+export const MAX_IMPORT_ROWS = 1000;
+export const MAX_IMAGE_SIZE_BYTES = 500000;
+export const GST_RATES_BPS: readonly number[] = [0, 500, 1200, 1800, 2800];
+
+export function lineGrossPaise(item: CartItem): number {
+  return Math.round(item.unitPricePaise * item.qty);
+}
+export function lineGstPaiseFor(grossPaise: number, gstRateBps: number): number {
+  return Math.round((grossPaise * gstRateBps) / (10000 + gstRateBps));
+}
+
+// Canonical SKU rule (spec §3.4), shared TS + Rust:
+// `<INITIALS><PACK>-<SEQ:04>`; pack regex `(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b`.
+export function generateSku(name: string, seq: number): string {
+  const units: Array<[string, string]> = [
+    ['pack', 'P'], ['pcs', 'P'], ['ltr', 'L'], ['kg', 'K'], ['gm', 'G'], ['ml', 'L'], ['pc', 'P'], ['k', 'K'], ['g', 'G'], ['l', 'L'],
+  ];
+  let pack = '';
+  let remainder = name;
+  const m = name.match(/(\d+(?:\.\d+)?)\s*(kg|k|gm|g|ml|ltr|l|pcs|pc|pack)\b/i);
+  if (m && m.index !== undefined) {
+    const unitLower = m[2].toLowerCase();
+    const norm = units.find(([u]) => u === unitLower)?.[1] ?? '';
+    let num = m[1];
+    if (num.includes('.')) {
+      num = num.replace(/0+$/, '').replace(/\.$/, '');
+      if (num === '') num = '0';
+    }
+    pack = `${num}${norm}`;
+    remainder = name.slice(0, m.index) + name.slice(m.index + m[0].length);
+  }
+  const words = remainder
+    .split(/[\s-]+/)
+    .map((tok) => tok.replace(/[^A-Za-z]/g, ''))
+    .filter((w) => w.length > 0);
+  let initials: string;
+  if (words.length === 0) initials = 'HK';
+  else if (words.length === 1) initials = words[0].slice(0, 3).toUpperCase();
+  else initials = words.slice(0, 3).map((w) => w[0].toUpperCase()).join('');
+  return `${initials}${pack}-${String(seq).padStart(4, '0')}`;
+}
+
+export function generateBatchCode(sku: string, batchNum: number): string {
+  return `${sku}-B${String(batchNum).padStart(2, '0')}`;
+}
+
+export interface PosApi {
+  listProducts(): Promise<Result<Product[]>>;
+  addProduct(p: Omit<Product,'id'>): Promise<Result<Product>>;
+  updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>>;
+  getProduct(id: string): Promise<Result<Product | null>>;
+  stockIn(productId: string, qty: number): Promise<Result<Product>>;
+  listCustomers(): Promise<Result<Customer[]>>;
+  recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>>;
+  listKhata(customerId: string): Promise<Result<KhataEntry[]>>;
+  listCart(): Promise<Result<CartItem[]>>;
+  addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>>;
+  updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>>;
+  removeCartItem(productId: string): Promise<Result<CartItem[]>>;
+  clearCart(): Promise<Result<void>>;
+  listHeldBills(): Promise<Result<HeldBill[]>>;
+  holdBill(label: string, customerId?: string): Promise<Result<HeldBill>>;
+  recallHeldBill(id: string): Promise<Result<HeldBill>>;
+  deleteHeldBill(id: string): Promise<Result<void>>;
+  checkout(input: { paymentMode: Invoice['paymentMode']; discountPaise?: number; roundOffPaise?: number; customerId?: string }): Promise<Result<Invoice>>;
+  listInsights(): Promise<Result<StockInsight[]>>;
+  getStoreSettings(): Promise<Result<StoreSettings>>;
+  updateStoreSettings(input: {
+    shopName?: string; upiId?: string | null; phone?: string | null;
+    address?: string | null; gstin?: string | null;
+    hardware?: Partial<StoreSettingsHardware>;
+  }): Promise<Result<StoreSettings>>;
+  bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>>;
+  saveProductImage(productId: string, base64Webp: string): Promise<Result<string>>;
+  listProductBatches(productId: string): Promise<Result<ProductBatch[]>>;
+  resolveScanCode(code: string): Promise<Result<ScanResolution>>;
+  listPrinters(): Promise<Result<readonly PrinterInfo[]>>;
+  printReceipt(invoiceId: string): Promise<Result<PrintResult>>;
+  printTestReceipt(): Promise<Result<PrintResult>>;
+}
+
+type PosResult<T> = Result<T>;
+
+// --- Rust snake_case wire types + explicit snake<->camel mapping (spec D21) ---
+export interface RustStoreSettings {
+  id: string; shop_name: string; upi_id: string | null; phone: string | null;
+  address: string | null; gstin: string | null; updated_at: string;
+  printer_type: string; printer_name: string; printer_address: string;
+  paper_width_mm: number; auto_print: boolean;
+}
+export interface RustNewStoreSettings {
+  shop_name?: string; upi_id?: string | null; phone?: string | null;
+  address?: string | null; gstin?: string | null;
+  printer_type?: string; printer_name?: string; printer_address?: string;
+  paper_width_mm?: number; auto_print?: boolean;
+}
+export interface RustProductBatch {
+  id: string; product_id: string; batch_code: string; cost_price_paise: number;
+  qty_received: number; qty_remaining: number; expiry_date: string | null; created_at: string;
+}
+export interface RustImportProduct {
+  name: string; selling_price_rupees: number; cost_price_rupees: number; stock_qty: number;
+  unit: string; gst_rate_percent: number; barcode: string | null;
+}
+export interface RustImportRowResult {
+  index: number; valid: boolean; product: RustImportProduct | null; error: string | null;
+}
+export interface RustImportResult { imported: number; errors: RustImportRowResult[]; }
+
+export function toStoreSettings(r: RustStoreSettings): StoreSettings {
+  return {
+    id: r.id,
+    shopName: r.shop_name,
+    upiId: r.upi_id,
+    phone: r.phone,
+    address: r.address,
+    gstin: r.gstin,
+    updatedAt: r.updated_at,
+    hardware: {
+      printerType: (r.printer_type === 'bluetooth' || r.printer_type === 'usb') ? r.printer_type : 'none',
+      printerName: r.printer_name ?? '',
+      printerAddress: r.printer_address ?? '',
+      paperWidth: r.paper_width_mm === 80 ? 80 : 58,
+      autoPrint: r.auto_print === true,
+    },
+  };
+}
+
+export function fromNewStoreSettings(ts: {
+  shopName?: string; upiId?: string | null; phone?: string | null;
+  address?: string | null; gstin?: string | null;
+  hardware?: Partial<StoreSettingsHardware>;
+}): RustNewStoreSettings {
+  const out: RustNewStoreSettings = {};
+  if ('shopName' in ts && ts.shopName !== undefined) out.shop_name = ts.shopName;
+  if ('upiId' in ts) out.upi_id = ts.upiId ?? null;
+  if ('phone' in ts) out.phone = ts.phone ?? null;
+  if ('address' in ts) out.address = ts.address ?? null;
+  if ('gstin' in ts) out.gstin = ts.gstin ?? null;
+  const h = ts.hardware;
+  if (h && 'printerType' in h && h.printerType !== undefined) out.printer_type = h.printerType;
+  if (h && 'printerName' in h && h.printerName !== undefined) out.printer_name = h.printerName;
+  if (h && 'printerAddress' in h && h.printerAddress !== undefined) out.printer_address = h.printerAddress;
+  if (h && 'paperWidth' in h && h.paperWidth !== undefined) out.paper_width_mm = h.paperWidth;
+  if (h && 'autoPrint' in h && h.autoPrint !== undefined) out.auto_print = h.autoPrint;
+  return out;
+}
+export function toProductBatch(r: RustProductBatch): ProductBatch {
+  return {
+    id: r.id, productId: r.product_id, batchCode: r.batch_code, costPricePaise: r.cost_price_paise,
+    qtyReceived: r.qty_received, qtyRemaining: r.qty_remaining, expiryDate: r.expiry_date, createdAt: r.created_at,
+  };
+}
+export function fromImportProduct(ts: ImportProduct): RustImportProduct {
+  return {
+    name: ts.name, selling_price_rupees: ts.sellingPriceRupees, cost_price_rupees: ts.costPriceRupees,
+    stock_qty: ts.stockQty, unit: ts.unit, gst_rate_percent: ts.gstRatePercent, barcode: ts.barcode,
+  };
+}
+export function toImportProduct(r: RustImportProduct): ImportProduct {
+  return {
+    name: r.name, sellingPriceRupees: r.selling_price_rupees, costPriceRupees: r.cost_price_rupees,
+    stockQty: r.stock_qty, unit: r.unit as Unit,
+    gstRatePercent: r.gst_rate_percent as ImportProduct['gstRatePercent'], barcode: r.barcode,
+  };
+}
+export function toImportResult(r: RustImportResult): ImportResult {
+  return {
+    imported: r.imported,
+    errors: r.errors.map((e) => ({
+      index: e.index, valid: e.valid,
+      product: e.product ? toImportProduct(e.product) : null, error: e.error,
+    })),
+  };
+}
+
+function mapResult<T, U>(r: PosResult<T>, f: (v: T) => U): PosResult<U> {
+  return r.ok ? { ok: true, value: f(r.value as T) } : r;
+}
+
+// --- Extended structs (spec §4.2): Rust snake_case <-> TS camelCase ---
+export interface RustProduct {
+  id: string; name: string; sku: string; unit: Unit;
+  unit_price_paise: number; mrp_paise: number; gst_rate_bps: number;
+  stock_qty: number; low_threshold: number; cost_paise: number;
+  image_path: string | null; barcode: string | null;
+  updated_at: string; device_id: string;
+}
+export interface RustCartItem {
+  product_id: string; qty: number; unit_price_paise: number;
+  batch_id: string | null; cost_price_paise: number | null;
+}
+export interface RustHeldBill {
+  id: string; label: string; items: RustCartItem[]; createdAt: string; customerId?: string;
+}
+export interface RustInvoice {
+  id: string; invoice_no: string; items: RustCartItem[];
+  subtotal_paise: number; gst_paise: number; cgst_paise: number; sgst_paise: number;
+  total_paise: number; round_off_paise: number; discount_paise: number;
+  payment_mode: Invoice['paymentMode']; customer_id?: string; created_at: string;
+}
+
+export function toProduct(r: RustProduct): Product {
+  return {
+    id: r.id, name: r.name, sku: r.sku, unit: r.unit,
+    unitPricePaise: r.unit_price_paise, mrpPaise: r.mrp_paise,
+    gstRateBps: r.gst_rate_bps as Product['gstRateBps'],
+    stockQty: r.stock_qty, lowThreshold: r.low_threshold, costPaise: r.cost_paise,
+    imagePath: r.image_path, barcode: r.barcode,
+  };
+}
+export function fromNewProduct(p: Omit<Product, 'id'>) {
+  return {
+    name: p.name, sku: p.sku, unit: p.unit,
+    unit_price_paise: p.unitPricePaise, mrp_paise: p.mrpPaise, gst_rate_bps: p.gstRateBps,
+    stock_qty: p.stockQty, low_threshold: p.lowThreshold, cost_paise: p.costPaise,
+    barcode: p.barcode && p.barcode.trim() !== '' ? p.barcode.trim() : null,
+  };
+}
+export function fromProductPatch(patch: Partial<Product>) {
+  const out: Record<string, unknown> = {};
+  if (patch.name !== undefined) out.name = patch.name;
+  if (patch.sku !== undefined) out.sku = patch.sku;
+  if (patch.unit !== undefined) out.unit = patch.unit;
+  if (patch.unitPricePaise !== undefined) out.unit_price_paise = patch.unitPricePaise;
+  if (patch.mrpPaise !== undefined) out.mrp_paise = patch.mrpPaise;
+  if (patch.gstRateBps !== undefined) out.gst_rate_bps = patch.gstRateBps;
+  if (patch.stockQty !== undefined) out.stock_qty = patch.stockQty;
+  if (patch.lowThreshold !== undefined) out.low_threshold = patch.lowThreshold;
+  if (patch.costPaise !== undefined) out.cost_paise = patch.costPaise;
+  if (patch.barcode !== undefined) out.barcode = patch.barcode;
+  if (patch.imagePath !== undefined) out.image_path = patch.imagePath;
+  return out;
+}
+export function toCartItem(r: RustCartItem): CartItem {
+  return {
+    productId: r.product_id, qty: r.qty, unitPricePaise: r.unit_price_paise,
+    batchId: r.batch_id, costPricePaise: r.cost_price_paise,
+  };
+}
+export function toHeldBill(r: RustHeldBill): HeldBill {
+  return {
+    id: r.id, label: r.label, items: r.items.map(toCartItem), createdAt: r.createdAt,
+    ...(r.customerId ? { customerId: r.customerId } : {}),
+  };
+}
+export function toInvoice(r: RustInvoice): Invoice {
+  return {
+    id: r.id, invoiceNo: r.invoice_no, items: r.items.map(toCartItem),
+    subtotalPaise: r.subtotal_paise, gstPaise: r.gst_paise,
+    cgstPaise: r.cgst_paise, sgstPaise: r.sgst_paise, totalPaise: r.total_paise,
+    roundOffPaise: r.round_off_paise, discountPaise: r.discount_paise,
+    paymentMode: r.payment_mode,
+    ...(r.customer_id ? { customerId: r.customer_id } : {}),
+    createdAt: r.created_at,
+  };
+}
+
+export class TauriPosApi implements PosApi {
+  constructor(private readonly invokeCommand: typeof invoke = invoke) {}
+
+  async listProducts(): Promise<Result<Product[]>> { const r = await this.invokeCommand<PosResult<RustProduct[]>>('product_list', {}); return mapResult(r, (rows) => rows.map(toProduct)); }
+  async addProduct(p: Omit<Product,'id'>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_add', { p: fromNewProduct(p) }); return mapResult(r, toProduct); }
+  async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('product_update', { id, patch: fromProductPatch(patch) }); return mapResult(r, toProduct); }
+  async getProduct(id: string): Promise<Result<Product | null>> { const r = await this.invokeCommand<PosResult<RustProduct | null>>('product_get', { id }); return mapResult(r, (v) => (v ? toProduct(v) : null)); }
+  async stockIn(productId: string, qty: number): Promise<Result<Product>> { const r = await this.invokeCommand<PosResult<RustProduct>>('stock_in', { productId, qty }); return mapResult(r, toProduct); }
+  listCustomers(): Promise<Result<Customer[]>> { return this.invokeCommand<PosResult<Customer[]>>('customer_list', {}); }
+  recordPayment(customerId: string, amountPaise: number, note?: string): Promise<Result<KhataEntry>> { return this.invokeCommand<PosResult<KhataEntry>>('payment_record', { customerId, amountPaise, note: note ?? null }); }
+  listKhata(customerId: string): Promise<Result<KhataEntry[]>> { return this.invokeCommand<PosResult<KhataEntry[]>>('khata_list', { customerId }); }
+  async listCart(): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_list', {}); return mapResult(r, (rows) => rows.map(toCartItem)); }
+  async addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_add', { productId, qty, batchId: batchId ?? null }); return mapResult(r, (rows) => rows.map(toCartItem)); }
+  async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_update', { productId, qty }); return mapResult(r, (rows) => rows.map(toCartItem)); }
+  async removeCartItem(productId: string): Promise<Result<CartItem[]>> { const r = await this.invokeCommand<PosResult<RustCartItem[]>>('cart_remove', { productId }); return mapResult(r, (rows) => rows.map(toCartItem)); }
+  clearCart(): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('cart_clear', {}); }
+  async listHeldBills(): Promise<Result<HeldBill[]>> { const r = await this.invokeCommand<PosResult<RustHeldBill[]>>('held_bill_list', {}); return mapResult(r, (rows) => rows.map(toHeldBill)); }
+  async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> { const r = await this.invokeCommand<PosResult<RustHeldBill>>('held_bill_hold', { label, customerId: customerId ?? null }); return mapResult(r, toHeldBill); }
+  async recallHeldBill(id: string): Promise<Result<HeldBill>> { const r = await this.invokeCommand<PosResult<RustHeldBill>>('held_bill_recall', { id }); return mapResult(r, toHeldBill); }
+  deleteHeldBill(id: string): Promise<Result<void>> { return this.invokeCommand<PosResult<void>>('held_bill_delete', { id }); }
+  async checkout(input: { paymentMode: Invoice['paymentMode']; discountPaise?: number; roundOffPaise?: number; customerId?: string }): Promise<Result<Invoice>> { const r = await this.invokeCommand<PosResult<RustInvoice>>('checkout', { input }); return mapResult(r, toInvoice); }
+  listInsights(): Promise<Result<StockInsight[]>> { return this.invokeCommand<PosResult<StockInsight[]>>('insights_list', {}); }
+  async getStoreSettings(): Promise<Result<StoreSettings>> {
+    const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_get', {});
+    return mapResult(r, toStoreSettings);
+  }
+  async updateStoreSettings(input: {
+    shopName?: string; upiId?: string | null; phone?: string | null;
+    address?: string | null; gstin?: string | null;
+    hardware?: Partial<StoreSettingsHardware>;
+  }): Promise<Result<StoreSettings>> {
+    const r = await this.invokeCommand<PosResult<RustStoreSettings>>('store_settings_update', { input: fromNewStoreSettings(input) });
+    return mapResult(r, toStoreSettings);
+  }
+  async bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>> {
+    const r = await this.invokeCommand<PosResult<RustImportResult>>('bulk_import_products', { items: items.map(fromImportProduct) });
+    return mapResult(r, toImportResult);
+  }
+  saveProductImage(productId: string, base64Webp: string): Promise<Result<string>> {
+    return this.invokeCommand<PosResult<string>>('save_product_image', { productId, base64Webp });
+  }
+  async listProductBatches(productId: string): Promise<Result<ProductBatch[]>> {
+    const r = await this.invokeCommand<PosResult<RustProductBatch[]>>('list_product_batches', { productId });
+    return mapResult(r, (rows) => rows.map(toProductBatch));
+  }
+  // Rust wire is already camelCase fields + "type" tag, matching TS ScanResolution 1:1.
+  async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
+    const r = await this.invokeCommand<PosResult<ScanResolution>>('resolve_scan_code', { code });
+    return r;
+  }
+  async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
+    const r = await this.invokeCommand<PosResult<PrinterInfo[]>>('list_printers', {});
+    return r;
+  }
+  async printReceipt(invoiceId: string): Promise<Result<PrintResult>> {
+    const r = await this.invokeCommand<PosResult<PrintResult>>('print_receipt', { invoiceId });
+    return r;
+  }
+  async printTestReceipt(): Promise<Result<PrintResult>> {
+    const r = await this.invokeCommand<PosResult<PrintResult>>('print_test_receipt', {});
+    return r;
+  }
+}
+
+// MockPosApi when VITE_POS_MODE=mock, else TauriPosApi
+export function getPosApi(): PosApi {
+  const mode = (import.meta as unknown as { env?: { VITE_POS_MODE?: string } }).env?.VITE_POS_MODE;
+  return mode === 'mock' ? new MockPosApi() : new TauriPosApi();
+}
+
+export interface InvoiceTotals {
+  subtotalPaise: number; gstPaise: number; cgstPaise: number; sgstPaise: number;
+  totalPaise: number; discountPaise: number; roundOffPaise: number;
+}
+
+export function previewInvoiceTotals(
+  items: CartItem[], products: Product[], discountPaise = 0, roundOffPaise = 0,
+): InvoiceTotals {
+  let subtotalPaise = 0; let gstPaise = 0;
+  for (const item of items) {
+    const product = products.find((p) => p.id === item.productId);
+    const gross = lineGrossPaise(item);
+    subtotalPaise += gross;
+    gstPaise += lineGstPaiseFor(gross, product ? product.gstRateBps : 0);
+  }
+  const cgstPaise = Math.floor(gstPaise / 2);
+  const sgstPaise = gstPaise - cgstPaise;
+  const totalPaise = Math.max(0, subtotalPaise - discountPaise + roundOffPaise);
+  return { subtotalPaise, gstPaise, cgstPaise, sgstPaise, totalPaise, discountPaise, roundOffPaise };
+}
+
+const STORAGE_KEY = 'hal-khata-pos-v1';
+const memoryStore: Record<string, string> = {};
+
+function storageGet(key: string): string | null {
+  try {
+    if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
+  } catch { /* fall through */ }
+  return memoryStore[key] ?? null;
+}
+function storageSet(key: string, value: string): void {
+  memoryStore[key] = value;
+  try {
+    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
+  } catch { /* in-memory fallback retained */ }
+}
+
+interface MockState {
+  products: Product[]; customers: Customer[]; khata: KhataEntry[];
+  cart: CartItem[]; heldBills: HeldBill[]; invoices: Invoice[];
+  batches: ProductBatch[];
+  storeSettings: StoreSettings;
+  invoiceSeq: number;
+}
+
+function defaultStoreSettings(): StoreSettings {
+  return {
+    id: '1', shopName: 'Hal-Khata', upiId: null, phone: null, address: null, gstin: null,
+    updatedAt: new Date().toISOString(),
+    hardware: { printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false },
+  };
+}
+const MOCK_PRINTERS: PrinterInfo[] = [
+  { id: 'mock-bt-1', name: 'RPP02N (Mock)', type: 'bluetooth', address: '00:11:22:33:44:55', paperWidth: 58 },
+  { id: 'mock-usb-1', name: 'USB Printer (Mock)', type: 'usb', address: '/dev/ttyUSB0', paperWidth: 80 },
+];
+
+function normalizeState(raw: MockState): MockState {
+  const state: MockState = {
+    products: Array.isArray(raw.products) ? raw.products : [],
+    customers: Array.isArray(raw.customers) ? raw.customers : [],
+    khata: Array.isArray(raw.khata) ? raw.khata : [],
+    cart: Array.isArray(raw.cart) ? raw.cart : [],
+    heldBills: Array.isArray(raw.heldBills) ? raw.heldBills : [],
+    invoices: Array.isArray(raw.invoices) ? raw.invoices : [],
+    batches: Array.isArray(raw.batches) ? raw.batches : [],
+    storeSettings: raw.storeSettings ?? defaultStoreSettings(),
+    invoiceSeq: typeof raw.invoiceSeq === 'number' ? raw.invoiceSeq : (raw.invoices?.length ?? 0),
+  };
+  { const hw = { ...defaultStoreSettings().hardware, ...(state.storeSettings?.hardware ?? {}) };
+    if (hw.paperWidth !== 80) hw.paperWidth = 58;
+    if (!['none', 'bluetooth', 'usb'].includes(hw.printerType)) hw.printerType = 'none';
+    state.storeSettings = { ...defaultStoreSettings(), ...state.storeSettings, hardware: hw }; }
+  for (const p of state.products) {
+    p.imagePath = p.imagePath ?? null;
+    p.barcode = normalizeBarcode(p.barcode);
+  }
+  for (const item of state.cart) {
+    item.batchId = item.batchId ?? null;
+    item.costPricePaise = item.costPricePaise ?? null;
+  }
+  for (const inv of state.invoices) {
+    inv.invoiceNo = inv.invoiceNo ?? 'INV-0001';
+    for (const item of inv.items ?? []) {
+      item.batchId = item.batchId ?? null;
+      item.costPricePaise = item.costPricePaise ?? null;
+    }
+  }
+  for (const b of state.heldBills) {
+    for (const item of b.items ?? []) {
+      item.batchId = item.batchId ?? null;
+      item.costPricePaise = item.costPricePaise ?? null;
+    }
+  }
+  return state;
+}
+
+function uid(prefix: string): string {
+  const rand = typeof crypto !== 'undefined' && 'randomUUID' in crypto
+    ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
+  return `${prefix}-${rand}`;
+}
+
+function seedState(): MockState {
+  const P = (n: number, name: string, sku: string, unit: Unit, price: number, mrp: number,
+    gst: Product['gstRateBps'], stock: number, low: number, cost: number, barcode: string | null = null): Product =>
+    ({ id: `p-${n}`, name, sku, unit, unitPricePaise: price, mrpPaise: mrp, gstRateBps: gst, stockQty: stock, lowThreshold: low, costPaise: cost, imagePath: null, barcode });
+  const products: Product[] = [
+    P(1, 'Aashirvaad Atta 10kg', 'SKU-001', 'pcs', 48500, 52000, 0, 40, 10, 42000),
+    P(2, 'Tata Salt 1kg', 'SKU-002', 'pcs', 2800, 3000, 0, 120, 20, 2400, '890100100001'),
+    P(3, 'Basmati Rice 5kg', 'SKU-003', 'pcs', 64900, 69900, 0, 25, 8, 56000),
+    P(4, 'Toor Dal 1kg', 'SKU-004', 'pcs', 14900, 16500, 0, 3, 10, 12500),
+    P(5, 'Amul Taaza Milk 1ltr', 'SKU-005', 'ltr', 6600, 6600, 0, 0, 12, 6000),
+    P(6, 'Sugar 1kg', 'SKU-006', 'pcs', 4300, 4500, 0, 80, 15, 3800),
+    P(7, 'Sunflower Oil 1ltr', 'SKU-007', 'ltr', 13500, 14500, 1200, 30, 10, 11500),
+    P(8, 'Parle-G Biscuits', 'SKU-008', 'pcs', 2500, 2500, 1200, 200, 40, 2100),
+    P(9, 'Maggi Noodles 12-pack', 'SKU-009', 'pcs', 16800, 18000, 1200, 45, 12, 14500),
+    P(10, 'Coca-Cola 750ml', 'SKU-010', 'pcs', 4000, 4000, 2800, 60, 15, 3300),
+    P(11, 'Wheat Flour (loose)', 'SKU-011', 'kg', 4200, 4500, 0, 2, 20, 3600),
+    P(12, 'Onion', 'SKU-012', 'kg', 3500, 4000, 0, 50, 10, 2800),
+    P(13, 'Tomato', 'SKU-013', 'kg', 4000, 4500, 0, 35, 10, 3000),
+    P(14, 'Potato', 'SKU-014', 'kg', 3000, 3200, 0, 5, 15, 2400),
+    P(15, 'Tea Powder 250g', 'SKU-015', 'pcs', 14000, 15000, 500, 28, 8, 11800),
+    P(16, 'Coffee Powder 100g', 'SKU-016', 'pcs', 9500, 10000, 1200, 18, 6, 8000),
+    P(17, 'Surf Excel 1kg', 'SKU-017', 'pcs', 11500, 12000, 1800, 22, 8, 9800),
+    P(18, 'Vim Bar', 'SKU-018', 'pcs', 3500, 3800, 1800, 70, 20, 2900),
+    P(19, 'Colgate 150g', 'SKU-019', 'pcs', 10500, 11000, 1800, 26, 10, 8800),
+    P(20, 'Dove Soap', 'SKU-020', 'pcs', 4500, 4500, 1800, 8, 12, 3800),
+    P(21, 'Jeera 100g', 'SKU-021', 'pcs', 8500, 9000, 500, 15, 5, 7000),
+    P(22, 'Chilli Powder 100g', 'SKU-022', 'pcs', 6000, 6500, 500, 1, 6, 5000),
+    P(23, 'Groundnut Oil 1ltr', 'SKU-023', 'ltr', 18500, 19500, 1200, 14, 6, 16000),
+    P(24, 'Notebook A4', 'SKU-024', 'pcs', 9000, 10000, 1200, 33, 10, 7500),
+    P(25, 'Refined Flour (Maida)', 'SKU-025', 'kg', 3800, 4000, 0, 44, 12, 3200),
+  ];
+  const customers: Customer[] = [
+    { id: 'c-1', name: 'Ramesh Gupta', phone: '9812345670', creditBalancePaise: 245000 },
+    { id: 'c-2', name: 'Sunita Devi', phone: '9823456701', creditBalancePaise: 0 },
+    { id: 'c-3', name: 'Imran Sheikh', phone: '9834567012', creditBalancePaise: 125050 },
+    { id: 'c-4', name: 'Priya Nair', phone: '9845670123', creditBalancePaise: -50000 },
+    { id: 'c-5', name: 'Arjun Patel', phone: '9856701234', creditBalancePaise: 80000 },
+  ];
+  const now = new Date().toISOString();
+  const khata: KhataEntry[] = [
+    { id: 'k-1', customerId: 'c-1', amountPaise: 245000, kind: 'charge', note: 'Opening balance', createdAt: now },
+    { id: 'k-3', customerId: 'c-3', amountPaise: 125050, kind: 'charge', note: 'Opening balance', createdAt: now },
+    { id: 'k-5', customerId: 'c-5', amountPaise: 80000, kind: 'charge', note: 'Opening balance', createdAt: now },
+    { id: 'k-4', customerId: 'c-4', amountPaise: 50000, kind: 'payment', note: 'Advance payment', createdAt: now },
+  ];
+  const batches: ProductBatch[] = products
+    .filter((p) => p.stockQty > 0)
+    .map((p) => ({
+      id: `b-${p.id}-1`, productId: p.id, batchCode: `${p.sku}-B01`,
+      costPricePaise: p.costPaise, qtyReceived: p.stockQty, qtyRemaining: p.stockQty,
+      expiryDate: null, createdAt: now,
+    }));
+  return {
+    products, customers, khata, cart: [], heldBills: [], invoices: [],
+    batches, storeSettings: defaultStoreSettings(), invoiceSeq: 0,
+  };
+}
+
+// Internal post-calculation invariant (Decision D1): fail-fast on states
+// unreachable from validated input; never a boundary Result error.
+function assertInvariant(condition: boolean, message: string): asserts condition {
+  if (!condition) throw new Error(`Internal invariant violated: ${message}`);
+}
+
+const ok = <T>(value: T): Result<T> => ({ ok: true, value });
+const err = <T>(code: PosApiErrorCode, message: string): Result<T> => ({ ok: false, error: { code, message } });
+
+function validateQty(qty: number, unit?: Unit): { code: PosApiErrorCode; message: string } | null {
+  if (!Number.isFinite(qty) || qty <= 0) return { code: 'invalid_qty', message: 'Qty must be finite and greater than 0' };
+  if (unit === 'pcs' && !Number.isInteger(qty)) return { code: 'invalid_qty', message: 'Qty must be an integer for pcs items' };
+  return null;
+}
+function validatePaiseFields(fields: Array<[string, number | undefined]>): { code: PosApiErrorCode; message: string } | null {
+  for (const [name, val] of fields) {
+    if (val !== undefined && !Number.isSafeInteger(val)) return { code: 'invalid_amount', message: `${name} must be a safe integer (paise)` };
+    if (val !== undefined && val < 0) return { code: 'invalid_amount', message: `${name} must not be negative` };
+  }
+  return null;
+}
+function clone<T>(v: T): T { return JSON.parse(JSON.stringify(v)) as T; }
+
+// Barcode normalization (b-03.1 D6): trim, "" -> NULL. Barcodes are
+// non-unique (duplicates allowed); sku remains the canonical unique key.
+function normalizeBarcode(barcode: string | null | undefined): string | null {
+  if (barcode === undefined || barcode === null) return null;
+  const t = barcode.trim();
+  return t === '' ? null : t;
+}
+
+export class MockPosApi implements PosApi {
+  private state: MockState;
+  constructor() { this.state = this.load(); }
+  private load(): MockState {
+    const raw = storageGet(STORAGE_KEY);
+    if (raw) {
+      try { return normalizeState(JSON.parse(raw) as MockState); } catch { /* reseed */ }
+    }
+    const seeded = seedState();
+    storageSet(STORAGE_KEY, JSON.stringify(seeded));
+    return seeded;
+  }
+  private save(): void { storageSet(STORAGE_KEY, JSON.stringify(this.state)); }
+
+  private uniqueSku(name: string): string {
+    let seq = this.state.products.length + 1;
+    let cand = generateSku(name, seq);
+    while (this.state.products.some((p) => p.sku === cand)) {
+      seq += 1;
+      cand = generateSku(name, seq);
+    }
+    return cand;
+  }
+
+  private createInitialBatch(product: Product): void {
+    if (product.stockQty > 0) {
+      this.state.batches.push({
+        id: uid('b'), productId: product.id, batchCode: generateBatchCode(product.sku, 1),
+        costPricePaise: product.costPaise, qtyReceived: product.stockQty,
+        qtyRemaining: product.stockQty, expiryDate: null, createdAt: new Date().toISOString(),
+      });
+    }
+  }
+
+  async listProducts(): Promise<Result<Product[]>> { return ok(clone(this.state.products)); }
+
+  async addProduct(p: Omit<Product, 'id'>): Promise<Result<Product>> {
+    const paiseErr = validatePaiseFields([['unitPricePaise', p.unitPricePaise], ['mrpPaise', p.mrpPaise], ['costPaise', p.costPaise]]);
+    if (paiseErr) return err(paiseErr.code, paiseErr.message);
+    if (!GST_RATES_BPS.includes(p.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
+    if (p.unitPricePaise > p.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
+    if (!Number.isFinite(p.stockQty) || p.stockQty < 0 || (p.unit === 'pcs' && !Number.isInteger(p.stockQty)))
+      return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
+    if (!Number.isFinite(p.lowThreshold) || p.lowThreshold < 0) return err('invalid_qty', 'lowThreshold must be finite and >= 0');
+    if (this.state.products.length >= MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
+    const sku = p.sku && p.sku.trim() !== '' ? p.sku : this.uniqueSku(p.name);
+    const product: Product = {
+      ...clone(p), id: uid('p'), sku,
+      imagePath: p.imagePath ?? null, barcode: normalizeBarcode(p.barcode),
+    };
+    this.state.products.push(product);
+    this.createInitialBatch(product);
+    this.save();
+    return ok(clone(product));
+  }
+
+  async updateProduct(id: string, patch: Partial<Product>): Promise<Result<Product>> {
+    const idx = this.state.products.findIndex((x) => x.id === id);
+    if (idx < 0) return err('not_found', 'Product not found');
+    const paiseErr = validatePaiseFields([['unitPricePaise', patch.unitPricePaise], ['mrpPaise', patch.mrpPaise], ['costPaise', patch.costPaise]]);
+    if (paiseErr) return err(paiseErr.code, paiseErr.message);
+    // SKU immutable once set (spec §6.5): any patch.sku silently ignored.
+    const merged: Product = { ...this.state.products[idx], ...patch, id, sku: this.state.products[idx].sku };
+    merged.barcode = patch.barcode !== undefined ? normalizeBarcode(patch.barcode) : normalizeBarcode(merged.barcode);
+    if (!GST_RATES_BPS.includes(merged.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
+    if (merged.unitPricePaise > merged.mrpPaise) return err('invalid_amount', 'unitPricePaise must be <= mrpPaise');
+    if (!Number.isFinite(merged.stockQty) || merged.stockQty < 0 || (merged.unit === 'pcs' && !Number.isInteger(merged.stockQty)))
+      return err('invalid_qty', 'stockQty must be finite, >= 0, and integer for pcs');
+    this.state.products[idx] = merged; this.save();
+    return ok(clone(merged));
+  }
+
+  async getProduct(id: string): Promise<Result<Product | null>> {
+    const p = this.state.products.find((x) => x.id === id);
+    return ok(p ? clone(p) : null);
+  }
+
+  async stockIn(productId: string, qty: number): Promise<Result<Product>> {
+    const p = this.state.products.find((x) => x.id === productId);
+    if (!p) return err('not_found', 'Product not found');
+    const qErr = validateQty(qty, p.unit);
+    if (qErr) return err(qErr.code, qErr.message);
+    const batchCount = this.state.batches.filter((b) => b.productId === productId).length;
+    if (batchCount >= MAX_BATCHES_PER_PRODUCT) return err('invalid_amount', 'Maximum batches per product reached (100)');
+    p.stockQty += qty;
+    this.state.batches.push({
+      id: uid('b'), productId,
+      batchCode: generateBatchCode(p.sku, batchCount + 1),
+      costPricePaise: p.costPaise, qtyReceived: qty, qtyRemaining: qty,
+      expiryDate: null, createdAt: new Date().toISOString(),
+    });
+    this.save();
+    return ok(clone(p));
+  }
+
+  async listCustomers(): Promise<Result<Customer[]>> { return ok(clone(this.state.customers)); }
+
+  async recordPayment(customerId: string, amountPaise: number, note = ''): Promise<Result<KhataEntry>> {
+    if (!Number.isSafeInteger(amountPaise)) return err('invalid_amount', 'amountPaise must be a safe integer (paise)');
+    if (amountPaise <= 0) return err('invalid_amount', 'amountPaise must be greater than 0');
+    const c = this.state.customers.find((x) => x.id === customerId);
+    if (!c) return err('not_found', 'Customer not found');
+    c.creditBalancePaise -= amountPaise;
+    const entry: KhataEntry = { id: uid('k'), customerId, amountPaise, kind: 'payment', note: note ?? '', createdAt: new Date().toISOString() };
+    this.state.khata.push(entry); this.save();
+    return ok(clone(entry));
+  }
+
+  async listKhata(customerId: string): Promise<Result<KhataEntry[]>> {
+    if (!this.state.customers.some((x) => x.id === customerId)) return err('not_found', 'Customer not found');
+    return ok(clone(this.state.khata.filter((k) => k.customerId === customerId)));
+  }
+
+  async listCart(): Promise<Result<CartItem[]>> { return ok(clone(this.state.cart)); }
+
+  async addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>> {
+    const p = this.state.products.find((x) => x.id === productId);
+    if (!p) return err('not_found', 'Product not found');
+    const qErr = validateQty(qty, p.unit);
+    if (qErr) return err(qErr.code, qErr.message);
+    // Option A (batch locking): a scanned batch QR locks its batchId (must belong to this product).
+    if (batchId) {
+      if (!this.state.batches.some((b) => b.id === batchId && b.productId === productId)) return err('not_found', 'Batch not found');
+    }
+    const existing = this.state.cart.find((i) => i.productId === productId);
+    if (!existing && this.state.cart.length >= MAX_CART_ITEMS) return err('max_cart_items', 'Cart is full (max 200 distinct lines)');
+    if (existing) { existing.qty += qty; existing.unitPricePaise = p.unitPricePaise; if (batchId) existing.batchId = batchId; }
+    else this.state.cart.push({ productId, qty, unitPricePaise: p.unitPricePaise, batchId: batchId ?? null, costPricePaise: null });
+    this.save();
+    return ok(clone(this.state.cart));
+  }
+
+  async updateCartItem(productId: string, qty: number): Promise<Result<CartItem[]>> {
+    const p = this.state.products.find((x) => x.id === productId);
+    if (!p) return err('not_found', 'Product not found');
+    const qErr = validateQty(qty, p.unit);
+    if (qErr) return err(qErr.code, qErr.message);
+    const item = this.state.cart.find((i) => i.productId === productId);
+    if (!item) return err('not_found', 'Cart item not found');
+    item.qty = qty; item.unitPricePaise = p.unitPricePaise; this.save();
+    return ok(clone(this.state.cart));
+  }
+
+  async removeCartItem(productId: string): Promise<Result<CartItem[]>> {
+    const idx = this.state.cart.findIndex((i) => i.productId === productId);
+    if (idx < 0) return err('not_found', 'Cart item not found');
+    this.state.cart.splice(idx, 1); this.save();
+    return ok(clone(this.state.cart));
+  }
+
+  async clearCart(): Promise<Result<void>> { this.state.cart = []; this.save(); return ok(undefined as void); }
+
+  async listHeldBills(): Promise<Result<HeldBill[]>> { return ok(clone(this.state.heldBills)); }
+
+  async holdBill(label: string, customerId?: string): Promise<Result<HeldBill>> {
+    if (this.state.cart.length === 0) return err('empty_cart', 'Cannot hold an empty cart');
+    if (customerId !== undefined && !this.state.customers.some((c) => c.id === customerId)) return err('not_found', 'Customer not found');
+    if (this.state.heldBills.length >= MAX_HELD_BILLS) return err('max_held_bills', 'Maximum held bills reached (3)');
+    const bill: HeldBill = { id: uid('h'), label: label || 'Held bill', items: clone(this.state.cart), createdAt: new Date().toISOString(), ...(customerId ? { customerId } : {}) };
+    this.state.heldBills.push(bill); this.state.cart = []; this.save();
+    return ok(clone(bill));
+  }
+
+  async recallHeldBill(id: string): Promise<Result<HeldBill>> {
+    const idx = this.state.heldBills.findIndex((b) => b.id === id);
+    if (idx < 0) return err('not_found', 'Held bill not found');
+    const [bill] = this.state.heldBills.splice(idx, 1);
+    this.state.cart = clone(bill.items); this.save();
+    return ok(clone(bill));
+  }
+
+  async deleteHeldBill(id: string): Promise<Result<void>> {
+    const idx = this.state.heldBills.findIndex((b) => b.id === id);
+    if (idx < 0) return err('not_found', 'Held bill not found');
+    this.state.heldBills.splice(idx, 1); this.save();
+    return ok(undefined as void);
+  }
+
+  async checkout(input: { paymentMode: Invoice['paymentMode']; discountPaise?: number; roundOffPaise?: number; customerId?: string }): Promise<Result<Invoice>> {
+    const discountPaise = input.discountPaise ?? 0;
+    const roundOffPaise = input.roundOffPaise ?? 0;
+    if (!Number.isSafeInteger(discountPaise)) return err('invalid_amount', 'discountPaise must be a safe integer (paise)');
+    if (!Number.isSafeInteger(roundOffPaise)) return err('invalid_amount', 'roundOffPaise must be a safe integer (paise)');
+    if (discountPaise < 0) return err('invalid_amount', 'discountPaise must not be negative');
+    // b-03.1 D4: |roundOffPaise| < 100 (reject >= ₹1 round-off).
+    if (Math.abs(roundOffPaise) > 99) return err('invalid_amount', 'roundOffPaise must be between -99 and 99');
+    if (input.paymentMode !== 'cash' && input.paymentMode !== 'upi' && input.paymentMode !== 'credit_khata')
+      return err('invalid_payment_mode', 'Invalid payment mode');
+    if (this.state.cart.length === 0) return err('empty_cart', 'Cart is empty');
+    let customer: Customer | undefined;
+    if (input.paymentMode === 'credit_khata') {
+      if (!input.customerId) return err('customer_required', 'Customer is required for credit_khata');
+      customer = this.state.customers.find((c) => c.id === input.customerId);
+      if (!customer) return err('not_found', 'Customer not found');
+    }
+    let subtotalPaise = 0; let gstPaise = 0;
+    for (const item of this.state.cart) {
+      const product = this.state.products.find((p) => p.id === item.productId);
+      if (!product) return err('not_found', 'Product not found');
+      if (!GST_RATES_BPS.includes(product.gstRateBps)) return err('invalid_gst_rate', 'GST rate must be one of 0, 500, 1200, 1800, 2800 bps');
+      const gross = lineGrossPaise(item);
+      assertInvariant(Number.isFinite(gross) && gross >= 0, 'lineGrossPaise >= 0');
+      subtotalPaise += gross;
+      gstPaise += lineGstPaiseFor(gross, product.gstRateBps);
+    }
+    const cgstPaise = Math.floor(gstPaise / 2);
+    const sgstPaise = gstPaise - cgstPaise;
+    // Paired airlocks (b-03.1 B5): reject instead of clamping to zero.
+    if (discountPaise > subtotalPaise) return err('invalid_amount', 'discountPaise exceeds subtotal');
+    if (subtotalPaise - discountPaise + roundOffPaise < 0) return err('invalid_amount', 'roundOffPaise makes total negative');
+    // Formula: total = subtotal - discount + roundOff (subtotal tax-inclusive).
+    const totalPaise = subtotalPaise - discountPaise + roundOffPaise;
+    // Internal post-calculation asserts (never boundary errors).
+    assertInvariant(cgstPaise + sgstPaise === gstPaise, 'cgstPaise + sgstPaise === gstPaise');
+    assertInvariant(totalPaise >= 0, 'totalPaise >= 0');
+    // FEFO/FIFO batch deduction (spec §6.4) before mutating stock.
+    const invoiceItems: CartItem[] = [];
+    for (const item of this.state.cart) {
+      let remaining = item.qty;
+      const segments: CartItem[] = [];
+      if (item.batchId) {
+        const batch = this.state.batches.find((b) => b.id === item.batchId && b.productId === item.productId);
+        if (!batch || batch.qtyRemaining + 1e-9 < remaining) {
+          return err('invalid_amount', 'Locked batch has insufficient qtyRemaining');
+        }
+        (batch as unknown as { qtyRemaining: number }).qtyRemaining -= remaining;
+        segments.push({ ...clone(item), qty: remaining, batchId: batch.id, costPricePaise: batch.costPricePaise });
+        remaining = 0;
+      } else {
+        const batches = this.state.batches
+          .filter((b) => b.productId === item.productId && b.qtyRemaining > 0)
+          .sort((a, b) => {
+            if (a.expiryDate === null && b.expiryDate !== null) return 1;
+            if (a.expiryDate !== null && b.expiryDate === null) return -1;
+            if (a.expiryDate && b.expiryDate && a.expiryDate !== b.expiryDate) return a.expiryDate < b.expiryDate ? -1 : 1;
+            if (a.createdAt !== b.createdAt) return a.createdAt < b.createdAt ? -1 : 1;
+            return a.batchCode < b.batchCode ? -1 : 1;
+          });
+        for (const batch of batches) {
+          if (remaining <= 0) break;
+          const take = Math.min(remaining, batch.qtyRemaining);
+          (batch as unknown as { qtyRemaining: number }).qtyRemaining -= take;
+          segments.push({ ...clone(item), qty: take, batchId: batch.id, costPricePaise: batch.costPricePaise });
+          remaining -= take;
+        }
+        if (remaining > 0) {
+          segments.push({ ...clone(item), qty: remaining, batchId: null, costPricePaise: null });
+          remaining = 0;
+        }
+      }
+      assertInvariant(Math.abs(remaining) < 1e-9, 'FEFO deduction must cover line qty');
+      invoiceItems.push(...segments);
+    }
+    for (const batch of this.state.batches) {
+      assertInvariant(batch.qtyRemaining <= batch.qtyReceived + 1e-9, 'qtyRemaining <= qtyReceived');
+    }
+    for (const item of this.state.cart) {
+      const product = this.state.products.find((p) => p.id === item.productId);
+      if (product) product.stockQty -= item.qty;
+    }
+    this.state.invoiceSeq += 1;
+    const invoice: Invoice = {
+      id: uid('inv'), invoiceNo: `INV-${String(this.state.invoiceSeq).padStart(4, '0')}`, items: invoiceItems, subtotalPaise, gstPaise, cgstPaise, sgstPaise,
+      totalPaise, roundOffPaise, discountPaise, paymentMode: input.paymentMode,
+      ...(input.customerId ? { customerId: input.customerId } : {}), createdAt: new Date().toISOString(),
+    };
+    this.state.invoices.push(invoice);
+    while (this.state.invoices.length > MAX_INVOICES) this.state.invoices.shift();
+    if (input.paymentMode === 'credit_khata' && customer) {
+      customer.creditBalancePaise += totalPaise;
+      this.state.khata.push({ id: uid('k'), customerId: customer.id, amountPaise: totalPaise, kind: 'charge', note: `Invoice ${invoice.id}`, createdAt: invoice.createdAt });
+    }
+    this.state.cart = []; this.save();
+    return ok(clone(invoice));
+  }
+
+  async listInsights(): Promise<Result<StockInsight[]>> {
+    const now = Date.now();
+    const windowMs = 30 * 24 * 60 * 60 * 1000;
+    const insights: StockInsight[] = this.state.products.map((product) => {
+      let revenuePaise = 0; let grossMarginPaise = 0; let qty30 = 0; let lastSoldAt: string | undefined;
+      for (const inv of this.state.invoices) {
+        const soldAt = new Date(inv.createdAt).getTime();
+        for (const item of inv.items) {
+          if (item.productId !== product.id) continue;
+          const gross = lineGrossPaise(item);
+          revenuePaise += gross;
+          grossMarginPaise += gross - Math.round(product.costPaise * item.qty);
+          if (now - soldAt <= windowMs && now - soldAt >= 0) qty30 += item.qty;
+          if (!lastSoldAt || inv.createdAt > lastSoldAt) lastSoldAt = inv.createdAt;
+        }
+      }
+      const velocityPerDay = qty30 / 30;
+      const daysLeft = velocityPerDay === 0 ? null : (product.stockQty <= 0 ? 0 : Math.floor(product.stockQty / velocityPerDay));
+      return { productId: product.id, revenuePaise, grossMarginPaise, daysLeft, ...(lastSoldAt ? { lastSoldAt } : {}) };
+    });
+    return ok(insights);
+  }
+
+  async getStoreSettings(): Promise<Result<StoreSettings>> {
+    if (!this.state.storeSettings) this.state.storeSettings = defaultStoreSettings();
+    return ok(clone(this.state.storeSettings));
+  }
+
+  async updateStoreSettings(input: {
+    shopName?: string; upiId?: string | null; phone?: string | null;
+    address?: string | null; gstin?: string | null;
+    hardware?: Partial<StoreSettingsHardware>;
+  }): Promise<Result<StoreSettings>> {
+    if (!this.state.storeSettings) this.state.storeSettings = defaultStoreSettings();
+    const cur = this.state.storeSettings;
+    if ('shopName' in input && input.shopName !== undefined && input.shopName.trim() === '') {
+      return err('invalid_amount', 'shopName must not be empty');
+    }
+    const nullable = (v: string | null | undefined, c: string | null): string | null =>
+      v === undefined ? c : (v === '' ? null : v);
+    if (input.hardware?.printerType !== undefined && !['none', 'bluetooth', 'usb'].includes(input.hardware.printerType)) {
+      return err('invalid_amount', 'printer_type must be one of none, bluetooth, usb');
+    }
+    if (input.hardware?.paperWidth !== undefined && input.hardware.paperWidth !== 58 && input.hardware.paperWidth !== 80) {
+      return err('invalid_amount', 'paper_width_mm must be 58 or 80');
+    }
+    const next: StoreSettings = {
+      id: cur.id,
+      shopName: input.shopName !== undefined ? input.shopName : cur.shopName,
+      upiId: nullable(input.upiId, cur.upiId),
+      phone: nullable(input.phone, cur.phone),
+      address: nullable(input.address, cur.address),
+      gstin: nullable(input.gstin, cur.gstin),
+      updatedAt: new Date().toISOString(),
+      hardware: { ...cur.hardware, ...(input.hardware ?? {}) },
+    };
+    this.state.storeSettings = next; this.save();
+    return ok(clone(next));
+  }
+
+  async bulkImportProducts(items: ImportProduct[]): Promise<Result<ImportResult>> {
+    if (items.length > MAX_IMPORT_ROWS) return err('max_products', 'Maximum import rows reached (1000)');
+    const gstPercents: number[] = [0, 5, 12, 18, 28];
+    const errors: ImportRowResult[] = [];
+    const valid: Array<{ index: number; item: ImportProduct }> = [];
+    items.forEach((item, index) => {
+      let message: string | null = null;
+      if (!item.name || item.name.trim() === '') message = 'name is required';
+      else if (!Number.isFinite(item.sellingPriceRupees) || item.sellingPriceRupees < 0) message = 'sellingPriceRupees must be finite and >= 0';
+      else if (!Number.isFinite(item.costPriceRupees) || item.costPriceRupees < 0) message = 'costPriceRupees must be finite and >= 0';
+      else if (!Number.isFinite(item.stockQty) || item.stockQty < 0) message = 'stockQty must be finite and >= 0';
+      else if (!['pcs', 'kg', 'g', 'ltr'].includes(item.unit)) message = 'unit must be one of pcs, kg, g, ltr';
+      else if (!gstPercents.includes(item.gstRatePercent)) message = 'gstRatePercent must be one of 0, 5, 12, 18, 28';
+      // b-03.1 D6: barcodes are non-unique; "" normalizes to NULL on insert.
+      if (message) errors.push({ index, valid: false, product: null, error: message });
+      else valid.push({ index, item });
+    });
+    if (this.state.products.length + valid.length > MAX_PRODUCTS) return err('max_products', 'Maximum products reached');
+    for (const { item } of valid) {
+      const unitPricePaise = Math.round(item.sellingPriceRupees * 100);
+      const costPaise = Math.round(item.costPriceRupees * 100);
+      const product: Product = {
+        id: uid('p'), name: item.name, sku: this.uniqueSku(item.name), unit: item.unit,
+        unitPricePaise, mrpPaise: unitPricePaise,
+        gstRateBps: (item.gstRatePercent * 100) as Product['gstRateBps'],
+        stockQty: item.stockQty, lowThreshold: 0, costPaise,
+        imagePath: null, barcode: normalizeBarcode(item.barcode),
+      };
+      this.state.products.push(product);
+      this.createInitialBatch(product);
+    }
+    this.save();
+    return ok({ imported: valid.length, errors });
+  }
+
+  async saveProductImage(productId: string, base64Webp: string): Promise<Result<string>> {
+    const product = this.state.products.find((p) => p.id === productId);
+    if (!product) return err('not_found', 'Product not found');
+    const raw = base64Webp.startsWith('data:') ? base64Webp.split(',').slice(1).join(',') : base64Webp;
+    const cleaned = raw.replace(/\s+/g, '');
+    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleaned) || cleaned.length % 4 !== 0) {
+      return err('invalid_amount', 'base64Webp is not valid base64');
+    }
+    const padding = cleaned.endsWith('==') ? 2 : cleaned.endsWith('=') ? 1 : 0;
+    const decodedBytes = Math.max(0, (cleaned.length / 4) * 3 - padding);
+    if (decodedBytes <= 0 || decodedBytes > MAX_IMAGE_SIZE_BYTES) {
+      return err('invalid_amount', 'image must be between 1 and 500000 bytes');
+    }
+    const stored = base64Webp.startsWith('data:') ? base64Webp : `data:image/webp;base64,${cleaned}`;
+    product.imagePath = stored;
+    this.save();
+    return ok(stored);
+  }
+
+  async listProductBatches(productId: string): Promise<Result<ProductBatch[]>> {
+    if (!this.state.products.some((p) => p.id === productId)) return err('not_found', 'Product not found');
+    const rows = this.state.batches
+      .filter((b) => b.productId === productId)
+      .sort((a, b) => (a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : a.batchCode < b.batchCode ? -1 : 1));
+    return ok(clone(rows));
+  }
+
+  async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
+    const trimmed = code.trim();
+    if (trimmed === '') return err('not_found', 'Scan code not found');
+    const batch = this.state.batches.find((b) => b.batchCode === trimmed);
+    if (batch) {
+      const product = this.state.products.find((p) => p.id === batch.productId);
+      if (product) {
+        return ok({ type: 'batch', productId: product.id, productName: product.name, sku: product.sku, batchId: batch.id, batchCode: batch.batchCode });
+      }
+    }
+    const bySku = this.state.products.find((p) => p.sku === trimmed);
+    if (bySku) {
+      return ok({ type: 'product', productId: bySku.id, productName: bySku.name, sku: bySku.sku, batchId: null, batchCode: null });
+    }
+    const byBarcode = this.state.products.filter((p) => p.barcode === trimmed);
+    if (byBarcode.length === 0) {
+      return ok({ type: 'not_found', code: trimmed });
+    }
+    if (byBarcode.length === 1) {
+      const product = byBarcode[0];
+      return ok({ type: 'product', productId: product.id, productName: product.name, sku: product.sku, batchId: null, batchCode: null });
+    }
+    return ok({
+      type: 'variant',
+      products: byBarcode.map((p) => ({
+        productId: p.id, productName: p.name, sku: p.sku, stockQty: p.stockQty,
+        unitPricePaise: p.unitPricePaise, unit: p.unit,
+      })),
+    });
+  }
+
+  async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
+    return ok(clone(MOCK_PRINTERS));
+  }
+
+  async printReceipt(invoiceId: string): Promise<Result<PrintResult>> {
+    const hw = this.state.storeSettings.hardware;
+    if (hw.printerType === 'none' || hw.printerAddress.trim() === '') {
+      return err('printer_not_configured', 'Printer not configured. Select a printer in Store Settings.');
+    }
+    if (!this.state.invoices.some((i) => i.id === invoiceId)) return err('not_found', 'Invoice not found');
+    return ok({ success: true });
+  }
+
+  async printTestReceipt(): Promise<Result<PrintResult>> {
+    const hw = this.state.storeSettings.hardware;
+    if (hw.printerType === 'none' || hw.printerAddress.trim() === '') {
+      return err('printer_not_configured', 'Printer not configured. Select a printer in Store Settings.');
+    }
+    return ok({ success: true });
+  }
+}
```

### §5 `apps/pos/src/App.tsx`
```diff
diff --git a/apps/pos/src/App.tsx b/apps/pos/src/App.tsx
new file mode 100644
index 00000000..e4c2ce33
--- /dev/null
+++ b/apps/pos/src/App.tsx
@@ -0,0 +1,1339 @@
+import { useCallback, useEffect, useMemo, useRef, useState } from "react";
+import { convertFileSrc } from "@tauri-apps/api/core";
+import { listen } from "@tauri-apps/api/event";
+import { scan, cancel, Format } from "@tauri-apps/plugin-barcode-scanner";
+import { AppShell } from "@astryxdesign/core/AppShell";
+import { TopNav, TopNavHeading } from "@astryxdesign/core/TopNav";
+import { ReceiptText, Package, ChartColumn, NotebookPen, Settings, ScanBarcode, ArrowRight, CirclePause, QrCode, Camera, FileJson, MessageCircle, Check } from "lucide-react";
+import { Thumbnail } from "@astryxdesign/core/Thumbnail";
+import { FileInput } from "@astryxdesign/core/FileInput";
+import { TextArea } from "@astryxdesign/core/TextArea";
+import { Collapsible } from "@astryxdesign/core/Collapsible";
+import QRCode from "qrcode";
+import { Heading, Text } from "@astryxdesign/core/Text";
+import { VStack } from "@astryxdesign/core/VStack";
+import { HStack } from "@astryxdesign/core/HStack";
+import { Grid } from "@astryxdesign/core/Grid";
+import { appCacheDir, join } from "@tauri-apps/api/path";
+import { Popover } from "@astryxdesign/core/Popover";
+import { shareFile } from "@choochmeque/tauri-plugin-sharekit-api";
+import { openUrl } from "@tauri-apps/plugin-opener";
+import { writeFile, BaseDirectory } from "@tauri-apps/plugin-fs";
+import { parseImportInput } from "./utils/importParser";
+import { useHidScanner } from "./utils/scannerHook";
+import { Button } from "@astryxdesign/core/Button";
+import { Badge } from "@astryxdesign/core/Badge";
+import { TextInput } from "@astryxdesign/core/TextInput";
+import { Selector } from "@astryxdesign/core/Selector";
+import { BottomSheet } from "@astryxdesign/core/BottomSheet";
+import { List, ListItem } from "@astryxdesign/core/List";
+import { Card } from "@astryxdesign/core/Card";
+import { Section } from "@astryxdesign/core/Section";
+import { Layout, LayoutContent, LayoutFooter } from "@astryxdesign/core/Layout";
+import { Table } from "@astryxdesign/core/Table";
+import { useMediaQuery } from "@astryxdesign/core/hooks";
+import {
+  getPosApi, previewInvoiceTotals, lineGrossPaise, generateSku,
+  type Product, type Customer, type CartItem, type HeldBill, type Invoice,
+  type StockInsight, type KhataEntry, type Unit, type PosApi, type Result,
+  type StoreSettings, type ProductBatch, type ImportProduct, type ImportResult,
+  type PrintResult, type PrinterInfo, type StoreSettingsHardware, type ScanVariantItem,
+} from "./services/posApi";
+
+// Bottom tab bar (b-03 D12/D13): 1-word labels, lucide icons, no truncation.
+const ROUTES = [
+  { path: "/bill", label: "Bill", Icon: ReceiptText },
+  { path: "/inventory", label: "Stock", Icon: Package },
+  { path: "/insights", label: "Stats", Icon: ChartColumn },
+  { path: "/customers", label: "Khata", Icon: NotebookPen },
+] as const;
+type RoutePath = (typeof ROUTES)[number]["path"];
+
+// Theme tokens (--size-element-*) set control height; stepper width needs
+// this single minWidth override to reach a 44px tap target (Decision D2).
+const TAP_WIDTH = { minWidth: "2.8rem" } as const;
+
+function fmt(paise: number): string {
+  return `₹${(paise / 100).toFixed(2)}`;
+}
+// Signed currency for round-off display (e.g. -₹0.50, ₹0.20).
+function fmtSigned(paise: number): string {
+  return `${paise < 0 ? "-" : ""}₹${(Math.abs(paise) / 100).toFixed(2)}`;
+}
+function routeFromPath(): RoutePath {
+  const p = window.location.pathname;
+  return ROUTES.some((r) => r.path === p) ? (p as RoutePath) : "/bill";
+}
+function stockBadge(p: Product): { label: string; variant: "success" | "warning" | "error" } {
+  if (p.stockQty <= 0) return { label: "Out", variant: "error" };
+  if (p.stockQty <= p.lowThreshold) return { label: "Low", variant: "warning" };
+  return { label: "OK", variant: "success" };
+}
+function stepFor(unit: Unit): number { return unit === "g" ? 100 : 1; }
+function parseRupeesToPaise(v: string): number { return Math.round(Number(v) * 100); }
+
+// Product image sources: data URLs (mock/web) pass through; absolute Tauri
+// paths load via the assetProtocol scope ($APPDATA/product_images/**).
+function productImageSrc(product: Product): string | undefined {
+  const path = product.imagePath;
+  if (!path) return undefined;
+  if (path.startsWith("data:")) return path;
+  if (path.startsWith("/")) return convertFileSrc(path);
+  return undefined;
+}
+
+function buildUpiUri(upiId: string, shopName: string, totalPaise: number, note: string): string {
+  const am = (totalPaise / 100).toFixed(2);
+  return `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(shopName)}&am=${am}&cu=INR&tn=${encodeURIComponent(note)}`;
+}
+
+function UpiQrImage({ uri }: { uri: string }) {
+  const [dataUrl, setDataUrl] = useState("");
+  useEffect(() => {
+    let cancelled = false;
+    void QRCode.toDataURL(uri, { margin: 1, width: 256 })
+      .then((u) => { if (!cancelled) setDataUrl(u); })
+      .catch(() => { if (!cancelled) setDataUrl(""); });
+    return () => { cancelled = true; };
+  }, [uri]);
+  if (!dataUrl) return null;
+  return (
+    <VStack gap={1} align="center">
+      <Thumbnail src={dataUrl} alt="UPI QR code" label="UPI QR code" style={{ width: "10rem", height: "10rem" }} />
+      <Text type="code" hasTabularNumbers>{uri}</Text>
+    </VStack>
+  );
+}
+
+function buildReceiptText(invoice: Invoice, products: Product[], shopName: string): string {
+  const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
+  const lines = [
+    shopName,
+    `Invoice ${invoice.invoiceNo}`,
+    ...invoice.items.map((item) => `${nameOf(item.productId)} x${item.qty} ${fmt(lineGrossPaise(item))}`),
+    `Subtotal ${fmt(invoice.subtotalPaise)}`,
+    `CGST ${fmt(invoice.cgstPaise)}`,
+    `SGST ${fmt(invoice.sgstPaise)}`,
+    `Discount ${fmt(invoice.discountPaise)}`,
+    `Round-off ${fmtSigned(invoice.roundOffPaise)}`,
+    `Total ${fmt(invoice.totalPaise)}`,
+    `Payment ${invoice.paymentMode}`,
+  ];
+  return lines.join("\n");
+}
+
+async function renderReceiptPng(invoice: Invoice, products: Product[], shopName: string): Promise<string> {
+  const text = buildReceiptText(invoice, products, shopName);
+  const lines = text.split("\n");
+  const canvas = document.createElement("canvas");
+  canvas.width = 640;
+  canvas.height = Math.max(480, 80 + lines.length * 36);
+  const ctx = canvas.getContext("2d");
+  if (!ctx) throw new Error("Canvas unavailable");
+  ctx.fillStyle = "white";
+  ctx.fillRect(0, 0, canvas.width, canvas.height);
+  ctx.fillStyle = "black";
+  ctx.font = "28px monospace";
+  lines.forEach((line, i) => ctx.fillText(line, 32, 56 + i * 36));
+  return canvas.toDataURL("image/png");
+}
+
+// 256x256 WebP via canvas center-crop resize (b-03 D5).
+async function resizeImageToWebp(file: File): Promise<string> {
+  const url = URL.createObjectURL(file);
+  try {
+    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
+      const i = new Image();
+      i.onload = () => resolve(i);
+      i.onerror = () => reject(new Error("Could not read image"));
+      i.src = url;
+    });
+    const canvas = document.createElement("canvas");
+    canvas.width = 256; canvas.height = 256;
+    const ctx = canvas.getContext("2d");
+    if (!ctx) throw new Error("Canvas unavailable");
+    const scale = Math.max(256 / img.width, 256 / img.height);
+    const w = img.width * scale; const h = img.height * scale;
+    ctx.drawImage(img, (256 - w) / 2, (256 - h) / 2, w, h);
+    return canvas.toDataURL("image/webp", 0.85);
+  } finally {
+    URL.revokeObjectURL(url);
+  }
+}
+
+const IMPORT_AI_PROMPT = `You are given a kirana shop stock list. Reply with ONLY a JSON array (no prose) of objects with these fields:
+name (string), sellingPriceRupees (number, decimal rupees), costPriceRupees (number),
+stockQty (number), unit ("pcs"|"kg"|"g"|"ltr"), gstRatePercent (0|5|12|18|28), barcode (string|null).
+Example: [{"name":"Tata Salt 1kg","sellingPriceRupees":28,"costPriceRupees":24,"stockQty":50,"unit":"pcs","gstRatePercent":0,"barcode":"890100100001"}]`;
+
+function Feedback({ message, isError }: { message: string; isError?: boolean }) {
+  if (!message) return null;
+  return <Badge label={message} variant={isError ? "error" : "success"} />;
+}
+
+export function App() {
+  const api = useMemo<PosApi>(() => getPosApi(), []);
+  const [route, setRoute] = useState<RoutePath>(() => routeFromPath());
+  const [products, setProducts] = useState<Product[]>([]);
+  const [customers, setCustomers] = useState<Customer[]>([]);
+  const [cart, setCart] = useState<CartItem[]>([]);
+  const [heldBills, setHeldBills] = useState<HeldBill[]>([]);
+  const [insights, setInsights] = useState<StockInsight[]>([]);
+  const [globalError, setGlobalError] = useState("");
+  const [lastInvoice, setLastInvoice] = useState<Invoice | null>(null);
+  const [checkoutOpen, setCheckoutOpen] = useState(false);
+  const [settingsOpen, setSettingsOpen] = useState(false);
+  const [storeSettings, setStoreSettings] = useState<StoreSettings | null>(null);
+  const isMobile = useMediaQuery("(max-width: 47.99em)");
+
+  const refresh = useCallback(async () => {
+    const [p, c, cartRes, held, ins, settings] = await Promise.all([
+      api.listProducts(), api.listCustomers(), api.listCart(), api.listHeldBills(), api.listInsights(),
+      api.getStoreSettings(),
+    ]);
+    if (p.ok) setProducts(p.value); else setGlobalError(p.error.message);
+    if (c.ok) setCustomers(c.value);
+    if (cartRes.ok) setCart(cartRes.value);
+    if (held.ok) setHeldBills(held.value);
+    if (ins.ok) setInsights(ins.value);
+    if (settings.ok) setStoreSettings(settings.value);
+  }, [api]);
+
+  useEffect(() => { void refresh(); }, [refresh, route]);
+
+  // Auto-print result listener hoisted to the top-level App shell (D17):
+  // CheckoutSheet unmounts on close, so the listener must live here.
+  useEffect(() => {
+    let cancelled = false;
+    let unlisten: (() => void) | undefined;
+    listen<PrintResult>('printer:auto-print-result', (event) => {
+      if (!event.payload.success) {
+        setGlobalError(`Print failed: ${event.payload.message ?? 'Printer offline'}`);
+      }
+    }).then((fn) => {
+      if (cancelled) fn();
+      else unlisten = fn;
+    }).catch(() => { /* non-Tauri (mock/web) */ });
+    return () => {
+      cancelled = true;
+      unlisten?.();
+    };
+  }, []);
+
+  useEffect(() => {
+    const onPop = () => setRoute(routeFromPath());
+    window.addEventListener("popstate", onPop);
+    return () => window.removeEventListener("popstate", onPop);
+  }, []);
+
+  const navigate = useCallback((path: RoutePath) => (e?: { preventDefault?: () => void }) => {
+    e?.preventDefault?.();
+    window.history.pushState(null, "", path);
+    setRoute(path);
+  }, []);
+
+  const totals = previewInvoiceTotals(cart, products);
+  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
+  const shopName = storeSettings?.shopName ?? "Hal-Khata";
+
+  return (
+    <AppShell
+      contentPadding={4}
+      topNav={
+        <TopNav
+          label="Main"
+          heading={<TopNavHeading heading={shopName} />}
+          endContent={
+            <Button
+              label="Store settings"
+              isIconOnly
+              size="lg"
+              variant="ghost"
+              icon={<Settings size={22} />}
+              onClick={() => setSettingsOpen(true)}
+            />
+          }
+        />
+      }
+    >
+      <Layout
+        height="fill"
+        footer={
+          <LayoutFooter hasDivider padding={2} label="Bottom bar">
+            <VStack gap={2}>
+              {route === "/bill" && (
+                <HStack gap={3} vAlign="center" justify="between">
+                  <Text type="large" weight="bold" hasTabularNumbers>
+                    {`${fmt(totals.totalPaise)} • ${cartCount} item${cartCount === 1 ? "" : "s"}`}
+                  </Text>
+                  <Button label="Checkout" variant="primary" size="lg" isDisabled={cart.length === 0} onClick={() => setCheckoutOpen(true)} />
+                </HStack>
+              )}
+              <Grid columns={4} gap={0} width="100%" aria-label="Primary navigation">
+                {ROUTES.map((r) => (
+                  <Button
+                    key={r.path}
+                    label={r.label}
+                    size="lg"
+                    variant={route === r.path ? "primary" : "ghost"}
+                    icon={<r.Icon size={20} />}
+                    width="100%"
+                    onClick={() => navigate(r.path)()}
+                  />
+                ))}
+              </Grid>
+            </VStack>
+          </LayoutFooter>
+        }
+      >
+        <LayoutContent>
+          <VStack gap={4}>
+            <Feedback message={globalError} isError />
+            {route === "/bill" && (
+              <BillScreen api={api} products={products} cart={cart} heldBills={heldBills} customers={customers}
+                refresh={refresh} lastInvoice={lastInvoice} storeSettings={storeSettings}
+                onCheckout={() => setCheckoutOpen(true)}
+                onNewBill={() => setLastInvoice(null)}
+                settingsOpen={settingsOpen} checkoutOpen={checkoutOpen} isMobile={isMobile} />
+            )}
+            {route === "/inventory" && (
+              <InventoryScreen api={api} products={products} refresh={refresh} isMobile={isMobile} />
+            )}
+            {route === "/insights" && (
+              <InsightsScreen products={products} insights={insights} />
+            )}
+            {route === "/customers" && (
+              <CustomersScreen api={api} customers={customers} refresh={refresh} />
+            )}
+          </VStack>
+        </LayoutContent>
+      </Layout>
+      <CheckoutSheet
+        api={api} products={products} cart={cart} customers={customers} storeSettings={storeSettings}
+        onOpenSettings={() => { setCheckoutOpen(false); setSettingsOpen(true); }}
+        isOpen={checkoutOpen} onOpenChange={setCheckoutOpen}
+        onSuccess={(inv) => { setLastInvoice(inv); void refresh(); }}
+      />
+      <StoreSettingsSheet
+        api={api} settings={storeSettings}
+        isOpen={settingsOpen} onOpenChange={setSettingsOpen}
+        onSaved={() => void refresh()} isMobile={isMobile}
+      />
+    </AppShell>
+  );
+}
+
+function useAction() {
+  const [error, setError] = useState("");
+  const [notice, setNotice] = useState("");
+  const run = useCallback(async <T,>(action: () => Promise<Result<T>>, success?: string): Promise<Result<T> | null> => {
+    const res = await action();
+    if (res.ok) { setError(""); if (success) setNotice(success); return res; }
+    setNotice(""); setError(res.error.message); return res;
+  }, []);
+  return { error, notice, setError, setNotice, run };
+}
+
+function Receipt({ invoice, products, storeSettings, onNewBill }: {
+  invoice: Invoice; products: Product[]; storeSettings?: StoreSettings | null;
+  onNewBill?: () => void;
+}) {
+  const nameOf = (id: string) => products.find((p) => p.id === id)?.name ?? id;
+  const shopName = storeSettings?.shopName ?? "Hal-Khata";
+  const [receiptPng, setReceiptPng] = useState("");
+
+  const shareOnWhatsApp = async () => {
+    const pngDataUrl = await renderReceiptPng(invoice, products, shopName).catch(() => "");
+    if (!pngDataUrl) return;
+    setReceiptPng(pngDataUrl);
+    const text = buildReceiptText(invoice, products, shopName);
+    const fileName = `receipt-${invoice.invoiceNo}.png`;
+
+    // 1. Write PNG bytes to a real cache file (required for sharekit on Android).
+    let tempFilePath: string | null = null;
+    try {
+      const base64 = pngDataUrl.split(",")[1] || pngDataUrl;
+      const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
+      await writeFile(fileName, bytes, { baseDir: BaseDirectory.Cache });
+      const cacheDir = await appCacheDir();
+      tempFilePath = await join(cacheDir, fileName);
+    } catch { /* fall through to wa.me */ }
+
+    // 2. Native share via tauri-plugin-sharekit (real file path).
+    if (tempFilePath) {
+      try {
+        await shareFile(`file://${tempFilePath}`, { mimeType: "image/png", title: text });
+        return; // Success on device
+      } catch { /* fall through to wa.me */ }
+    }
+
+    // 3. Fallback: wa.me via tauri-plugin-opener openUrl.
+    try {
+      await openUrl(`https://wa.me/?text=${encodeURIComponent(text)}`);
+      return;
+    } catch { /* fall through to browser */ }
+
+    // 4. Last resort (mock/web): download PNG + window.open wa.me.
+    const a = document.createElement("a");
+    a.href = pngDataUrl;
+    a.download = fileName;
+    document.body.appendChild(a);
+    a.click();
+    a.remove();
+    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
+  };
+
+  return (
+    <Card padding={3}>
+      <VStack gap={1}>
+        <Heading level={3} id="receipt-heading" tabIndex={-1}>58mm Thermal Receipt</Heading>
+        <Badge label="Paid" variant="success" />
+        <Text type="code" display="block">{`Invoice ${invoice.invoiceNo}`}</Text>
+        <Text type="body" display="block">{shopName}</Text>
+        {invoice.items.map((item) => (
+          <Text key={item.productId} type="code" display="block">
+            {`${nameOf(item.productId)} x${item.qty}  ${fmt(lineGrossPaise(item))}`}
+          </Text>
+        ))}
+        <Text type="code" display="block" justify="end">{`Subtotal  ${fmt(invoice.subtotalPaise)}`}</Text>
+        <Text type="code" display="block" justify="end">{`CGST  ${fmt(invoice.cgstPaise)}`}</Text>
+        <Text type="code" display="block" justify="end">{`SGST  ${fmt(invoice.sgstPaise)}`}</Text>
+        <Text type="code" display="block" justify="end">{`Discount  ${fmt(invoice.discountPaise)}`}</Text>
+        <Text type="code" display="block" justify="end">{`Round-off  ${fmtSigned(invoice.roundOffPaise)}`}</Text>
+        <Text type="code" display="block" justify="end" weight="bold">{`Total  ${fmt(invoice.totalPaise)}`}</Text>
+        <Text type="code" display="block" justify="end">{`Payment  ${invoice.paymentMode}`}</Text>
+        {invoice.paymentMode === "upi" && storeSettings?.upiId && (
+          <UpiQrImage uri={buildUpiUri(storeSettings.upiId, shopName, invoice.totalPaise, invoice.invoiceNo)} />
+        )}
+        {receiptPng && (
+          <Thumbnail src={receiptPng} alt="Receipt PNG" label="Receipt PNG" style={{ width: "10rem", height: "10rem" }} />
+        )}
+        <HStack gap={2} wrap="wrap">
+          <Button label="Share on WhatsApp" variant="secondary" size="lg"
+            icon={<MessageCircle size={20} />} onClick={() => void shareOnWhatsApp()} />
+          {onNewBill && (
+            <Button label="New Bill" variant="primary" size="lg" icon={<Check size={20} />} onClick={onNewBill} />
+          )}
+        </HStack>
+      </VStack>
+    </Card>
+  );
+}
+
+function StoreSettingsSheet({ api, settings, isOpen, onOpenChange, onSaved, isMobile }: {
+  api: PosApi; settings: StoreSettings | null;
+  isOpen: boolean; onOpenChange: (open: boolean) => void; onSaved: () => void;
+  isMobile: boolean;
+}) {
+  const [shopName, setShopName] = useState("");
+  const [upiId, setUpiId] = useState("");
+  const [phone, setPhone] = useState("");
+  const [address, setAddress] = useState("");
+  const [gstin, setGstin] = useState("");
+  const [hardware, setHardware] = useState<StoreSettingsHardware>({
+    printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false,
+  });
+  const [printers, setPrinters] = useState<readonly PrinterInfo[]>([]);
+  const [scannerTestValue, setScannerTestValue] = useState("");
+  const { error, notice, setError, run } = useAction();
+
+  // Rules of Hooks: unconditional, top-level call; `enabled` gates the listener.
+  useHidScanner({
+    enabled: isOpen && !isMobile,
+    onScan: (code) => setScannerTestValue(code),
+  });
+
+  useEffect(() => {
+    if (isOpen && settings) {
+      setShopName(settings.shopName);
+      setUpiId(settings.upiId ?? "");
+      setPhone(settings.phone ?? "");
+      setAddress(settings.address ?? "");
+      setGstin(settings.gstin ?? "");
+      setHardware(settings.hardware);
+      setError("");
+    }
+  }, [isOpen, settings, setError]);
+
+  const refreshPrinters = async () => {
+    const res = await api.listPrinters();
+    if (res.ok) setPrinters(res.value); else setError(res.error.message);
+  };
+
+  const upiReady = upiId.trim() !== "";
+
+  return (
+    <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Store Settings" padding={4} height="tall">
+      <VStack gap={3}>
+        <Heading level={2}>Store Settings</Heading>
+        <Feedback message={error} isError />
+        <Feedback message={notice} />
+        <TextInput label="Shop name" value={shopName} onChange={(v) => setShopName(v)} />
+        <TextInput label="UPI ID (VPA)" placeholder="shop@okbank" value={upiId} onChange={(v) => setUpiId(v)} />
+        <Badge
+          label={upiReady ? "Dynamic UPI QR active" : "UPI QR needs setup"}
+          variant={upiReady ? "success" : "warning"}
+        />
+        <TextInput label="Phone" value={phone} onChange={(v) => setPhone(v)} />
+        <TextInput label="Address" value={address} onChange={(v) => setAddress(v)} />
+        <TextInput label="GSTIN" value={gstin} onChange={(v) => setGstin(v)} />
+        <Section>
+          <VStack gap={3}>
+            <Heading level={2}>Counter Hardware</Heading>
+            <Selector
+              label="Paper Width"
+              options={[
+                { value: "58", label: "58mm (32 chars)" },
+                { value: "80", label: "80mm (48 chars)" },
+              ]}
+              value={String(hardware.paperWidth)}
+              onChange={(v) => setHardware({ ...hardware, paperWidth: v === "80" ? 80 : 58 })}
+            />
+            <HStack gap={2} wrap="wrap" vAlign="center">
+              <Text type="label">Printer</Text>
+              <Button label="Scan / Refresh Printers" size="lg" variant="secondary" onClick={() => void refreshPrinters()} />
+            </HStack>
+            {printers.length === 0 && (
+              <Text type="body" color="secondary">No printers found. Pair a Bluetooth printer (Android) or connect a USB printer (Desktop).</Text>
+            )}
+            <List hasDividers>
+              {printers.map((p) => (
+                <ListItem key={p.id} label={p.name}
+                  description={`${p.type === 'bluetooth' ? 'Bluetooth' : 'USB'} • ${p.address} • ${p.paperWidth}mm`}
+                  endContent={
+                    <Button
+                      label={hardware.printerAddress === p.address ? `Selected ${p.name}` : `Select ${p.name}`}
+                      size="lg"
+                      variant={hardware.printerAddress === p.address ? 'primary' : 'secondary'}
+                      onClick={() => setHardware({
+                        ...hardware, printerType: p.type, printerAddress: p.address, printerName: p.name,
+                      })}
+                    />
+                  } />
+              ))}
+            </List>
+            <Button label="Save & Test Print" size="lg" variant="primary" onClick={async () => {
+              const saved = await run(() => api.updateStoreSettings({ hardware }), "Settings saved");
+              if (saved?.ok) {
+                onSaved();
+                const test = await api.printTestReceipt();
+                if (!test.ok) setError(test.error.message);
+                else if (!test.value.success) setError(test.value.message ?? "Test print failed");
+                else setError("");
+              }
+            }} />
+            <HStack gap={2} vAlign="center" wrap="wrap">
+              <Text type="label">Auto-Print on Checkout</Text>
+              <Button
+                label={hardware.autoPrint ? "Auto-Print ON" : "Auto-Print OFF"}
+                variant={hardware.autoPrint ? 'primary' : 'ghost'}
+                size="lg"
+                onClick={() => setHardware({ ...hardware, autoPrint: !hardware.autoPrint })}
+              />
+            </HStack>
+            <VStack gap={1}>
+              <Text type="label">Desktop Scanner Test</Text>
+              <TextInput label="Scan a barcode" value={scannerTestValue} onChange={setScannerTestValue} isReadOnly />
+              <Text type="body" color="secondary">
+                {scannerTestValue ? `Last scan OK: ${scannerTestValue}` : "Waiting for scan..."}
+              </Text>
+            </VStack>
+          </VStack>
+        </Section>
+        <Button label="Save settings" variant="primary" size="lg" onClick={async () => {
+          const res = await run(() => api.updateStoreSettings({
+            shopName, upiId: upiId.trim(), phone: phone.trim(), address: address.trim(), gstin: gstin.trim(), hardware,
+          }), "Settings saved");
+          if (res?.ok) { onSaved(); onOpenChange(false); }
+        }} />
+      </VStack>
+    </BottomSheet>
+  );
+}
+
+function BillScreen({ api, products, cart, heldBills, customers, refresh, lastInvoice, storeSettings, onCheckout, onNewBill, settingsOpen, checkoutOpen, isMobile }: {
+  api: PosApi; products: Product[]; cart: CartItem[]; heldBills: HeldBill[];
+  customers: Customer[]; refresh: () => Promise<void>; lastInvoice: Invoice | null;
+  storeSettings?: StoreSettings | null; onCheckout: () => void; onNewBill?: () => void;
+  settingsOpen: boolean; checkoutOpen: boolean; isMobile: boolean;
+}) {
+  const [query, setQuery] = useState("");
+  const [searchDismissed, setSearchDismissed] = useState(false);
+  const [isScanning, setIsScanning] = useState(false);
+  const [variantModalOpenState, setVariantModalOpen] = useState(false);
+  const [variantProducts, setVariantProducts] = useState<readonly ScanVariantItem[]>([]);
+  const { error, notice, setError, run } = useAction();
+  const searchRef = useRef<HTMLInputElement | null>(null);
+  const productById = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
+  const results = products.filter((p) =>
+    p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
+  const totals = previewInvoiceTotals(cart, products);
+
+  const addAndRefocus = async (productId: string, batchId?: string | null) => {
+    const res = await run(() => api.addToCart(productId, 1, batchId));
+    if (res?.ok) {
+      setQuery("");
+      await refresh();
+      searchRef.current?.focus();
+    }
+  };
+
+  const handleScan = async (code: string) => {
+    const res = await api.resolveScanCode(code);
+    if (!res.ok) { setError(res.error.message); return; }
+    setError("");
+    switch (res.value.type) {
+      case 'batch':
+        await addAndRefocus(res.value.productId, res.value.batchId);
+        break;
+      case 'product':
+        await addAndRefocus(res.value.productId);
+        break;
+      case 'variant':
+        setVariantProducts(res.value.products);
+        setVariantModalOpen(true);
+        break;
+      case 'not_found':
+        setError(`No item found for code ${res.value.code}`);
+        break;
+    }
+  };
+
+  // HID wedge is gated OFF whenever any sheet/modal is open (D16).
+  useHidScanner({
+    enabled: !isMobile && !settingsOpen && !variantModalOpenState && !checkoutOpen,
+    minBurstChars: 4,
+    maxInterKeystrokeMs: 45,
+    onScan: (code) => { void handleScan(code); },
+  });
+
+  const startMobileScan = async () => {
+    // Desktop: HID wedge is primary; the button resolves the typed code
+    // (preserves the typed-search scan path). Non-Tauri (mock/web) also
+    // falls back to the typed code since no camera plugin is available.
+    const inTauri = typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
+    if (!isMobile || !inTauri) {
+      await scanCode();
+      return;
+    }
+    setIsScanning(true);
+    document.documentElement.classList.add('scanning');
+    document.body.classList.add('scanning');
+    try {
+      const result = await scan({
+        windowed: true,
+        formats: [Format.QRCode, Format.EAN13, Format.EAN8, Format.Code128, Format.UPC_A],
+      });
+      if (result?.content) await handleScan(result.content);
+    } catch (err: unknown) {
+      const msg = err instanceof Error ? err.message : String(err);
+      if (!msg.toLowerCase().includes('cancel')) setError("Failed to scan barcode");
+    } finally {
+      document.documentElement.classList.remove('scanning');
+      document.body.classList.remove('scanning');
+      setIsScanning(false);
+    }
+  };
+
+  const stopMobileScan = async () => {
+    try { await cancel(); }
+    catch { /* already closed */ }
+    finally {
+      document.documentElement.classList.remove('scanning');
+      document.body.classList.remove('scanning');
+      setIsScanning(false);
+    }
+  };
+
+  // Scan: resolve typed/scanned code (batch QR, factory barcode, or SKU);
+  // with an empty query, simulate a scan of the first search result.
+  const scanCode = async () => {
+    const code = query.trim();
+    if (code !== "") {
+      await handleScan(code);
+      return;
+    }
+    const first = results[0] ?? products[0];
+    if (first) void addAndRefocus(first.id);
+  };
+
+  const nextHoldLabel = () => {
+    let n = heldBills.length + 1;
+    let label = `Held ${n}`;
+    while (heldBills.some((b) => b.label === label)) { n += 1; label = `Held ${n}`; }
+    return label;
+  };
+
+  const changeQty = async (item: CartItem, delta: number) => {
+    const product = productById.get(item.productId);
+    const step = product ? stepFor(product.unit) : 1;
+    const next = Math.round((item.qty + delta * step) * 1000) / 1000;
+    if (next <= 0) { await run(() => api.removeCartItem(item.productId)); }
+    else { await run(() => api.updateCartItem(item.productId, next)); }
+    await refresh();
+  };
+
+  return (
+    <VStack gap={4}>
+      <Heading level={1}>Billing</Heading>
+      <Feedback message={error} isError />
+      <Feedback message={notice} />
+      {lastInvoice && (
+        <Receipt invoice={lastInvoice} products={products} storeSettings={storeSettings}
+          onNewBill={() => { setQuery(""); onNewBill?.(); }} />
+      )}
+      <Section>
+        <VStack gap={3}>
+          <HStack gap={2} vAlign="center" wrap="wrap">
+            <Popover
+              label="Product search results"
+              placement="below"
+              alignment="start"
+              hasLightDismiss
+              hasEscapeDismiss
+              hasCloseButton={false}
+              hasAutoFocus={false}
+              width="auto"
+              padding={2}
+              isOpen={query.trim() !== "" && results.length > 0 && !searchDismissed}
+              onOpenChange={(o) => setSearchDismissed(!o)}
+              content={
+                <VStack gap={1} width="auto">
+                  <List hasDividers>
+                    {results.slice(0, 4).map((p) => (
+                      <ListItem key={p.id} label={p.name} data-testid="autocomplete-row"
+                        description={<Text type="supporting" hasTabularNumbers>{`${p.sku} • ${fmt(p.unitPricePaise)} / ${p.unit} • Stock ${p.stockQty}`}</Text>}
+                        startContent={
+                          <Thumbnail
+                            src={productImageSrc(p)}
+                            alt={`${p.name} photo`} label={p.name} style={{ width: "2.8rem", height: "2.8rem" }}
+                          />
+                        }
+                        endContent={<Button label={`Add ${p.name}`} size="lg" variant="secondary" onClick={() => void addAndRefocus(p.id)}>+ Add</Button>} />
+                    ))}
+                  </List>
+                  <Text type="supporting" color="secondary">{`Showing top ${Math.min(4, results.length)} of ${results.length} — type to narrow`}</Text>
+                </VStack>
+              }
+            >
+              <TextInput label="Search products" placeholder="Search name or SKU" value={query} hasAutoFocus
+                onChange={(v) => { setQuery(v); setSearchDismissed(false); }} ref={searchRef} />
+            </Popover>
+            <Button label="Scan barcode" variant="ghost" size="lg" isIconOnly
+              icon={<ScanBarcode size={20} />} onClick={() => { void startMobileScan(); }} />
+            <Button label="Charge" variant="primary" size="lg" isDisabled={cart.length === 0}
+              icon={<ArrowRight size={20} />} onClick={onCheckout} />
+          </HStack>
+        </VStack>
+      </Section>
+      <Section>
+        <VStack gap={3}>
+          <Heading level={2}>Cart</Heading>
+          {cart.length === 0 && <Text type="body" color="secondary">Cart is empty. Tap Add on a product to start a bill.</Text>}
+          <List hasDividers>
+            {cart.map((item) => {
+              const p = productById.get(item.productId);
+              return (
+                <ListItem key={item.productId}
+                  label={p?.name ?? item.productId}
+                  description={`${item.qty} ${p?.unit ?? ""} • ${fmt(lineGrossPaise(item))}`}
+                  endContent={
+                    <HStack gap={1} vAlign="center">
+                      <Button label={`Decrease quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, -1)}>−</Button>
+                      <Text type="label" hasTabularNumbers>{String(item.qty)}</Text>
+                      <Button label={`Increase quantity of ${p?.name ?? item.productId}`} size="lg" style={TAP_WIDTH} onClick={() => void changeQty(item, 1)}>+</Button>
+                      <Button label={`Remove ${p?.name ?? item.productId}`} size="lg" variant="destructive" onClick={async () => { await run(() => api.removeCartItem(item.productId)); await refresh(); }}>Remove</Button>
+                    </HStack>
+                  } />
+              );
+            })}
+          </List>
+          <Text type="large" weight="bold" hasTabularNumbers>{`Total ${fmt(totals.totalPaise)}`}</Text>
+        </VStack>
+      </Section>
+      <Section>
+        <VStack gap={3}>
+          <Heading level={2}>{`Held Bills (${heldBills.length}/3)`}</Heading>
+          <HStack gap={2} wrap="wrap" aria-label="Held bills">
+            <Button label="Active bill" size="lg" variant="primary">Active</Button>
+            {heldBills.map((b) => (
+              <Button key={b.id} label={`Switch to held bill ${b.label}`} size="lg" variant="secondary"
+                icon={<CirclePause size={18} />}
+                onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>
+                {`Held ${b.label}`}
+              </Button>
+            ))}
+            <Button label="Hold bill" size="lg" variant="ghost" icon={<CirclePause size={18} />}
+              onClick={async () => {
+                const res = await run(() => api.holdBill(nextHoldLabel()), "Bill held");
+                if (res?.ok) await refresh();
+              }}>
+              + Hold
+            </Button>
+          </HStack>
+          <List hasDividers>
+            {heldBills.map((b) => (
+              <ListItem key={b.id} label={b.label}
+                description={`${b.items.length} lines • ${customers.find((c) => c.id === b.customerId)?.name ?? "Walk-in"}`}
+                endContent={
+                  <HStack gap={1} vAlign="center">
+                    <Badge label="Held" variant="warning" />
+                    <Button label={`Recall ${b.label}`} size="lg" onClick={async () => { await run(() => api.recallHeldBill(b.id), "Bill recalled"); await refresh(); }}>Recall</Button>
+                    <Button label={`Delete held bill ${b.label}`} size="lg" variant="destructive" onClick={async () => { await run(() => api.deleteHeldBill(b.id)); await refresh(); }}>Delete</Button>
+                  </HStack>
+                } />
+            ))}
+          </List>
+        </VStack>
+      </Section>
+      {isMobile && isScanning && (
+        <VStack gap={3} padding={4} width="100%" height="100%"
+          style={{ position: 'fixed', inset: 0, zIndex: 1000, alignItems: 'center', justifyContent: 'center' }}>
+          <Heading level={3}>Scanning</Heading>
+          <Text type="body" color="secondary">Point the camera at a barcode or QR code</Text>
+          <Button label="Cancel Scan" variant="secondary" size="lg" onClick={() => { void stopMobileScan(); }} />
+        </VStack>
+      )}
+      <BottomSheet isOpen={variantModalOpenState} onOpenChange={setVariantModalOpen}
+        label="Select Variant" padding={4}>
+        <VStack gap={2}>
+          <Heading level={2}>Select Variant</Heading>
+          <Text type="body" color="secondary">Tap the correct variant to add to cart</Text>
+          <List hasDividers>
+            {variantProducts.map((p) => (
+              <ListItem key={p.productId} label={p.productName}
+                description={`${p.sku} • Stock ${p.stockQty} ${p.unit} • ${fmt(p.unitPricePaise)}`}
+                endContent={
+                  <Button label={`Add ${p.productName}`} size="lg"
+                    onClick={() => { setVariantModalOpen(false); void addAndRefocus(p.productId); }} />
+                } />
+            ))}
+          </List>
+        </VStack>
+      </BottomSheet>
+    </VStack>
+  );
+}
+
+function CheckoutSheet({ api, products, cart, customers, storeSettings, onOpenSettings, isOpen, onOpenChange, onSuccess }: {
+  api: PosApi; products: Product[]; cart: CartItem[]; customers: Customer[]; storeSettings?: StoreSettings | null;
+  onOpenSettings?: () => void;
+  isOpen: boolean; onOpenChange: (open: boolean) => void; onSuccess: (inv: Invoice) => void;
+}) {
+  const [mode, setMode] = useState<Invoice["paymentMode"]>("cash");
+  const [customerId, setCustomerId] = useState<string | null>(null);
+  const [discount, setDiscount] = useState("");
+  const [roundOff, setRoundOff] = useState("");
+  const { error, setError, run } = useAction();
+  const discountPaise = discount.trim() === "" ? 0 : parseRupeesToPaise(discount);
+  const roundOffPaise = roundOff.trim() === "" ? 0 : parseRupeesToPaise(roundOff);
+  const totals = previewInvoiceTotals(cart, products, Number.isSafeInteger(discountPaise) ? discountPaise : 0, Number.isSafeInteger(roundOffPaise) ? roundOffPaise : 0);
+
+  const confirm = async () => {
+    setError("");
+    const res = await run(() => api.checkout({
+      paymentMode: mode, discountPaise, roundOffPaise,
+      ...(customerId ? { customerId } : {}),
+    }));
+    if (res?.ok) {
+      onSuccess(res.value);
+      onOpenChange(false);
+      // Auto-scroll to receipt after state update (immediate confirmation).
+      // Decision Option B: poll briefly (bounded: MAX_ATTEMPTS x 50ms) only
+      // until the heading holds focus stably after the sheet closes, and
+      // cancel IMMEDIATELY on any user pointer/key interaction so focus is
+      // never stolen from e.g. Share on WhatsApp / New Bill taps within 1s.
+      // #receipt-heading has tabIndex={-1} so .focus() works once mounted.
+      const MAX_ATTEMPTS = 20;
+      const STABLE_FOCUS_TICKS = 6;
+      let attempts = 0;
+      let scrolled = false;
+      let stableFocusTicks = 0;
+      let cancelled = false;
+      let timer: ReturnType<typeof setTimeout> | null = null;
+      const stopScroll = () => {
+        cancelled = true;
+        if (timer !== null) clearTimeout(timer);
+        window.removeEventListener("pointerdown", stopScroll);
+        window.removeEventListener("keydown", stopScroll);
+      };
+      window.addEventListener("pointerdown", stopScroll);
+      window.addEventListener("keydown", stopScroll);
+      const tryScroll = () => {
+        if (cancelled) return;
+        const el = document.getElementById("receipt-heading");
+        if (el) {
+          if (document.activeElement === el) {
+            stableFocusTicks += 1;
+            if (stableFocusTicks >= STABLE_FOCUS_TICKS) { stopScroll(); return; }
+          } else {
+            stableFocusTicks = 0;
+          }
+          if (!scrolled) {
+            el.scrollIntoView({ behavior: "smooth", block: "start" });
+            scrolled = true;
+          }
+          el.focus();
+        }
+        attempts += 1;
+        if (attempts < MAX_ATTEMPTS) timer = setTimeout(tryScroll, 50);
+        else stopScroll();
+      };
+      timer = setTimeout(tryScroll, 0);
+    }
+  };
+
+  return (
+    <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Checkout" padding={4} height="tall">
+      <VStack gap={3}>
+        <Heading level={2}>Checkout</Heading>
+        <Feedback message={error} isError />
+        <HStack gap={2} wrap="wrap">
+          <Button label="Cash" size="lg" variant={mode === "cash" ? "primary" : "secondary"} onClick={() => setMode("cash")} />
+          <Button label="UPI" size="lg" variant={mode === "upi" ? "primary" : "secondary"} onClick={() => setMode("upi")} />
+          <Button label="Credit-Khata" size="lg" variant={mode === "credit_khata" ? "primary" : "secondary"} onClick={() => setMode("credit_khata")} />
+        </HStack>
+        {mode === "upi" && (
+          storeSettings?.upiId ? (
+            <UpiQrImage uri={buildUpiUri(storeSettings.upiId, storeSettings.shopName, totals.totalPaise, "Hal-Khata bill")} />
+          ) : (
+            <VStack gap={2}>
+              <Text type="body" color="secondary">Add your UPI ID in Store Settings to show a dynamic QR code for this bill.</Text>
+              {onOpenSettings && (
+                <Button label="Open Store Settings" size="lg" variant="secondary" onClick={onOpenSettings} />
+              )}
+            </VStack>
+          )
+        )}
+        <Selector label="Customer" placeholder="Select customer"
+          options={customers.map((c) => ({ value: c.id, label: `${c.name} — ${fmt(c.creditBalancePaise)}` }))}
+          value={customerId ?? undefined} onChange={(v) => setCustomerId(v)} />
+        <TextInput label="Discount (₹)" value={discount} inputMode="decimal" onChange={(v) => setDiscount(v)} />
+        <TextInput label="Round-off (₹)" value={roundOff} inputMode="decimal" onChange={(v) => setRoundOff(v)} />
+        <Text type="body" hasTabularNumbers display="block">{`Subtotal ${fmt(totals.subtotalPaise)}`}</Text>
+        <Text type="body" hasTabularNumbers display="block">{`CGST ${fmt(totals.cgstPaise)} • SGST ${fmt(totals.sgstPaise)}`}</Text>
+        <Text type="body" hasTabularNumbers display="block">{`Discount ${fmt(totals.discountPaise)}`}</Text>
+        <Text type="body" hasTabularNumbers display="block">{`Round-off ${fmtSigned(totals.roundOffPaise)}`}</Text>
+        <Text type="large" weight="bold" hasTabularNumbers display="block">{`Total ${fmt(totals.totalPaise)}`}</Text>
+        <Button label="Confirm checkout" variant="primary" size="lg" onClick={() => void confirm()} />
+      </VStack>
+    </BottomSheet>
+  );
+}
+
+interface ProductFormState {
+  name: string; sku: string; unit: Unit; price: string; mrp: string; cost: string;
+  gst: string; stock: string; low: string; barcode: string;
+}
+const emptyForm: ProductFormState = { name: "", sku: "", unit: "pcs", price: "", mrp: "", cost: "", gst: "0", stock: "0", low: "0", barcode: "" };
+
+function InventoryScreen({ api, products, refresh, isMobile }: {
+  api: PosApi; products: Product[]; refresh: () => Promise<void>; isMobile: boolean;
+}) {
+  const [query, setQuery] = useState("");
+  const [formOpen, setFormOpen] = useState(false);
+  const [editing, setEditing] = useState<Product | null>(null);
+  const [form, setForm] = useState<ProductFormState>(emptyForm);
+  const [restockProduct, setRestockProduct] = useState<Product | null>(null);
+  const [restockQty, setRestockQty] = useState("");
+  const [photoFile, setPhotoFile] = useState<File | null>(null);
+  const [photoDataUrl, setPhotoDataUrl] = useState("");
+  const [detailsProduct, setDetailsProduct] = useState<Product | null>(null);
+  const [detailsBatches, setDetailsBatches] = useState<ProductBatch[]>([]);
+  const [qrCodeText, setQrCodeText] = useState("");
+  const [qrDataUrl, setQrDataUrl] = useState("");
+  const [importOpen, setImportOpen] = useState(false);
+  const [importText, setImportText] = useState("");
+  const [importResult, setImportResult] = useState<ImportResult | null>(null);
+  const { error, notice, setError, setNotice, run } = useAction();
+
+  useEffect(() => {
+    if (!qrCodeText) { setQrDataUrl(""); return; }
+    let cancelled = false;
+    void QRCode.toDataURL(qrCodeText, { margin: 1, width: 256 })
+      .then((u) => { if (!cancelled) setQrDataUrl(u); })
+      .catch(() => { if (!cancelled) setQrDataUrl(""); });
+    return () => { cancelled = true; };
+  }, [qrCodeText]);
+  const filtered = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));
+
+  const openAdd = () => {
+    setEditing(null); setForm(emptyForm); setError("");
+    setPhotoFile(null); setPhotoDataUrl("");
+    setFormOpen(true);
+  };
+  const openEdit = (p: Product) => {
+    setEditing(p); setError("");
+    setPhotoFile(null);
+    setPhotoDataUrl(p.imagePath && p.imagePath.startsWith("data:") ? p.imagePath : "");
+    setForm({ name: p.name, sku: p.sku, unit: p.unit, price: String(p.unitPricePaise / 100), mrp: String(p.mrpPaise / 100), cost: String(p.costPaise / 100), gst: String(p.gstRateBps), stock: String(p.stockQty), low: String(p.lowThreshold), barcode: p.barcode ?? "" });
+    setFormOpen(true);
+  };
+  const previewSku = editing ? editing.sku : generateSku(form.name.trim() || "Item", products.length + 1);
+  const save = async () => {
+    const payload = {
+      name: form.name, sku: previewSku, unit: form.unit,
+      unitPricePaise: form.price.trim() === "" ? NaN : parseRupeesToPaise(form.price),
+      mrpPaise: form.mrp.trim() === "" ? NaN : parseRupeesToPaise(form.mrp),
+      costPaise: form.cost.trim() === "" ? NaN : parseRupeesToPaise(form.cost),
+      gstRateBps: Number(form.gst) as Product["gstRateBps"],
+      stockQty: Number(form.stock), lowThreshold: Number(form.low),
+      imagePath: editing?.imagePath ?? null, barcode: form.barcode.trim() === "" ? null : form.barcode.trim(),
+    };
+    const res = editing
+      ? await run(() => api.updateProduct(editing.id, payload), "Product saved")
+      : await run(() => api.addProduct(payload), "Product added");
+    if (res?.ok) {
+      if (photoDataUrl) {
+        const imgRes = await api.saveProductImage(res.value.id, photoDataUrl);
+        if (!imgRes.ok) setError(imgRes.error.message);
+      }
+      setFormOpen(false); await refresh();
+    }
+  };
+
+  const openDetails = async (p: Product) => {
+    setDetailsProduct(p);
+    setQrCodeText("");
+    setError("");
+    const res = await api.listProductBatches(p.id);
+    if (res.ok) setDetailsBatches(res.value); else { setDetailsBatches([]); setError(res.error.message); }
+  };
+
+  // Live import dry-run preview via the unified client parser (b-03.1 D7).
+  const importParse = parseImportInput(importText);
+  const importPreview = importParse.ok ? importParse.preview : null;
+  // Valid preview entries keep their ORIGINAL row index: the backend only
+  // receives the valid subset, so its error indices are relative to this
+  // array and must map back via validEntries[e.index].index.
+  const validEntries = importPreview
+    ? importPreview.rows.filter((r) => r.valid && r.product)
+    : [];
+  const validImportRows: ImportProduct[] = validEntries.map((r) => r.product as ImportProduct);
+
+  return (
+    <VStack gap={4}>
+      <Heading level={1}>Inventory</Heading>
+      <Feedback message={error} isError />
+      <Feedback message={notice} />
+      <TextInput label="Search inventory" placeholder="Search name or SKU" value={query} onChange={(v) => setQuery(v)} />
+      <HStack gap={2} wrap="wrap">
+        <Button label="Add product" variant="primary" size="lg" onClick={openAdd}>+ Add</Button>
+        <Button label="Import JSON" variant="secondary" size="lg" icon={<FileJson size={20} />}
+          onClick={() => { setImportResult(null); setError(""); setImportOpen(true); }} />
+      </HStack>
+      {isMobile ? (
+        <List hasDividers>
+          {filtered.map((p) => {
+            const b = stockBadge(p);
+            return (
+              <ListItem key={p.id} label={p.name}
+                description={`${p.sku} • ${fmt(p.unitPricePaise)} • Stock ${p.stockQty} ${p.unit}`}
+                endContent={
+                  <VStack gap={1} align="end">
+                    <Badge label={b.label} variant={b.variant} />
+                    <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
+                    <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
+                    <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
+                  </VStack>
+                } />
+            );
+          })}
+        </List>
+      ) : (
+        <Table<Product & Record<string, unknown>>
+          data={filtered as Array<Product & Record<string, unknown>>}
+          idKey="id"
+          hasHover
+          columns={[
+            { key: "name", header: "Product", renderCell: (p: Product) => `${p.name} (${p.sku})` },
+            { key: "stockQty", header: "Stock", renderCell: (p: Product) => `${p.stockQty} ${p.unit}` },
+            { key: "status", header: "Status", renderCell: (p: Product) => { const b = stockBadge(p); return <Badge label={b.label} variant={b.variant} />; } },
+            { key: "unitPricePaise", header: "Price", renderCell: (p: Product) => fmt(p.unitPricePaise) },
+            {
+              key: "actions", header: "Actions", renderCell: (p: Product) => (
+                <HStack gap={1}>
+                  <Button label={`Restock ${p.name}`} size="lg" onClick={() => { setRestockProduct(p); setRestockQty("1"); setError(""); }}>Restock</Button>
+                  <Button label={`Edit ${p.name}`} size="lg" onClick={() => openEdit(p)}>Edit</Button>
+                  <Button label={`Details ${p.name}`} size="lg" onClick={() => void openDetails(p)}>Details</Button>
+                </HStack>
+              ),
+            },
+          ]}
+        />
+      )}
+      <BottomSheet isOpen={formOpen} onOpenChange={setFormOpen} label={editing ? "Edit product" : "Add product"} padding={4} height="tall">
+        <VStack gap={3}>
+          <Heading level={2}>{editing ? "Edit product" : "Add product"}</Heading>
+          <Feedback message={error} isError />
+          <TextInput label="Product name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
+          <TextInput label="SKU" value={previewSku} onChange={() => undefined} isReadOnly />
+          <HStack gap={2} vAlign="center">
+            <Camera size={22} />
+            <FileInput label="Product photo" accept="image/*" maxSize={5000000}
+              value={photoFile}
+              onChange={async (files) => {
+                const f = Array.isArray(files) ? files[0] ?? null : files;
+                setPhotoFile(f);
+                if (f) {
+                  try { setPhotoDataUrl(await resizeImageToWebp(f)); }
+                  catch { setError("Could not read that image"); }
+                }
+              }} />
+          </HStack>
+          {photoDataUrl && (
+            <Thumbnail src={photoDataUrl} alt="Product photo preview" label="Product photo preview"
+              style={{ width: "6rem", height: "6rem" }} />
+          )}
+          <TextInput label="Factory barcode" value={form.barcode} onChange={(v) => setForm({ ...form, barcode: v })} />
+          <Selector label="Unit" options={[{ value: "pcs", label: "pcs" }, { value: "kg", label: "kg" }, { value: "g", label: "g" }, { value: "ltr", label: "ltr" }]}
+            value={form.unit} onChange={(v) => setForm({ ...form, unit: (v as Unit | null) ?? "pcs" })} />
+          <TextInput label="Selling price (₹)" inputMode="decimal" value={form.price} onChange={(v) => setForm({ ...form, price: v })} />
+          <TextInput label="MRP (₹)" inputMode="decimal" value={form.mrp} onChange={(v) => setForm({ ...form, mrp: v })} />
+          <TextInput label="Cost (₹)" inputMode="decimal" value={form.cost} onChange={(v) => setForm({ ...form, cost: v })} />
+          <Selector label="GST rate" options={[{ value: "0", label: "0%" }, { value: "500", label: "5%" }, { value: "1200", label: "12%" }, { value: "1800", label: "18%" }, { value: "2800", label: "28%" }]}
+            value={form.gst} onChange={(v) => setForm({ ...form, gst: v ?? "0" })} />
+          <TextInput label="Stock qty" inputMode="decimal" value={form.stock} onChange={(v) => setForm({ ...form, stock: v })} />
+          <TextInput label="Low threshold" inputMode="decimal" value={form.low} onChange={(v) => setForm({ ...form, low: v })} />
+          <HStack gap={2} wrap="wrap">
+            <Button label="Save product" variant="primary" size="lg" onClick={() => void save()} />
+            <Button label="Cancel" variant="ghost" size="lg" onClick={() => setFormOpen(false)} />
+          </HStack>
+        </VStack>
+      </BottomSheet>
+      <BottomSheet isOpen={restockProduct !== null} onOpenChange={(o) => { if (!o) setRestockProduct(null); }} label="Stock in" padding={4}>
+        <VStack gap={3}>
+          <Heading level={2}>{`Stock in — ${restockProduct?.name ?? ""}`}</Heading>
+          <Feedback message={error} isError />
+          <TextInput label="Quantity to add" inputMode="decimal" value={restockQty} onChange={(v) => setRestockQty(v)} />
+          <Button label="Stock in" variant="primary" size="lg" onClick={async () => {
+            if (!restockProduct) return;
+            const res = await run(() => api.stockIn(restockProduct.id, Number(restockQty)), "Stock added");
+            if (res?.ok) { setRestockProduct(null); await refresh(); }
+          }} />
+        </VStack>
+      </BottomSheet>
+      <BottomSheet isOpen={detailsProduct !== null} onOpenChange={(o) => { if (!o) setDetailsProduct(null); }} label="Product details" padding={4} height="tall">
+        <VStack gap={3}>
+          <Heading level={2}>{detailsProduct?.name ?? "Product"}</Heading>
+          <Feedback message={error} isError />
+          {detailsProduct && (
+            <>
+              <Thumbnail
+                src={productImageSrc(detailsProduct) ?? (photoDataUrl && editing?.id === detailsProduct.id ? photoDataUrl : undefined)}
+                alt={`${detailsProduct.name} photo`} label={detailsProduct.name}
+                style={{ width: "6rem", height: "6rem" }} />
+              <Badge label={detailsProduct.sku} variant="neutral" />
+              <Text type="code" hasTabularNumbers display="block">{detailsProduct.sku}</Text>
+              <Button label={`QR Label ${detailsProduct.sku}`} variant="secondary" size="lg"
+                icon={<QrCode size={20} />} onClick={() => setQrCodeText(detailsProduct.sku)}>QR Label</Button>
+              <Collapsible trigger={<Text type="label" weight="bold">More details</Text>} defaultIsOpen={false}>
+                <VStack gap={1}>
+                  <Text type="body" hasTabularNumbers display="block">{`Cost ${fmt(detailsProduct.costPaise)}`}</Text>
+                  <Text type="body" hasTabularNumbers display="block">{`MRP ${fmt(detailsProduct.mrpPaise)}`}</Text>
+                  <Text type="body" hasTabularNumbers display="block">{`GST ${detailsProduct.gstRateBps / 100}%`}</Text>
+                  <Text type="body" hasTabularNumbers display="block">{`Barcode ${detailsProduct.barcode ?? "—"}`}</Text>
+                  <Text type="body" hasTabularNumbers display="block">{`Low threshold ${detailsProduct.lowThreshold}`}</Text>
+                  <Text type="body" hasTabularNumbers display="block">{`Expiry ${detailsBatches.map((b) => b.expiryDate).find((d) => d !== null) ?? "—"}`}</Text>
+                </VStack>
+              </Collapsible>
+              <Heading level={3}>Batches</Heading>
+              {detailsBatches.length === 0 && <Text type="body" color="secondary">No batches yet.</Text>}
+              <List hasDividers>
+                {detailsBatches.map((b) => (
+                  <ListItem key={b.id} label={b.batchCode}
+                    description={<Text type="supporting" hasTabularNumbers>{`${b.qtyRemaining} / ${b.qtyReceived} remaining • Expires ${b.expiryDate ?? "—"}`}</Text>}
+                    endContent={
+                      <Button label={`Batch QR ${b.batchCode}`} size="lg" isIconOnly icon={<QrCode size={20} />}
+                        onClick={() => setQrCodeText(b.batchCode)} />
+                    } />
+                ))}
+              </List>
+              {qrCodeText && qrDataUrl && (
+                <VStack gap={1} align="center">
+                  <Thumbnail src={qrDataUrl} alt={`QR code for ${qrCodeText}`} label={`QR code for ${qrCodeText}`}
+                    style={{ width: "10rem", height: "10rem" }} />
+                  <Text type="code" hasTabularNumbers>{qrCodeText}</Text>
+                </VStack>
+              )}
+            </>
+          )}
+        </VStack>
+      </BottomSheet>
+      <BottomSheet isOpen={importOpen} onOpenChange={setImportOpen} label="Import JSON" padding={4} height="tall">
+        <VStack gap={3}>
+          <Heading level={2}>Import JSON</Heading>
+          <Feedback message={error} isError />
+          <Feedback message={notice} />
+          <Button label="Copy AI Prompt" variant="secondary" size="lg" onClick={async () => {
+            try { await navigator.clipboard.writeText(IMPORT_AI_PROMPT); setNotice("AI prompt copied"); }
+            catch { setError("Clipboard unavailable"); }
+          }} />
+          <TextArea label="Products JSON" placeholder='[{"name":"Tata Salt 1kg", ...}]' value={importText} onChange={(v) => { setImportText(v); setImportResult(null); setNotice(""); }} />
+          {!importParse.ok && importText.trim() !== "" && (
+            <Text type="body" color="secondary">{importParse.message}</Text>
+          )}
+          {importResult && (
+            <Text type="body" hasTabularNumbers display="block">{`Imported ${importResult.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + importResult.errors.length} row errors`}</Text>
+          )}
+          {importPreview && importPreview.rows.length > 0 && (
+            <VStack gap={2}>
+              <List hasDividers header={<Heading level={3}>Validation</Heading>}>
+                {importPreview.rows.map((row) => {
+                  // Backend error indices are validEntries-relative; map back
+                  // to the original preview row index before matching.
+                  const validPos = validEntries.findIndex((r) => r.index === row.index);
+                  const mappedIndex = validPos >= 0 ? validEntries[validPos].index : -1;
+                  const resultError = mappedIndex >= 0
+                    ? importResult?.errors.find((e) => validEntries[e.index]?.index === mappedIndex)?.error
+                    : undefined;
+                  const msg = resultError ?? row.error ?? null;
+                  return (
+                    <ListItem key={row.index} label={(row.product?.name ?? "").trim() || `Row ${row.index + 1}`}
+                      description={msg ? `✗ Error: ${msg}` : "✓ Valid"}
+                      endContent={<Badge label={msg ? "Error" : "Valid"} variant={msg ? "error" : "success"} />} />
+                  );
+                })}
+              </List>
+              <Text type="supporting" color="secondary" hasTabularNumbers>{`${importPreview.validCount} valid, ${importPreview.errorCount} errors`}</Text>
+            </VStack>
+          )}
+          <HStack gap={2} wrap="wrap">
+            <Button label={`Import ${validImportRows.length} Valid Items`} variant="primary" size="lg"
+              isDisabled={!importParse.ok || importPreview?.validCount === 0}
+              onClick={async () => {
+                const res = await run(() => api.bulkImportProducts(validImportRows), "Products imported");
+                if (res?.ok) {
+                  setImportResult(res.value);
+                  setNotice(`Imported ${res.value.imported} Valid Items, ${(importPreview?.errorCount ?? 0) + res.value.errors.length} row errors`);
+                  await refresh();
+                }
+              }} />
+            <Button label="Cancel" variant="ghost" size="lg" onClick={() => setImportOpen(false)} />
+          </HStack>
+        </VStack>
+      </BottomSheet>
+    </VStack>
+  );
+}
+
+function InsightsScreen({ products, insights }: { products: Product[]; insights: StockInsight[] }) {
+  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
+  const fast = [...insights].sort((a, b) => b.revenuePaise - a.revenuePaise).slice(0, 5);
+  const dead = [...products]
+    .map((p) => ({ product: p, trapped: Math.max(0, p.stockQty) * p.costPaise, revenue: insights.find((i) => i.productId === p.id)?.revenuePaise ?? 0 }))
+    .sort((a, b) => b.trapped - a.trapped).slice(0, 5);
+  const reorder = [...insights].sort((a, b) => {
+    const av = a.daysLeft === null ? Number.MAX_SAFE_INTEGER : a.daysLeft;
+    const bv = b.daysLeft === null ? Number.MAX_SAFE_INTEGER : b.daysLeft;
+    return av - bv;
+  });
+  return (
+    <VStack gap={4}>
+      <Heading level={1}>Insights</Heading>
+      <Section>
+        <VStack gap={2}>
+          <Heading level={2}>Fast Movers</Heading>
+          <List hasDividers>
+            {fast.map((i) => (
+              <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
+                description={`Revenue ${fmt(i.revenuePaise)} • Margin ${fmt(i.grossMarginPaise)}`}
+                endContent={<Badge label="Fast mover" variant="success" />} />
+            ))}
+          </List>
+        </VStack>
+      </Section>
+      <Section>
+        <VStack gap={2}>
+          <Heading level={2}>Dead / Slow Stock</Heading>
+          <List hasDividers>
+            {dead.map(({ product, trapped }) => (
+              <ListItem key={product.id} label={product.name}
+                description={`Trapped cash ${fmt(trapped)} • Stock ${product.stockQty} ${product.unit}`}
+                endContent={<Badge label="Trapped" variant="error" />} />
+            ))}
+          </List>
+        </VStack>
+      </Section>
+      <Section>
+        <VStack gap={2}>
+          <Heading level={2}>Reorder Alerts</Heading>
+          <List hasDividers>
+            {reorder.map((i) => (
+              <ListItem key={i.productId} label={byId.get(i.productId)?.name ?? i.productId}
+                description={`Days left: ${i.daysLeft === null ? "—" : i.daysLeft}`}
+                endContent={i.daysLeft !== null && i.daysLeft <= 7
+                  ? <Badge label="Reorder" variant="warning" />
+                  : <Text type="supporting">{i.daysLeft === null ? "—" : `${i.daysLeft} days`}</Text>} />
+            ))}
+          </List>
+        </VStack>
+      </Section>
+    </VStack>
+  );
+}
+
+function CustomersScreen({ api, customers, refresh }: {
+  api: PosApi; customers: Customer[]; refresh: () => Promise<void>;
+}) {
+  const [payCustomer, setPayCustomer] = useState<Customer | null>(null);
+  const [amount, setAmount] = useState("");
+  const [note, setNote] = useState("");
+  const [khataCustomer, setKhataCustomer] = useState<Customer | null>(null);
+  const [entries, setEntries] = useState<KhataEntry[]>([]);
+  const { error, notice, setError, run } = useAction();
+
+  const viewKhata = async (c: Customer) => {
+    setKhataCustomer(c);
+    const res = await api.listKhata(c.id);
+    if (res.ok) setEntries(res.value); else setError(res.error.message);
+  };
+
+  return (
+    <VStack gap={4}>
+      <Heading level={1}>Customers — Khata</Heading>
+      <Feedback message={error} isError />
+      <Feedback message={notice} />
+      <List hasDividers>
+        {customers.map((c) => (
+          <ListItem key={c.id} label={c.name}
+            description={`${c.phone} • Balance ${fmt(c.creditBalancePaise)}`}
+            endContent={
+              <VStack gap={1} align="end">
+                {c.creditBalancePaise > 0 && <Badge label="Due" variant="error" />}
+                {c.creditBalancePaise < 0 && <Badge label="Advance" variant="success" />}
+                <Button label={`Record payment for ${c.name}`} size="lg" onClick={() => { setPayCustomer(c); setAmount(""); setNote(""); setError(""); }}>Record payment</Button>
+                <Button label={`View khata for ${c.name}`} size="lg" onClick={() => void viewKhata(c)}>Khata</Button>
+              </VStack>
+            } />
+        ))}
+      </List>
+      {khataCustomer && (
+        <Section>
+          <VStack gap={2}>
+            <Heading level={2}>{`Khata — ${khataCustomer.name}`}</Heading>
+            <List hasDividers>
+              {entries.map((e) => (
+                <ListItem key={e.id} label={`${e.kind} ${fmt(e.amountPaise)}`} description={`${e.note} • ${e.createdAt}`} />
+              ))}
+            </List>
+          </VStack>
+        </Section>
+      )}
+      <BottomSheet isOpen={payCustomer !== null} onOpenChange={(o) => { if (!o) setPayCustomer(null); }} label="Record payment" padding={4}>
+        <VStack gap={3}>
+          <Heading level={2}>{`Record payment — ${payCustomer?.name ?? ""}`}</Heading>
+          <Feedback message={error} isError />
+          <TextInput label="Amount (₹)" inputMode="decimal" value={amount} onChange={(v) => setAmount(v)} />
+          <TextInput label="Note" value={note} onChange={(v) => setNote(v)} />
+          <Button label="Record payment" variant="primary" size="lg" onClick={async () => {
+            if (!payCustomer) return;
+            const paise = amount.trim() === "" ? NaN : parseRupeesToPaise(amount);
+            const res = await run(() => api.recordPayment(payCustomer.id, paise, note), "Payment recorded");
+            if (res?.ok) { setPayCustomer(null); await refresh(); }
+          }} />
+        </VStack>
+      </BottomSheet>
+    </VStack>
+  );
+}
```

### §5 `apps/pos/src/utils/scannerHook.ts`
```diff
diff --git a/apps/pos/src/utils/scannerHook.ts b/apps/pos/src/utils/scannerHook.ts
new file mode 100644
index 00000000..54615cbd
--- /dev/null
+++ b/apps/pos/src/utils/scannerHook.ts
@@ -0,0 +1,57 @@
+import { useEffect, useRef, useState } from "react";
+
+export function useHidScanner({
+  onScan,
+  minBurstChars = 4,
+  maxBurstChars = 128,
+  maxInterKeystrokeMs = 45,
+  enabled = true,
+}: {
+  onScan: (code: string) => void;
+  minBurstChars?: number;
+  maxBurstChars?: number;
+  maxInterKeystrokeMs?: number;
+  enabled?: boolean;
+}) {
+  const [lastScan, setLastScan] = useState('');
+  const bufferRef = useRef('');
+  const overflowRef = useRef(false);
+  const lastKeyTimeRef = useRef(0);
+
+  useEffect(() => {
+    if (!enabled) return;
+    const handler = (e: KeyboardEvent) => {
+      if (e.ctrlKey || e.metaKey || e.altKey) return;
+      const active = document.activeElement;
+      if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || (active as HTMLElement).isContentEditable)) return;
+
+      const now = Date.now();
+      const interMs = now - lastKeyTimeRef.current;
+      lastKeyTimeRef.current = now;
+      if (interMs > maxInterKeystrokeMs) { bufferRef.current = ''; overflowRef.current = false; }
+
+      if (e.key === 'Enter') {
+        const code = bufferRef.current.trim();
+        const overflowed = overflowRef.current;
+        bufferRef.current = '';
+        overflowRef.current = false;
+        if (!overflowed && code.length >= minBurstChars) {
+          setLastScan(code);
+          onScan(code);
+          e.preventDefault();
+        }
+        return;
+      }
+      if (e.key.length === 1) {
+        // Bounded burst (airlock): never grow bufferRef past maxBurstChars;
+        // an over-long burst is discarded on Enter instead of scanning garbage.
+        if (bufferRef.current.length >= maxBurstChars) overflowRef.current = true;
+        else if (!overflowRef.current) bufferRef.current += e.key;
+      }
+    };
+    window.addEventListener('keydown', handler);
+    return () => window.removeEventListener('keydown', handler);
+  }, [onScan, minBurstChars, maxBurstChars, maxInterKeystrokeMs, enabled]);
+
+  return { lastScan };
+}
```

### §5 `apps/pos/index.html`
```diff
diff --git a/apps/pos/index.html b/apps/pos/index.html
index 0f5e1c85..9277ee40 100644
--- a/apps/pos/index.html
+++ b/apps/pos/index.html
@@ -4,6 +4,9 @@
     <meta charset="UTF-8" />
     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
     <title>Hal-Khata POS</title>
+    <style>
+      html.scanning, html.scanning body, html.scanning #root { background: transparent !important; }
+    </style>
   </head>
   <body>
     <div id="root"></div>
```

### §5 `apps/pos/tests/b04.spec.ts`
```diff
diff --git a/apps/pos/tests/b04.spec.ts b/apps/pos/tests/b04.spec.ts
new file mode 100644
index 00000000..cac3a73b
--- /dev/null
+++ b/apps/pos/tests/b04.spec.ts
@@ -0,0 +1,216 @@
+import { test, expect, type Page } from "@playwright/test";
+import { MockPosApi } from "../src/services/posApi";
+
+function freshApi() {
+  const map = new Map<string, string>();
+  const fake = {
+    getItem: (k: string) => map.get(k) ?? null,
+    setItem: (k: string, v: string) => { map.set(k, v); },
+    removeItem: (k: string) => { map.delete(k); },
+    clear: () => { map.clear(); },
+  };
+  (globalThis as Record<string, unknown>).localStorage = fake;
+  return new MockPosApi();
+}
+
+test("b04 Mock: hardware defaults, validation, printer_not_configured, mock printers", async () => {
+  const api = freshApi();
+  const settings = await api.getStoreSettings();
+  expect(settings.ok).toBe(true);
+  if (settings.ok) {
+    expect(settings.value.hardware).toEqual({
+      printerType: "none", printerName: "", printerAddress: "", paperWidth: 58, autoPrint: false,
+    });
+  }
+  const noPrinter = await api.printTestReceipt();
+  expect(noPrinter.ok).toBe(false);
+  if (!noPrinter.ok) expect(noPrinter.error.code).toBe("printer_not_configured");
+
+  const badWidth = await api.updateStoreSettings({ hardware: { paperWidth: 99 as never } });
+  expect(badWidth.ok).toBe(false);
+  if (!badWidth.ok) expect(badWidth.error.code).toBe("invalid_amount");
+  const badType = await api.updateStoreSettings({ hardware: { printerType: "wifi" as never } });
+  expect(badType.ok).toBe(false);
+  if (!badType.ok) expect(badType.error.code).toBe("invalid_amount");
+
+  const printers = await api.listPrinters();
+  expect(printers.ok).toBe(true);
+  if (printers.ok) {
+    expect(printers.value.length).toBe(2);
+    expect(printers.value[0].type).toBe("bluetooth");
+    expect(printers.value[1].paperWidth).toBe(80);
+  }
+  const saved = await api.updateStoreSettings({
+    hardware: { printerType: "bluetooth", printerName: "RPP02N (Mock)", printerAddress: "00:11:22:33:44:55", paperWidth: 58, autoPrint: true },
+  });
+  expect(saved.ok).toBe(true);
+  if (saved.ok) expect(saved.value.hardware.autoPrint).toBe(true);
+  const testPrint = await api.printTestReceipt();
+  expect(testPrint.ok).toBe(true);
+  if (testPrint.ok) expect(testPrint.value.success).toBe(true);
+});
+
+test("b04 Mock: resolveScanCode duplicate barcode -> variant with unit; empty -> not_found error", async () => {
+  const api = freshApi();
+  const base = {
+    sku: "", unit: "pcs" as const, unitPricePaise: 1000, mrpPaise: 1000, gstRateBps: 0 as const,
+    stockQty: 5, lowThreshold: 1, costPaise: 500, imagePath: null, barcode: "DUP-B04-1",
+  };
+  const a = await api.addProduct({ ...base, name: "Dup Cola 250ml" });
+  const b = await api.addProduct({ ...base, name: "Dup Cola 750ml", unitPricePaise: 2500, mrpPaise: 2500 });
+  expect(a.ok && b.ok).toBe(true);
+  const res = await api.resolveScanCode("DUP-B04-1");
+  expect(res.ok).toBe(true);
+  if (res.ok && res.value.type === "variant") {
+    expect(res.value.products).toHaveLength(2);
+    expect(res.value.products[0].unit).toBe("pcs");
+    expect(res.value.products[0].productName).toBe("Dup Cola 250ml");
+    expect(res.value.products[1].unitPricePaise).toBe(2500);
+  } else {
+    throw new Error(`expected variant, got ${JSON.stringify(res)}`);
+  }
+  const missing = await api.resolveScanCode("NOPE-B04");
+  expect(missing.ok && missing.value).toEqual({ type: "not_found", code: "NOPE-B04" });
+  const empty = await api.resolveScanCode("   ");
+  expect(empty.ok).toBe(false);
+  if (!empty.ok) expect(empty.error.code).toBe("not_found");
+});
+
+async function resetPage(page: Page) {
+  await page.goto("/");
+  await page.evaluate(() => localStorage.clear());
+  await page.reload();
+  await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
+}
+test.beforeEach(async ({ page }) => { await resetPage(page); });
+
+test("settings: Counter Hardware card, printer list, Save & Test Print, auto-print toggle", async ({ page }) => {
+  await page.getByRole("button", { name: "Store settings" }).click();
+  await expect(page.getByRole("heading", { name: "Counter Hardware" })).toBeVisible();
+  await page.getByRole("button", { name: "Scan / Refresh Printers" }).click();
+  await expect(page.getByText(/RPP02N \(Mock\)/).first()).toBeVisible();
+  await page.getByRole("button", { name: /Select USB Printer \(Mock\)/ }).click();
+  await page.getByRole("button", { name: "Auto-Print OFF" }).click();
+  await expect(page.getByRole("button", { name: "Auto-Print ON" })).toBeVisible();
+  await page.getByRole("button", { name: "Save & Test Print" }).click();
+  await expect(page.getByText(/Settings saved/).first()).toBeVisible();
+});
+
+test("settings: desktop HID scanner test captures rapid burst (desktop only)", async ({ page }) => {
+  const width = page.viewportSize()?.width ?? 1280;
+  await page.getByRole("button", { name: "Store settings" }).click();
+  await expect(page.getByText(/Desktop Scanner Test/)).toBeVisible();
+  if (width > 600) {
+    await page.evaluate(() => {
+      const fire = (key: string) =>
+        window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
+      for (const ch of "8901234") fire(ch);
+      fire("Enter");
+    });
+    await expect(page.getByText(/Last scan OK: 8901234/)).toBeVisible();
+  } else {
+    await expect(page.getByText(/Waiting for scan/)).toBeVisible();
+  }
+});
+
+test("settings: HID burst over 128 chars is discarded (bounded buffer)", async ({ page }) => {
+  const width = page.viewportSize()?.width ?? 1280;
+  test.skip(width <= 600, "desktop HID only");
+  await page.getByRole("button", { name: "Store settings" }).click();
+  await expect(page.getByText(/Desktop Scanner Test/)).toBeVisible();
+  await page.evaluate(() => {
+    const fire = (key: string) =>
+      window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
+    for (let i = 0; i < 200; i++) fire("a");
+    fire("Enter");
+  });
+  await expect(page.getByText(/Last scan OK: a+/)).toHaveCount(0);
+  // A subsequent well-formed burst still scans (bound does not wedge the hook).
+  await page.evaluate(() => {
+    const fire = (key: string) =>
+      window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
+    for (const ch of "8901234") fire(ch);
+    fire("Enter");
+  });
+  await expect(page.getByText(/Last scan OK: 8901234/)).toBeVisible();
+});
+
+test("variant sheet: duplicate barcode scan offers variants with unit, tap adds to cart", async ({ page }) => {
+  await page.goto("/inventory");
+  await page.getByRole("button", { name: "Import JSON" }).click();
+  const payload = JSON.stringify([
+    { name: "Variant Cola 250ml", sellingPriceRupees: 10, costPriceRupees: 8, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "VAR-B04-1" },
+    { name: "Variant Cola 750ml", sellingPriceRupees: 25, costPriceRupees: 20, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "VAR-B04-1" },
+  ]);
+  await page.getByLabel(/Products JSON/).fill(payload);
+  await page.getByRole("button", { name: "Import 2 Valid Items" }).click();
+  await expect(page.getByText(/Imported 2 Valid Items/).first()).toBeVisible();
+  await page.keyboard.press("Escape");
+  await page.goto("/bill");
+  await page.getByLabel(/Search products/).fill("VAR-B04-1");
+  await page.getByRole("button", { name: "Scan barcode" }).click();
+  await expect(page.getByRole("heading", { name: "Select Variant" })).toBeVisible();
+  await expect(page.getByText(/Variant Cola 250ml/).first()).toBeVisible();
+  await expect(page.getByText(/Stock 20 pcs/).first()).toBeVisible();
+  await page.getByRole("button", { name: /Add Variant Cola 750ml/ }).last().click();
+  await expect(page.getByText(/Variant Cola 750ml/).first()).toBeVisible();
+  await expect(page.getByText(/1 pcs • ₹25\.00/)).toBeVisible();
+});
+
+async function fireBurst(page: Page, code: string) {
+  await page.evaluate((c: string) => {
+    (document.activeElement as HTMLElement | null)?.blur?.();
+    const fire = (key: string) =>
+      window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
+    for (const ch of c) fire(ch);
+    fire("Enter");
+  }, code);
+}
+
+test("desktop HID burst on BillScreen adds to cart; ignored while Settings/Checkout open", async ({ page }) => {
+  const width = page.viewportSize()?.width ?? 1280;
+  test.skip(width <= 600, "desktop HID only");
+  // Valid burst on BillScreen (no sheet open) scans Tata Salt via its barcode.
+  await fireBurst(page, "890100100001");
+  await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
+  // Settings open: BillScreen HID gated off; Settings' own scanner test captures instead.
+  await page.getByRole("button", { name: "Store settings" }).click();
+  await expect(page.getByRole("heading", { name: "Counter Hardware" })).toBeVisible();
+  await fireBurst(page, "SKU-001");
+  await expect(page.getByText(/Last scan OK: SKU-001/)).toBeVisible();
+  await page.keyboard.press("Escape");
+  await expect(page.getByText(/1 pcs • ₹485\.00/)).toHaveCount(0);
+  // Checkout open: burst ignored.
+  await page.getByRole("button", { name: "Checkout", exact: true }).click();
+  await expect(page.getByRole("heading", { name: "Checkout" })).toBeVisible();
+  await fireBurst(page, "SKU-001");
+  await page.keyboard.press("Escape");
+  await expect(page.getByText(/1 pcs • ₹485\.00/)).toHaveCount(0);
+  await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
+});
+
+test("desktop HID burst ignored while Variant sheet open", async ({ page }) => {
+  const width = page.viewportSize()?.width ?? 1280;
+  test.skip(width <= 600, "desktop HID only");
+  await page.goto("/inventory");
+  await page.getByRole("button", { name: "Import JSON" }).click();
+  const payload = JSON.stringify([
+    { name: "Gate Cola 250ml", sellingPriceRupees: 10, costPriceRupees: 8, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "GATE-B04-1" },
+    { name: "Gate Cola 750ml", sellingPriceRupees: 25, costPriceRupees: 20, stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "GATE-B04-1" },
+  ]);
+  await page.getByLabel(/Products JSON/).fill(payload);
+  await page.getByRole("button", { name: "Import 2 Valid Items" }).click();
+  await expect(page.getByText(/Imported 2 Valid Items/).first()).toBeVisible();
+  await page.keyboard.press("Escape");
+  await page.goto("/bill");
+  await page.getByLabel(/Search products/).fill("GATE-B04-1");
+  await page.getByRole("button", { name: "Scan barcode" }).click();
+  await expect(page.getByRole("heading", { name: "Select Variant" })).toBeVisible();
+  // Burst while variant sheet open must NOT add Tata Salt.
+  await fireBurst(page, "890100100001");
+  await expect(page.getByRole("heading", { name: "Select Variant" })).toBeVisible();
+  await expect(page.getByText(/1 pcs • ₹28\.00/)).toHaveCount(0);
+  // Picking a variant still works and adds only that variant.
+  await page.getByRole("button", { name: /Add Gate Cola 750ml/ }).last().click();
+  await expect(page.getByText(/1 pcs • ₹25\.00/)).toBeVisible();
+});
```

### §5 `apps/pos/tests/b03.spec.ts`
```diff
diff --git a/apps/pos/tests/b03.spec.ts b/apps/pos/tests/b03.spec.ts
new file mode 100644
index 00000000..835cf4f6
--- /dev/null
+++ b/apps/pos/tests/b03.spec.ts
@@ -0,0 +1,342 @@
+import { test, expect, type Page } from "@playwright/test";
+import fc from "fast-check";
+import {
+  MockPosApi, generateSku, generateBatchCode,
+  type ImportProduct,
+} from "../src/services/posApi";
+
+function freshApi() {
+  const map = new Map<string, string>();
+  const fake = {
+    getItem: (k: string) => map.get(k) ?? null,
+    setItem: (k: string, v: string) => { map.set(k, v); },
+    removeItem: (k: string) => { map.delete(k); },
+    clear: () => { map.clear(); },
+  };
+  (globalThis as Record<string, unknown>).localStorage = fake;
+  return { api: new MockPosApi(), storage: fake };
+}
+
+// ---------- canonical SKU / batch code (spec §3.4) ----------
+
+test("generateSku canonical table", () => {
+  expect(generateSku("Tata Salt 1kg", 1)).toBe("TS1K-0001");
+  expect(generateSku("Colgate Toothpaste", 2)).toBe("CT-0002");
+  expect(generateSku("Amul Butter 500g", 3)).toBe("AB500G-0003");
+  expect(generateSku("Loose Rice", 5)).toBe("LR-0005");
+  expect(generateSku("Colgate", 4)).toBe("COL-0004");
+  expect(generateSku("Milk", 6)).toBe("MIL-0006");
+  expect(generateSku("123", 7)).toBe("HK-0007");
+  expect(generateBatchCode("TS1K-0001", 1)).toBe("TS1K-0001-B01");
+  expect(generateBatchCode("TS1K-0001", 2)).toBe("TS1K-0001-B02");
+});
+
+test("generateSku/generateBatchCode property: formats hold for arbitrary seqs", () => {
+  fc.assert(fc.property(
+    fc.integer({ min: 1, max: 9999 }),
+    fc.integer({ min: 1, max: 99 }),
+    (seq, batchNum) => {
+      expect(generateSku("Tata Salt 1kg", seq)).toMatch(/^TS1K-\d{4}$/);
+      expect(generateBatchCode(generateSku("Tata Salt 1kg", seq), batchNum))
+        .toMatch(/^TS1K-\d{4}-B\d{2}$/);
+      expect(generateSku("123", seq)).toMatch(/^HK-\d{4}$/);
+    },
+  ), { numRuns: 200 });
+});
+
+test("MockPosApi: blank SKU generated, B01 auto-created, rename preserves SKU", async () => {
+  const { api } = freshApi();
+  const created = await api.addProduct({
+    name: "Tata Salt 1kg", sku: "", unit: "pcs", unitPricePaise: 2800, mrpPaise: 3000,
+    gstRateBps: 0, stockQty: 10, lowThreshold: 1, costPaise: 2400, imagePath: null, barcode: null,
+  });
+  expect(created.ok).toBe(true);
+  if (!created.ok) return;
+  // 25 seeded products -> seq 0026.
+  expect(created.value.sku).toBe("TS1K-0026");
+  const batches = await api.listProductBatches(created.value.id);
+  expect(batches.ok).toBe(true);
+  if (batches.ok) {
+    expect(batches.value).toHaveLength(1);
+    expect(batches.value[0].batchCode).toBe("TS1K-0026-B01");
+    expect(batches.value[0].qtyRemaining).toBe(10);
+  }
+  const renamed = await api.updateProduct(created.value.id, { name: "Renamed Salt", sku: "HACK-9999" });
+  expect(renamed.ok).toBe(true);
+  if (renamed.ok) {
+    expect(renamed.value.name).toBe("Renamed Salt");
+    expect(renamed.value.sku).toBe("TS1K-0026");
+  }
+});
+
+test("MockPosApi: factory barcode FIFO deduction across batches", async () => {
+  const { api } = freshApi();
+  const products = await api.listProducts();
+  expect(products.ok).toBe(true);
+  if (!products.ok) return;
+  const tata = products.value.find((p) => p.barcode === "890100100001")!;
+  expect(tata).toBeTruthy();
+  // B01 seeded with 120; restock creates B02 with 10.
+  expect((await api.stockIn(tata.id, 10)).ok).toBe(true);
+  let batches = await api.listProductBatches(tata.id);
+  expect(batches.ok).toBe(true);
+  if (!batches.ok) return;
+  expect(batches.value.map((b) => b.batchCode)).toEqual([`${tata.sku}-B01`, `${tata.sku}-B02`]);
+  // Resolve factory barcode -> product (FIFO path), batch code -> batch.
+  const byBarcode = await api.resolveScanCode("890100100001");
+  expect(byBarcode.ok).toBe(true);
+  if (byBarcode.ok) {
+    expect(byBarcode.value.type).toBe("product");
+    expect(byBarcode.value.productId).toBe(tata.id);
+    expect(byBarcode.value.batchId).toBeNull();
+  }
+  const byBatch = await api.resolveScanCode(`${tata.sku}-B02`);
+  expect(byBatch.ok).toBe(true);
+  if (byBatch.ok) {
+    expect(byBatch.value.type).toBe("batch");
+    expect(byBatch.value.batchCode).toBe(`${tata.sku}-B02`);
+    expect(byBatch.value.batchId).not.toBeNull();
+  }
+  const missing = await api.resolveScanCode("NOPE-404");
+  expect(missing.ok).toBe(true);
+  if (missing.ok) expect(missing.value).toEqual({ type: "not_found", code: "NOPE-404" });
+
+  // Sell 125: drains B01 (120) then 5 from B02 (FEFO/FIFO).
+  expect((await api.addToCart(tata.id, 125)).ok).toBe(true);
+  const inv = await api.checkout({ paymentMode: "cash" });
+  expect(inv.ok).toBe(true);
+  if (!inv.ok) return;
+  expect(inv.value.invoiceNo).toBe("INV-0001");
+  const codeOf = new Map(batches.value.map((b) => [b.id, b.batchCode]));
+  expect(inv.value.items.map((i) => [i.qty, i.batchId ? codeOf.get(i.batchId) : null])).toEqual([
+    [120, `${tata.sku}-B01`],
+    [5, `${tata.sku}-B02`],
+  ]);
+  batches = await api.listProductBatches(tata.id);
+  expect(batches.ok).toBe(true);
+  if (batches.ok) {
+    expect(batches.value.map((b) => b.qtyRemaining)).toEqual([0, 5]);
+  }
+});
+
+test("MockPosApi: bulk import row errors, settings bounds, image bounds", async () => {
+  const { api } = freshApi();
+  const valid: ImportProduct = {
+    name: "Imported Tea 250g", sellingPriceRupees: 28.5, costPriceRupees: 24, stockQty: 40,
+    unit: "pcs", gstRatePercent: 5, barcode: "IMP-001",
+  };
+  const dup: ImportProduct = { ...valid, name: "Dup Tea" };
+  const badGst: ImportProduct = { ...valid, name: "Bad GST", barcode: "IMP-002", gstRatePercent: 7 as never };
+  const res = await api.bulkImportProducts([valid, dup, badGst]);
+  expect(res.ok).toBe(true);
+  if (res.ok) {
+    // b-03.1: duplicate barcodes are allowed; only the bad-GST row errors.
+    expect(res.value.imported).toBe(2);
+    expect(res.value.errors.map((e) => e.index)).toEqual([2]);
+  }
+  const products = await api.listProducts();
+  expect(products.ok).toBe(true);
+  if (products.ok) {
+    const tea = products.value.find((p) => p.barcode === "IMP-001")!;
+    expect(tea).toBeTruthy();
+    expect(tea.unitPricePaise).toBe(2850);
+    expect(tea.costPaise).toBe(2400);
+    expect(tea.gstRateBps).toBe(500);
+    const batches = await api.listProductBatches(tea.id);
+    expect(batches.ok && batches.value[0].batchCode.endsWith("-B01")).toBe(true);
+  }
+
+  const settings = await api.getStoreSettings();
+  expect(settings.ok).toBe(true);
+  if (settings.ok) expect(settings.value.shopName).toBe("Hal-Khata");
+  const emptyName = await api.updateStoreSettings({ shopName: "" });
+  expect(emptyName.ok).toBe(false);
+  if (!emptyName.ok) expect(emptyName.error.code).toBe("invalid_amount");
+  const updated = await api.updateStoreSettings({ shopName: "My Kirana", upiId: "shop@okicici" });
+  expect(updated.ok).toBe(true);
+  if (updated.ok) {
+    expect(updated.value.shopName).toBe("My Kirana");
+    expect(updated.value.upiId).toBe("shop@okicici");
+  }
+
+  const badImage = await api.saveProductImage("p-2", "not-base64!!");
+  expect(badImage.ok).toBe(false);
+  if (!badImage.ok) expect(badImage.error.code).toBe("invalid_amount");
+  const huge = await api.saveProductImage("p-2", "A".repeat(666668));
+  expect(huge.ok).toBe(false);
+  if (!huge.ok) expect(huge.error.code).toBe("invalid_amount");
+  const missingProduct = await api.saveProductImage("missing-id", "aGVsbG8=");
+  expect(missingProduct.ok).toBe(false);
+  if (!missingProduct.ok) expect(missingProduct.error.code).toBe("not_found");
+});
+
+test("bounds overflow: 101st batch and 1001 import rows return typed errors", async () => {
+  const { api } = freshApi();
+  const created = await api.addProduct({
+    name: "Bounded Widget", sku: "BND-1", unit: "pcs", unitPricePaise: 100, mrpPaise: 100,
+    gstRateBps: 0, stockQty: 0, lowThreshold: 0, costPaise: 50, imagePath: null, barcode: null,
+  });
+  expect(created.ok).toBe(true);
+  if (!created.ok) return;
+  const id = created.value.id;
+  // stock_in increments batch numbering: -B01, -B02, -B03, ...
+  for (let i = 0; i < 3; i++) expect((await api.stockIn(id, 1)).ok).toBe(true);
+  let batches = await api.listProductBatches(id);
+  expect(batches.ok).toBe(true);
+  if (batches.ok) expect(batches.value.map((b) => b.batchCode)).toEqual(["BND-1-B01", "BND-1-B02", "BND-1-B03"]);
+  // Fill to MAX_BATCHES_PER_PRODUCT (100), then the 101st must fail typed.
+  for (let i = 3; i < 100; i++) expect((await api.stockIn(id, 1)).ok).toBe(true);
+  batches = await api.listProductBatches(id);
+  expect(batches.ok).toBe(true);
+  if (batches.ok) {
+    expect(batches.value).toHaveLength(100);
+    expect(batches.value.some((b) => b.batchCode === "BND-1-B100")).toBe(true);
+  }
+  const over = await api.stockIn(id, 1);
+  expect(over.ok).toBe(false);
+  if (!over.ok) {
+    expect(over.error.code).toBe("invalid_amount");
+    expect(over.error.message).toMatch(/Maximum batches per product/);
+  }
+  // 1001 import rows -> max_products before any row is imported.
+  const many: ImportProduct[] = Array.from({ length: 1001 }, (_, i) => ({
+    name: `Row ${i}`, sellingPriceRupees: 10, costPriceRupees: 5, stockQty: 1,
+    unit: "pcs", gstRatePercent: 0, barcode: null,
+  }));
+  const imp = await api.bulkImportProducts(many);
+  expect(imp.ok).toBe(false);
+  if (!imp.ok) expect(imp.error.code).toBe("max_products");
+});
+
+// ---------- UI flows ----------
+
+async function resetPage(page: Page) {
+  await page.goto("/");
+  await page.evaluate(() => localStorage.clear());
+  await page.reload();
+  await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
+}
+
+test.beforeEach(async ({ page }) => {
+  await resetPage(page);
+});
+
+async function addProduct(page: Page, search: string, name: string) {
+  await page.getByLabel(/Search products/).fill(search);
+  await page.getByRole("button", { name: `Add ${name}` }).click();
+}
+
+test("store settings sheet: live UPI badge, save updates top bar", async ({ page }) => {
+  await page.getByRole("button", { name: "Store settings" }).click();
+  await expect(page.getByRole("heading", { name: "Store Settings" })).toBeVisible();
+  await expect(page.getByText("UPI QR needs setup")).toBeVisible();
+  await page.getByLabel(/Shop name/).fill("My Kirana");
+  await page.getByLabel(/UPI ID/).fill("shop@okicici");
+  // Live preview badge flips before saving.
+  await expect(page.getByText("Dynamic UPI QR active")).toBeVisible();
+  await page.getByRole("button", { name: "Save settings" }).click();
+  await expect(page.getByText("My Kirana").first()).toBeVisible();
+});
+
+test("UPI checkout: prompt without UPI ID, dynamic QR with am=<total> after setup", async ({ page }) => {
+  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
+  await page.getByRole("button", { name: "Checkout", exact: true }).click();
+  await page.getByRole("button", { name: "UPI", exact: true }).click();
+  await expect(page.getByText(/Add your UPI ID in Store Settings/)).toBeVisible();
+  await page.keyboard.press("Escape");
+
+  // Configure UPI ID via Store Settings.
+  await page.getByRole("button", { name: "Store settings" }).click();
+  await page.getByLabel(/UPI ID/).fill("shop@okicici");
+  await page.getByRole("button", { name: "Save settings" }).click();
+
+  await page.getByRole("button", { name: "Checkout", exact: true }).click();
+  await page.getByRole("button", { name: "UPI", exact: true }).click();
+  await expect(page.locator('[alt="UPI QR code"]')).toBeVisible();
+  await expect(page.getByText(/upi:\/\/pay\?pa=shop%40okicici/)).toBeVisible();
+  await expect(page.getByText(/am=28\.00/)).toBeVisible();
+  await page.getByRole("button", { name: "Confirm checkout" }).click();
+  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
+  await expect(page.getByText(/INV-0001/).first()).toBeVisible();
+});
+
+test("WhatsApp PNG receipt: download + wa.me popup, New Bill resets", async ({ page }) => {
+  await addProduct(page, "Tata Salt", "Tata Salt 1kg");
+  await page.getByRole("button", { name: "Checkout", exact: true }).click();
+  await page.getByRole("button", { name: "Confirm checkout" }).click();
+  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toBeVisible();
+
+  const downloadPromise = page.waitForEvent("download");
+  const popupPromise = page.waitForEvent("popup");
+  await page.getByRole("button", { name: "Share on WhatsApp" }).click();
+  const download = await downloadPromise;
+  expect(download.suggestedFilename()).toBe("receipt-INV-0001.png");
+  const popup = await popupPromise;
+  // wa.me redirects to api.whatsapp.com/send in the popup.
+  expect(popup.url()).toMatch(/wa\.me|whatsapp\.com/);
+  expect(decodeURIComponent(popup.url()).replace(/\+/g, " ")).toContain("Tata Salt 1kg");
+  await expect(page.locator('[alt="Receipt PNG"]')).toBeVisible();
+
+  await page.getByRole("button", { name: "New Bill" }).click();
+  await expect(page.getByRole("heading", { name: "58mm Thermal Receipt" })).toHaveCount(0);
+});
+
+test("batch QR scan via bill search adds the batch product", async ({ page }) => {
+  await page.getByLabel(/Search products/).fill("SKU-002-B01");
+  await page.getByRole("button", { name: "Scan barcode" }).click();
+  await expect(page.getByText(/1 pcs • ₹28\.00/)).toBeVisible();
+});
+
+test("stock: product photo upload via canvas, details shows batches + QR label", async ({ page }) => {
+  await page.goto("/inventory");
+  await page.getByRole("button", { name: "Add product" }).click();
+  const png = Buffer.from(
+    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=",
+    "base64",
+  );
+  await page.locator('input[type="file"]').first().setInputFiles({
+    name: "photo.png", mimeType: "image/png", buffer: png,
+  });
+  await expect(page.locator('[alt="Product photo preview"]')).toBeVisible();
+  await page.getByLabel(/Product name/).fill("Photo Widget");
+  await page.getByLabel(/Selling price/).fill("10");
+  await page.getByLabel(/MRP/).fill("12");
+  await page.getByLabel(/Cost/).fill("6");
+  await page.getByLabel(/Stock qty/).fill("5");
+  await page.getByLabel(/Low threshold/).fill("1");
+  await page.getByRole("button", { name: "Save product" }).click();
+  await expect(page.getByText(/Photo Widget/).first()).toBeVisible();
+
+  await page.getByRole("button", { name: "Details Photo Widget" }).click();
+  await expect(page.locator('[alt="Photo Widget photo"]')).toBeVisible();
+  await expect(page.getByText(/PW-0026-B01|0026-B01/).first()).toBeVisible();
+  await page.getByRole("button", { name: /^QR Label/ }).click();
+  await expect(page.locator('[alt^="QR code for"]')).toBeVisible();
+  await page.getByRole("button", { name: /Batch QR/ }).first().click();
+  await expect(page.getByText(/-B01$/).first()).toBeVisible();
+});
+
+test("stock: bulk JSON import with live validation and atomic row errors", async ({ page }) => {
+  await page.goto("/inventory");
+  await page.getByRole("button", { name: "Import JSON" }).click();
+  await expect(page.getByRole("heading", { name: "Import JSON" })).toBeVisible();
+  await page.getByRole("button", { name: "Copy AI Prompt" }).click();
+  const payload = JSON.stringify([
+    {
+      name: "Imported Atta 5kg", sellingPriceRupees: 240, costPriceRupees: 200,
+      stockQty: 20, unit: "pcs", gstRatePercent: 0, barcode: "IMP-UI-001",
+    },
+    {
+      name: "", sellingPriceRupees: -5, costPriceRupees: 10,
+      stockQty: 1, unit: "pcs", gstRatePercent: 0, barcode: null,
+    },
+  ]);
+  await page.getByLabel(/Products JSON/).fill(payload);
+  await expect(page.getByText("Valid").first()).toBeVisible();
+  await expect(page.getByText(/name is required/)).toBeVisible();
+  await page.getByRole("button", { name: "Import 1 Valid Items" }).click();
+  await expect(page.getByText(/Imported 1 Valid Items, 1 row errors/).first()).toBeVisible();
+  await page.keyboard.press("Escape");
+  await page.getByLabel(/Search inventory/).fill("Imported Atta");
+  await expect(page.getByText(/Imported Atta 5kg/).first()).toBeVisible();
+});
```

### §5 `apps/pos/tests/bridge.spec.ts`
```diff
diff --git a/apps/pos/tests/bridge.spec.ts b/apps/pos/tests/bridge.spec.ts
new file mode 100644
index 00000000..c9986d2f
--- /dev/null
+++ b/apps/pos/tests/bridge.spec.ts
@@ -0,0 +1,268 @@
+import { expect, test } from "@playwright/test";
+import { TauriPosApi } from "../src/services/posApi";
+
+test("TauriPosApi maps all PosApi methods to command names and IPC payloads", async () => {
+  const calls: Array<{ command: string; args: Record<string, unknown> }> = [];
+  const snakeSettings = {
+    id: "1", shop_name: "Hal-Khata", upi_id: "shop@okicici", phone: null,
+    address: null, gstin: null, updated_at: "2026-01-01T00:00:00Z",
+    printer_type: "usb", printer_name: "USB Printer (Mock)", printer_address: "/dev/ttyUSB0",
+    paper_width_mm: 80, auto_print: true,
+  };
+  const snakeBatch = {
+    id: "b1", product_id: "p1", batch_code: "TS1K-0001-B01", cost_price_paise: 2400,
+    qty_received: 10, qty_remaining: 8, expiry_date: null, created_at: "2026-01-01T00:00:00Z",
+  };
+  // Rust extended structs are snake_case (b-03 spec §4.2).
+  const snakeProduct = {
+    id: "p1", name: "Tea", sku: "TEA-0001", unit: "pcs",
+    unit_price_paise: 100, mrp_paise: 120, gst_rate_bps: 500,
+    stock_qty: 4, low_threshold: 1, cost_paise: 80,
+    image_path: "product_images/p1.webp", barcode: "890111",
+    updated_at: "2026-01-01T00:00:00Z", device_id: "local-device",
+  };
+  const snakeCartItem = {
+    product_id: "p1", qty: 2, unit_price_paise: 100, batch_id: "b1", cost_price_paise: 80,
+  };
+  const snakeHeldBill = {
+    id: "h1", label: "Table 1", items: [snakeCartItem], createdAt: "2026-01-01T00:00:00Z",
+  };
+  const snakeInvoice = {
+    id: "inv1", invoice_no: "INV-0001", items: [snakeCartItem],
+    subtotal_paise: 200, gst_paise: 10, cgst_paise: 5, sgst_paise: 5,
+    total_paise: 210, round_off_paise: 0, discount_paise: 0,
+    payment_mode: "cash", created_at: "2026-01-01T00:00:00Z",
+  };
+  const okVal = (value: unknown) => ({ ok: true, value });
+  const invokeStub = async <T>(
+    command: string,
+    args?: Record<string, unknown>,
+  ): Promise<T> => {
+    calls.push({ command, args: args ?? {} });
+    switch (command) {
+      case "store_settings_get":
+      case "store_settings_update":
+        return okVal(snakeSettings) as T;
+      case "bulk_import_products":
+        return okVal({ imported: 1, errors: [] }) as T;
+      case "save_product_image":
+        return okVal("product_images/p1.webp") as T;
+      case "list_product_batches":
+        return okVal([snakeBatch]) as T;
+      case "resolve_scan_code":
+        return okVal({
+          type: "batch", productId: "p1", productName: "Tata Salt 1kg",
+          sku: "TS1K-0001", batchId: "b1", batchCode: "TS1K-0001-B01",
+        }) as T;
+      case "product_list":
+        return okVal([snakeProduct]) as T;
+      case "product_add":
+      case "product_update":
+      case "product_get":
+      case "stock_in":
+        return okVal(
+          command === "product_get" ? snakeProduct : snakeProduct,
+        ) as T;
+      case "cart_list":
+      case "cart_add":
+      case "cart_update":
+      case "cart_remove":
+        return okVal([snakeCartItem]) as T;
+      case "held_bill_list":
+        return okVal([snakeHeldBill]) as T;
+      case "held_bill_hold":
+      case "held_bill_recall":
+        return okVal(snakeHeldBill) as T;
+      case "checkout":
+        return okVal(snakeInvoice) as T;
+      case "list_printers":
+        return okVal([{
+          id: "bt-00:11:22:33:44:55", name: "RPP02N", type: "bluetooth",
+          address: "00:11:22:33:44:55", paperWidth: 58,
+        }]) as T;
+      case "print_receipt":
+      case "print_test_receipt":
+        return okVal({ success: true, message: null }) as T;
+      default:
+        return okVal(undefined) as T;
+    }
+  };
+  const api = new TauriPosApi(invokeStub);
+  const product = {
+    name: "Tea",
+    sku: "tea",
+    unit: "pcs" as const,
+    unitPricePaise: 100,
+    mrpPaise: 120,
+    gstRateBps: 500 as const,
+    stockQty: 4,
+    lowThreshold: 1,
+    costPaise: 80,
+    imagePath: "product_images/p1.webp",
+    barcode: "890111",
+  };
+  const patch = { unitPricePaise: 90, barcode: "890222" };
+  const input = { paymentMode: "cash" as const, roundOffPaise: -1 };
+
+  const importItem = {
+    name: "Tea 250g", sellingPriceRupees: 28.5, costPriceRupees: 24, stockQty: 40,
+    unit: "pcs" as const, gstRatePercent: 5 as const, barcode: "IMP-1",
+  };
+  const results = await Promise.all([
+    api.listProducts(),
+    api.addProduct(product),
+    api.updateProduct("p1", patch),
+    api.getProduct("p1"),
+    api.stockIn("p1", 2),
+    api.listCustomers(),
+    api.recordPayment("c1", 100, "note"),
+    api.listKhata("c1"),
+    api.listCart(),
+    api.addToCart("p1", 2),
+    api.updateCartItem("p1", 3),
+    api.removeCartItem("p1"),
+    api.clearCart(),
+    api.listHeldBills(),
+    api.holdBill("Table 1"),
+    api.recallHeldBill("h1"),
+    api.deleteHeldBill("h1"),
+    api.checkout(input),
+    api.listInsights(),
+    api.getStoreSettings(),
+    api.updateStoreSettings({ shopName: "Hal-Khata", upiId: "shop@okicici" }),
+    api.bulkImportProducts([importItem]),
+    api.saveProductImage("p1", "aGVsbG8="),
+    api.listProductBatches("p1"),
+    api.resolveScanCode("TS1K-0001-B01"),
+    api.listPrinters(),
+    api.printReceipt("inv1"),
+    api.printTestReceipt(),
+    api.updateStoreSettings({ hardware: { printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true } }),
+    api.addToCart("p1", 1, "b1"),
+  ]);
+
+  // Extended-struct mappers: snake_case (Rust) -> camelCase (TS), §4.2 fields.
+  const camelProduct = {
+    id: "p1", name: "Tea", sku: "TEA-0001", unit: "pcs",
+    unitPricePaise: 100, mrpPaise: 120, gstRateBps: 500,
+    stockQty: 4, lowThreshold: 1, costPaise: 80,
+    imagePath: "product_images/p1.webp", barcode: "890111",
+  };
+  const listRes = results[0];
+  expect(listRes.ok && listRes.value).toEqual([camelProduct]);
+  const addRes = results[1];
+  expect(addRes.ok && addRes.value).toEqual(camelProduct);
+  const cartRes = results[8];
+  expect(cartRes.ok && cartRes.value).toEqual([
+    { productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 },
+  ]);
+  const heldRes = results[13];
+  expect(heldRes.ok && heldRes.value).toEqual([{
+    id: "h1", label: "Table 1",
+    items: [{ productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 }],
+    createdAt: "2026-01-01T00:00:00Z",
+  }]);
+  const invRes = results[17];
+  expect(invRes.ok && invRes.value).toEqual({
+    id: "inv1", invoiceNo: "INV-0001",
+    items: [{ productId: "p1", qty: 2, unitPricePaise: 100, batchId: "b1", costPricePaise: 80 }],
+    subtotalPaise: 200, gstPaise: 10, cgstPaise: 5, sgstPaise: 5,
+    totalPaise: 210, roundOffPaise: 0, discountPaise: 0,
+    paymentMode: "cash", createdAt: "2026-01-01T00:00:00Z",
+  });
+
+  // snake_case (Rust) -> camelCase (TS) mapping for the 6 new methods.
+  const settingsRes = results[19];
+  expect(settingsRes.ok && settingsRes.value).toEqual({
+    id: "1", shopName: "Hal-Khata", upiId: "shop@okicici", phone: null,
+    address: null, gstin: null, updatedAt: "2026-01-01T00:00:00Z",
+    hardware: { printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true },
+  });
+  const importRes = results[21];
+  expect(importRes.ok && importRes.value).toEqual({ imported: 1, errors: [] });
+  const batchesRes = results[23];
+  expect(batchesRes.ok && batchesRes.value).toEqual([{
+    id: "b1", productId: "p1", batchCode: "TS1K-0001-B01", costPricePaise: 2400,
+    qtyReceived: 10, qtyRemaining: 8, expiryDate: null, createdAt: "2026-01-01T00:00:00Z",
+  }]);
+  // b-04 printer IPC: camelCase wire passes through 1:1.
+  const printersRes = results[25];
+  expect(printersRes.ok && printersRes.value).toEqual([{
+    id: "bt-00:11:22:33:44:55", name: "RPP02N", type: "bluetooth",
+    address: "00:11:22:33:44:55", paperWidth: 58,
+  }]);
+  const printRes = results[26];
+  expect(printRes.ok && printRes.value).toEqual({ success: true, message: null });
+  const testPrintRes = results[27];
+  expect(testPrintRes.ok && testPrintRes.value).toEqual({ success: true, message: null });
+  const hwSettingsRes = results[28];
+  expect(hwSettingsRes.ok && hwSettingsRes.value.hardware).toEqual({
+    printerType: "usb", printerName: "USB Printer (Mock)", printerAddress: "/dev/ttyUSB0", paperWidth: 80, autoPrint: true,
+  });
+  const scanRes = results[24];
+  expect(scanRes.ok && scanRes.value).toEqual({
+    type: "batch", productId: "p1", productName: "Tata Salt 1kg",
+    sku: "TS1K-0001", batchId: "b1", batchCode: "TS1K-0001-B01",
+  });
+
+  expect(calls).toEqual([
+    { command: "product_list", args: {} },
+    {
+      command: "product_add",
+      args: {
+        p: {
+          name: "Tea", sku: "tea", unit: "pcs",
+          unit_price_paise: 100, mrp_paise: 120, gst_rate_bps: 500,
+          stock_qty: 4, low_threshold: 1, cost_paise: 80, barcode: "890111",
+        },
+      },
+    },
+    {
+      command: "product_update",
+      args: { id: "p1", patch: { unit_price_paise: 90, barcode: "890222" } },
+    },
+    { command: "product_get", args: { id: "p1" } },
+    { command: "stock_in", args: { productId: "p1", qty: 2 } },
+    { command: "customer_list", args: {} },
+    { command: "payment_record", args: { customerId: "c1", amountPaise: 100, note: "note" } },
+    { command: "khata_list", args: { customerId: "c1" } },
+    { command: "cart_list", args: {} },
+    { command: "cart_add", args: { productId: "p1", qty: 2, batchId: null } },
+    { command: "cart_update", args: { productId: "p1", qty: 3 } },
+    { command: "cart_remove", args: { productId: "p1" } },
+    { command: "cart_clear", args: {} },
+    { command: "held_bill_list", args: {} },
+    { command: "held_bill_hold", args: { label: "Table 1", customerId: null } },
+    { command: "held_bill_recall", args: { id: "h1" } },
+    { command: "held_bill_delete", args: { id: "h1" } },
+    { command: "checkout", args: { input } },
+    { command: "insights_list", args: {} },
+    { command: "store_settings_get", args: {} },
+    { command: "store_settings_update", args: { input: { shop_name: "Hal-Khata", upi_id: "shop@okicici" } } },
+    {
+      command: "bulk_import_products",
+      args: {
+        items: [{
+          name: "Tea 250g", selling_price_rupees: 28.5, cost_price_rupees: 24, stock_qty: 40,
+          unit: "pcs", gst_rate_percent: 5, barcode: "IMP-1",
+        }],
+      },
+    },
+    { command: "save_product_image", args: { productId: "p1", base64Webp: "aGVsbG8=" } },
+    { command: "list_product_batches", args: { productId: "p1" } },
+    { command: "resolve_scan_code", args: { code: "TS1K-0001-B01" } },
+    { command: "list_printers", args: {} },
+    { command: "print_receipt", args: { invoiceId: "inv1" } },
+    { command: "print_test_receipt", args: {} },
+    {
+      command: "store_settings_update",
+      args: {
+        input: {
+          printer_type: "usb", printer_name: "USB Printer (Mock)", printer_address: "/dev/ttyUSB0",
+          paper_width_mm: 80, auto_print: true,
+        },
+      },
+    },
+    { command: "cart_add", args: { productId: "p1", qty: 1, batchId: "b1" } },
+  ]);
+});
```

### §5 `.agent/plan/b-04-spec.md`
```diff
diff --git a/.agent/plan/b-04-spec.md b/.agent/plan/b-04-spec.md
new file mode 100644
index 00000000..4a419ca4
--- /dev/null
+++ b/.agent/plan/b-04-spec.md
@@ -0,0 +1,964 @@
+# b-04 Spec — Unified Counter Hardware: Mobile Camera + Desktop USB/HID Barcode Scanner & 58mm/80mm Bluetooth/USB ESC/POS Thermal Printing (Final — Post-Goldfish)
+
+Ref: .agent/plan/b-04-scout.md
+
+## 1. Context, Scope Fence & Local References
+
+- **Target box:** `apps/pos` — Frontend React 19 + Meta Astryx UI (theme-y2k) + Tauri v2 (Rust/sqlx/SQLite) backend.
+- **Depends on:** b-03 (Y2K UI, Smart SKU/Batches, UPI QR, WhatsApp PNG) and b-03.1 (Real-Device Bugfixes & Mobile Billing UX).
+- **Ref:** `.agent/plan/b-04-scout.md` (Stage 0 digest).
+- **Referenced Skills:** `.agent/skill/pos-ui-astryx/SKILL.md` (Astryx primitives only; no raw `<div>`/hex/px; 4 POS UX laws — sticky checkout bar, 1-tap add, cards-on-mobile/tables-on-desktop, >=44px tap targets).
+- **justfile recipes:** `just check` (tsc + cargo check), `just test-e2e` (VITE_POS_MODE=mock playwright), `just verify` (check + test-e2e + cargo test).
+- **Allowed deps (exact, pinned):**
+  - npm: `@tauri-apps/plugin-barcode-scanner` (^2.4.0) — mobile camera scanning; `@choochmeque/tauri-plugin-sharekit-api` (already in b-03.1).
+  - cargo: `tauri-plugin-barcode-scanner` ("2") — Tauri v2 camera plugin; `serialport` ("4") — Desktop USB CDC/ACM serial (no community Tauri plugin needed).
+  - **Dropped:** `@tauri-apps/plugin-bluetooth-serial`, `@tauri-apps/plugin-serialport`, `tauri-plugin-bluetooth-serial`, `tauri-plugin-serialport`, `rusb`, `escpos` crate — all unverified community plugins; Bluetooth SPP is implemented in-repo via JNI (§4.4), USB serial via the `serialport` crate.
+- **Forbidden scope:** No edits to PosApi interfaces except additive methods (incl. Decision D18's optional `batchId?: string | null` parameter on `addToCart`); no new Tauri commands beyond those specified; no raw `<div>`/hex/px; no schema changes except migration 0004.
+- **Must pass:** `just verify` (tsc + cargo test + playwright), `npm run build && npx astryx doctor --built dist`, `tauri.conf.json` `identifier == "com.halkhata.pos"`.
+
+## 2. Locked Decisions & Invariants Table
+
+| ID | Decision | Rationale | Enforced In |
+|----|----------|-----------|-------------|
+| D1 | Migration 0004 is the **sole** source of the 5 hardware columns; `ensure_columns` keeps only the 8 pre-b-04 columns | Single source of truth | Migration 0004, lib.rs |
+| D2 | Pure Rust ESC/POS byte builder (`escpos.rs`) — no external crate; deterministic tests for 58mm (32-col) and 80mm (48-col) | Deterministic tests, no native deps | `escpos.rs`, Cargo tests |
+| D3 | `list_printers()` returns bonded Bluetooth (Android, via JNI) + USB/serial/OS raw printers (Desktop) + mock printers | Cross-platform, zero popups | lib.rs commands, posApi.ts |
+| D4 | `print_receipt(invoice_id)` & `print_test_receipt()` read `store_settings` and auto-connect; zero manual picker popups | Zero-config printing | lib.rs print commands |
+| D5 | Auto-print hook: `auto_print=true` → fire-and-forget `print_receipt` after checkout commit; event payload is exactly `PrintResult` (never `PosResult<PrintResult>`); non-blocking toast on failure; checkout never fails | Checkout never fails; 1:1 event/listener shape | `checkout` Tauri command (§4.7) + App-level listener (§7.1) |
+| D6 | Mobile camera scan: `@tauri-apps/plugin-barcode-scanner` imperative `scan()`/`cancel()` with transparent WebView + Cancel overlay | Android camera access | App.tsx BillScreen |
+| D7 | Desktop HID wedge: global listener for rapid keystroke bursts (≥4 chars, <45ms/char, ends in Enter) | Desktop USB/2.4GHz scanner support | `useHidScanner` hook |
+| D8 | Smart resolution: batch_code → exact batch; sku → exact; barcode 1=add, 2+=Select Variant, 0=toast+Add | Duplicate barcode support (b-03.1) | `resolveScanCode` + UI |
+| D9 | Store Settings "Counter Hardware" card: paper width, printer discovery, Save & Test Print, Auto-Print toggle | Unified hardware UI | StoreSettingsSheet |
+| D10 | `resolveScanCode` returns a 4-variant discriminated union; `MockPosApi` mirrors it | Consistent resolution | posApi.ts + MockPosApi |
+| D11 | ESC/POS: 58mm (32-col) / 80mm (48-col) exact wrapping, GS V partial cut, `₹` → `Rs.` ASCII fallback, deterministic tests | Receipt fidelity | `escpos.rs` |
+| D12 | `PrinterDeviceType = 'bluetooth' \| 'usb'` for `PrinterInfo.type`; `PrinterType = 'none' \| 'bluetooth' \| 'usb'` for `StoreSettingsHardware.printerType` | Type safety | posApi.ts, lib.rs |
+| D13 | `ScanResolution` `'variant'` items include `unit`; Select Variant sheet shows unit | Complete disambiguation UI | posApi.ts, App.tsx |
+| D14 | Rust IPC structs use `#[serde(rename_all = "camelCase")]` (field names) + `#[serde(tag = "type")]` (variant tag) so JSON matches TS 1:1 | No mapper drift | lib.rs, posApi.ts |
+| D15 | `PrinterNotConfigured` / `printer_not_configured` added to `PosApiErrorCode` (Rust + TS) | Distinct typed error for unconfigured printer | lib.rs, posApi.ts |
+| D16 | HID scanner is **gated** off when any sheet is open (`settingsOpen`, `variantModalOpen`, `checkoutOpen`) | Testing a scanner in Settings must not add to cart | BillScreen `useHidScanner` |
+| D17 | Auto-print result listener is hoisted to the **top-level `App` shell** (not `CheckoutSheet`) | `CheckoutSheet` unmounts on close; listener must survive | App.tsx |
+| D18 | **Option A (locked):** scanning a batch QR locks `batchId` onto the cart line | Batch-exact scans deduct from that batch at checkout (FEFO locked-batch path) | `cart_add_core`/`cart_add` (`batch_id: Option<String>`), `PosApi.addToCart(..., batchId?)`, `BillScreen.handleScan` (§4.9) |
+
+## 3. TypeScript Contract (`apps/pos/src/services/posApi.ts`) — Additions
+
+### 3.1 New Types (single source of truth — no duplicates)
+
+```typescript
+export type PrinterDeviceType = 'bluetooth' | 'usb';
+export type PrinterType = 'none' | 'bluetooth' | 'usb';
+export type PaperWidth = 58 | 80;
+
+export interface PrinterInfo {
+  readonly id: string;
+  readonly name: string;
+  readonly type: PrinterDeviceType;
+  readonly address: string;      // BT MAC on Android, USB device path / OS queue on Desktop
+  readonly paperWidth: PaperWidth;
+}
+
+export interface StoreSettingsHardware {
+  readonly printerType: PrinterType;
+  readonly printerName: string;
+  readonly printerAddress: string;
+  readonly paperWidth: PaperWidth;
+  readonly autoPrint: boolean;
+}
+
+export interface StoreSettings {
+  readonly id: string;
+  readonly shopName: string;
+  readonly upiId: string | null;
+  readonly phone: string | null;
+  readonly address: string | null;
+  readonly gstin: string | null;
+  readonly updatedAt: string;
+  readonly hardware: StoreSettingsHardware; // NEW (nested)
+}
+
+// Scan resolution — 4 variants, mirrors Rust `ScanResolution` 1:1
+export type ScanResolution =
+  | { type: 'batch'; productId: string; productName: string; sku: string; batchId: string; batchCode: string }
+  | { type: 'product'; productId: string; productName: string; sku: string; batchId: null; batchCode: null }
+  | { type: 'variant'; products: readonly ScanVariantItem[] }
+  | { type: 'not_found'; code: string };
+
+export interface ScanVariantItem {
+  readonly productId: string;
+  readonly productName: string;
+  readonly sku: string;
+  readonly stockQty: number;
+  readonly unitPricePaise: number;
+  readonly unit: string;
+}
+
+export interface PrintResult {
+  readonly success: boolean;
+  readonly message?: string;
+}
+```
+
+### 3.2 Extended `PosApiErrorCode` (Rust + TS)
+
+```typescript
+export type PosApiErrorCode =
+  | 'invalid_qty' | 'invalid_amount' | 'invalid_gst_rate' | 'invalid_payment_mode'
+  | 'not_found' | 'empty_cart' | 'customer_required'
+  | 'max_cart_items' | 'max_held_bills' | 'max_products' | 'not_implemented'
+  | 'printer_not_configured';   // NEW (b-04)
+```
+
+Rust:
+```rust
+#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub enum PosApiErrorCode {
+    // ... existing variants ...
+    PrinterNotConfigured,   // NEW (b-04)
+}
+```
+
+### 3.3 Extended PosApi Interface
+
+```typescript
+listPrinters(): Promise<Result<readonly PrinterInfo[]>>;
+printReceipt(invoiceId: string): Promise<Result<PrintResult>>;
+printTestReceipt(): Promise<Result<PrintResult>>;
+getStoreSettings(): Promise<Result<StoreSettings>>; // now includes hardware
+updateStoreSettings(input: {
+  shopName?: string; upiId?: string | null; phone?: string | null;
+  address?: string | null; gstin?: string | null;
+  hardware?: Partial<StoreSettingsHardware>;
+}): Promise<Result<StoreSettings>>;
+resolveScanCode(code: string): Promise<Result<ScanResolution>>;
+// Additive (b-04 Option A — batch locking on batch scan):
+addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>>;
+```
+
+### 3.4 Exact `TauriPosApi` mappers (Rust → TS)
+
+Rust wire type (flat `StoreSettings`):
+```typescript
+export interface RustStoreSettings {
+  id: string; shop_name: string; upi_id: string | null; phone: string | null;
+  address: string | null; gstin: string | null; updated_at: string;
+  // b-04 hardware fields (flat, snake_case on the wire):
+  printer_type: string; printer_name: string; printer_address: string;
+  paper_width_mm: number; auto_print: boolean;
+}
+export interface RustNewStoreSettings {
+  shop_name?: string; upi_id?: string | null; phone?: string | null;
+  address?: string | null; gstin?: string | null;
+  printer_type?: string; printer_name?: string; printer_address?: string;
+  paper_width_mm?: number; auto_print?: boolean;
+}
+```
+
+**Mapper: flat Rust `StoreSettings` → nested TS `StoreSettings.hardware`:**
+```typescript
+export function toStoreSettings(r: RustStoreSettings): StoreSettings {
+  return {
+    id: r.id,
+    shopName: r.shop_name,
+    upiId: r.upi_id,
+    phone: r.phone,
+    address: r.address,
+    gstin: r.gstin,
+    updatedAt: r.updated_at,
+    hardware: {
+      printerType: (r.printer_type === 'bluetooth' || r.printer_type === 'usb') ? r.printer_type : 'none',
+      printerName: r.printer_name,
+      printerAddress: r.printer_address,
+      paperWidth: r.paper_width_mm === 80 ? 80 : 58,
+      autoPrint: r.auto_print === true,
+    },
+  };
+}
+
+export function fromNewStoreSettings(ts: {
+  shopName?: string; upiId?: string | null; phone?: string | null;
+  address?: string | null; gstin?: string | null;
+  hardware?: Partial<StoreSettingsHardware>;
+}): RustNewStoreSettings {
+  const out: RustNewStoreSettings = {};
+  if ('shopName' in ts && ts.shopName !== undefined) out.shop_name = ts.shopName;
+  if ('upiId' in ts) out.upi_id = ts.upiId ?? null;
+  if ('phone' in ts) out.phone = ts.phone ?? null;
+  if ('address' in ts) out.address = ts.address ?? null;
+  if ('gstin' in ts) out.gstin = ts.gstin ?? null;
+  const h = ts.hardware;
+  if (h && 'printerType' in h && h.printerType !== undefined) out.printer_type = h.printerType;
+  if (h && 'printerName' in h && h.printerName !== undefined) out.printer_name = h.printerName;
+  if (h && 'printerAddress' in h && h.printerAddress !== undefined) out.printer_address = h.printerAddress;
+  if (h && 'paperWidth' in h && h.paperWidth !== undefined) out.paper_width_mm = h.paperWidth;
+  if (h && 'autoPrint' in h && h.autoPrint !== undefined) out.auto_print = h.autoPrint;
+  return out;
+}
+```
+
+**Mapper: Rust `ScanResolution` (camelCase wire) → TS `ScanResolution`:** Rust already emits `camelCase` field names + a `"type"` tag, so the wire value already matches the TS union 1:1 — **no field mapping is needed**:
+```typescript
+// Rust wire for the 'variant' case:
+// { "type": "variant", "products": [{ "productId": "...", "productName": "...",
+//   "sku": "...", "stockQty": 10.0, "unitPricePaise": 2800, "unit": "pcs" }] }
+// → TS ScanResolution 'variant' case, directly assignable.
+async resolveScanCode(code: string): Promise<Result<ScanResolution>> {
+  const r = await this.invokeCommand<PosResult<ScanResolution>>('resolve_scan_code', { code });
+  return r;
+}
+```
+
+**Mapper: Rust `PrinterInfo` (camelCase wire) → TS `PrinterInfo`:**
+```typescript
+// Rust wire: { "id": "...", "name": "...", "type": "bluetooth",
+//              "address": "...", "paperWidth": 58 }
+// → TS PrinterInfo, directly assignable.
+async listPrinters(): Promise<Result<readonly PrinterInfo[]>> {
+  const r = await this.invokeCommand<PosResult<PrinterInfo[]>>('list_printers', {});
+  return r;
+}
+```
+
+### 3.5 MockPosApi Extensions
+
+```typescript
+function defaultStoreSettings(): StoreSettings {
+  return {
+    id: '1', shopName: 'Hal-Khata', upiId: null, phone: null, address: null, gstin: null,
+    updatedAt: new Date().toISOString(),
+    hardware: { printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false },
+  };
+}
+
+const MOCK_PRINTERS: PrinterInfo[] = [
+  { id: 'mock-bt-1', name: 'RPP02N (Mock)', type: 'bluetooth', address: '00:11:22:33:44:55', paperWidth: 58 },
+  { id: 'mock-usb-1', name: 'USB Printer (Mock)', type: 'usb', address: '/dev/ttyUSB0', paperWidth: 80 },
+];
+```
+
+`MockPosApi.resolveScanCode` mirrors the Rust 4-variant logic:
+- batch_code exact → `{ type: 'batch', ... }`
+- sku exact → `{ type: 'product', ... }`
+- barcode matches: 0 → `{ type: 'not_found', code }`; 1 → `{ type: 'product', ... }`; 2+ → `{ type: 'variant', products: [...] }` (each item includes `unit`)
+
+## 4. Rust Contract (`apps/pos/src-tauri/src/lib.rs`)
+
+### 4.1 Migration `0004_counter_hardware.sql` — SOLE source of hardware columns
+
+```sql
+PRAGMA foreign_keys = ON;
+
+ALTER TABLE store_settings ADD COLUMN printer_type TEXT NOT NULL DEFAULT 'none';
+ALTER TABLE store_settings ADD COLUMN printer_name TEXT NOT NULL DEFAULT '';
+ALTER TABLE store_settings ADD COLUMN printer_address TEXT NOT NULL DEFAULT '';
+ALTER TABLE store_settings ADD COLUMN paper_width_mm INTEGER NOT NULL DEFAULT 58;
+ALTER TABLE store_settings ADD COLUMN auto_print INTEGER NOT NULL DEFAULT 0;
+
+-- CHECK constraints via triggers (SQLite has no ALTER TABLE ADD CONSTRAINT)
+CREATE TRIGGER IF NOT EXISTS store_settings_paper_width_check
+BEFORE UPDATE ON store_settings
+FOR EACH ROW WHEN NEW.paper_width_mm NOT IN (58, 80)
+BEGIN
+    SELECT RAISE(ABORT, 'Invalid paper_width_mm');
+END;
+
+CREATE TRIGGER IF NOT EXISTS store_settings_printer_type_check
+BEFORE UPDATE ON store_settings
+FOR EACH ROW WHEN NEW.printer_type NOT IN ('none', 'bluetooth', 'usb')
+BEGIN
+    SELECT RAISE(ABORT, 'Invalid printer_type');
+END;
+```
+
+`ensure_columns` in `lib.rs` keeps **only the 8 pre-b-04 columns** (no hardware `ALTER TABLE`):
+```rust
+async fn ensure_columns(pool: &SqlitePool) -> Result<(), String> {
+    let wanted: [(&str, &str, &str); 8] = [
+        ("products", "image_path", "ALTER TABLE products ADD COLUMN image_path TEXT"),
+        ("products", "barcode", "ALTER TABLE products ADD COLUMN barcode TEXT"),
+        ("invoices", "invoice_no", "ALTER TABLE invoices ADD COLUMN invoice_no TEXT NOT NULL DEFAULT 'INV-0001'"),
+        ("invoice_items", "batch_id", "ALTER TABLE invoice_items ADD COLUMN batch_id TEXT REFERENCES product_batches(id)"),
+        ("invoice_items", "cost_price_paise", "ALTER TABLE invoice_items ADD COLUMN cost_price_paise INTEGER"),
+        ("cart_items", "batch_id", "ALTER TABLE cart_items ADD COLUMN batch_id TEXT"),
+        ("cart_items", "cost_price_paise", "ALTER TABLE cart_items ADD COLUMN cost_price_paise INTEGER"),
+        ("products", "updated_at", "ALTER TABLE products ADD COLUMN updated_at TEXT NOT NULL DEFAULT ''"),
+    ];
+    // ... unchanged pragma_table_info guard loop ...
+}
+```
+
+### 4.2 Extended structs — serde `camelCase` (field names) + `tag = "type"` (variant tag)
+
+```rust
+#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct StoreSettings {
+    pub id: String,
+    pub shop_name: String,
+    pub upi_id: Option<String>,
+    pub phone: Option<String>,
+    pub address: Option<String>,
+    pub gstin: Option<String>,
+    pub updated_at: String,
+    // Hardware (b-04)
+    pub printer_type: String,      // "none" | "bluetooth" | "usb"
+    pub printer_name: String,
+    pub printer_address: String,
+    pub paper_width_mm: i64,       // 58 or 80
+    pub auto_print: bool,
+}
+
+#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "snake_case")]
+pub struct NewStoreSettings {
+    pub shop_name: Option<String>,
+    pub upi_id: Option<String>,
+    pub phone: Option<String>,
+    pub address: Option<String>,
+    pub gstin: Option<String>,
+    pub printer_type: Option<String>,
+    pub printer_name: Option<String>,
+    pub printer_address: Option<String>,
+    pub paper_width_mm: Option<i64>,
+    pub auto_print: Option<bool>,
+}
+
+// camelCase fields so the wire matches TS 1:1 (no mapper needed).
+#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct PrinterInfo {
+    pub id: String,
+    pub name: String,
+    pub r#type: PrinterDeviceType,   // "bluetooth" | "usb"
+    pub address: String,
+    pub paper_width: i64,             // 58 | 80  → wire "paperWidth"
+}
+
+#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub enum PrinterDeviceType {
+    Bluetooth,
+    Usb,
+}
+
+#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct PrintResult {
+    pub success: bool,
+    pub message: Option<String>,
+}
+
+// `PartialEq` only (no `Eq`): ScanVariantItem holds `stock_qty: f64`.
+#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
+#[serde(tag = "type", rename_all = "snake_case")]
+pub enum ScanResolution {
+    #[serde(rename_all = "camelCase")]
+    Batch {
+        product_id: String,
+        product_name: String,
+        sku: String,
+        batch_id: String,
+        batch_code: String,
+    },
+    #[serde(rename_all = "camelCase")]
+    Product {
+        product_id: String,
+        product_name: String,
+        sku: String,
+        batch_id: Option<String>,
+        batch_code: Option<String>,
+    },
+    #[serde(rename_all = "camelCase")]
+    Variant {
+        products: Vec<ScanVariantItem>,
+    },
+    #[serde(rename_all = "camelCase")]
+    NotFound {
+        code: String,
+    },
+}
+
+#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
+#[serde(rename_all = "camelCase")]
+pub struct ScanVariantItem {
+    pub product_id: String,
+    pub product_name: String,
+    pub sku: String,
+    pub stock_qty: f64,
+    pub unit_price_paise: i64,
+    pub unit: String,
+}
+```
+
+### 4.3 ESC/POS byte builder (`escpos.rs` — new module)
+
+```rust
+pub struct EscPosBuilder { paper_width: PaperWidth, buffer: Vec<u8> }
+
+#[derive(Debug, Clone, Copy, PartialEq, Eq)]
+pub enum PaperWidth { Mm58, Mm80 }
+
+impl EscPosBuilder {
+    pub fn new(width: PaperWidth) -> Self;
+    pub fn init(&mut self) -> &mut Self;              // ESC @
+    pub fn align_center(&mut self) -> &mut Self;      // ESC a 1
+    pub fn align_left(&mut self) -> &mut Self;        // ESC a 0
+    pub fn bold_on(&mut self) -> &mut Self;           // ESC E 1
+    pub fn bold_off(&mut self) -> &mut Self;          // ESC E 0
+    pub fn double_height_on(&mut self) -> &mut Self;  // GS ! 0x11
+    pub fn double_height_off(&mut self) -> &mut Self; // GS ! 0x00
+    pub fn feed_lines(&mut self, n: u8) -> &mut Self; // ESC d n
+    pub fn cut_partial(&mut self) -> &mut Self;       // GS V 1
+    pub fn text(&mut self, text: &str) -> &mut Self;  // wraps to paper columns
+    pub fn build(self) -> Vec<u8>;
+}
+
+fn wrap_text(text: &str, cols: usize) -> Vec<String>;
+fn sanitize_escpos_text(text: &str) -> String;       // ₹ → "Rs." + printable-ASCII fallback
+fn format_invoice_receipt(builder: &mut EscPosBuilder, invoice: &Invoice, store: &StoreSettings, products: &[Product]) -> Vec<u8>;
+
+#[cfg(test)]
+mod tests {
+    #[test] fn test_58mm_header_wrapping();
+    #[test] fn test_80mm_item_wrapping();
+    #[test] fn test_exact_byte_sequence_init_cut();
+    #[test] fn test_58mm_vs_80mm_column_counts();
+    #[test] fn test_rupee_symbol_fallback();
+}
+```
+
+### 4.4 Printer transport (`printer.rs` — new module, pure Rust + JNI)
+
+```rust
+#[derive(Debug, Clone)]
+pub struct PrinterError(pub String);
+
+impl std::fmt::Display for PrinterError {
+    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { write!(f, "{}", self.0) }
+}
+impl std::error::Error for PrinterError {}
+
+trait PrinterTransport: Send + Sync {
+    fn write(&self, data: &[u8]) -> Result<(), PrinterError>;
+    fn flush(&self) -> Result<(), PrinterError>;
+}
+
+// Desktop USB CDC/ACM serial via the `serialport` crate (v4).
+struct UsbSerialTransport { port: Box<dyn serialport::SerialPort> }
+
+// Desktop OS raw print queue: `lp -d <queue>` (Linux) / `winspool` (Windows).
+struct OsRawTransport { queue: String }
+
+// Android Bluetooth Classic SPP (RFCOMM) via JNI bridge to the in-repo Kotlin helper.
+struct BluetoothSppTransport { socket: std::os::android::net::BluetoothSocket }
+
+fn create_transport(settings: &StoreSettings) -> Result<Box<dyn PrinterTransport>, PrinterError>;
+```
+
+**Android Bluetooth Classic SPP (RFCOMM) requirements — implemented in-repo:**
+- `AndroidManifest.xml` permissions:
+  ```xml
+  <uses-permission android:name="android.permission.BLUETOOTH" android:maxSdkVersion="30" />
+  <uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
+  <uses-permission android:name="android.permission.BLUETOOTH_SCAN" />
+  ```
+- SPP service UUID: `00001101-0000-1000-8000-00805F9B34FB`
+- Kotlin helper (in-repo, under `src-tauri/gen/android/`): enumerate bonded devices via `BluetoothAdapter.getBondedDevices()`, open an RFCOMM socket, write bytes to the `OutputStream`.
+- Desktop serial ports enumerated via `serialport::available_ports()`.
+
+### 4.5 New Tauri commands
+
+```rust
+#[tauri::command]
+async fn list_printers(app: AppHandle, state: State<'_, DbState>) -> Result<PosResult<Vec<PrinterInfo>>, String>;
+
+#[tauri::command]
+async fn print_receipt(app: AppHandle, state: State<'_, DbState>, invoice_id: String) -> Result<PosResult<PrintResult>, String>;
+
+#[tauri::command]
+async fn print_test_receipt(app: AppHandle, state: State<'_, DbState>) -> Result<PosResult<PrintResult>, String>;
+
+#[tauri::command]
+async fn store_settings_update(state: State<'_, DbState>, input: NewStoreSettings) -> Result<PosResult<StoreSettings>, String>;
+```
+
+### 4.6 `resolve_scan_code_core` — 4-variant resolution
+
+```rust
+async fn resolve_scan_code_core(state: &DbState, code: &str) -> PosResult<ScanResolution> {
+    let code = code.trim();
+    if code.is_empty() {
+        return PosResult::err(PosApiErrorCode::NotFound, "Scan code not found");
+    }
+    // 1. batch_code exact match → ScanResolution::Batch
+    // 2. sku exact match      → ScanResolution::Product
+    // 3. barcode matches:
+    //      0 → ScanResolution::NotFound { code }
+    //      1 → ScanResolution::Product
+    //      2+ → ScanResolution::Variant { products: [...] }  (each item carries unit)
+}
+```
+
+### 4.7 Checkout auto-print hook (non-blocking, event from the Tauri command)
+
+The `printer:auto-print-result` event payload is **exactly `PrintResult`**
+(`{ success: bool, message: Option<String> }`) — NOT `PosResult<PrintResult>` — so it
+matches the frontend `listen<PrintResult>('printer:auto-print-result', ...)` listener 1:1.
+`PosResult<PrintResult>` is unwrapped before emitting.
+
+```rust
+// In the `checkout` Tauri command, AFTER checkout_core returns Ok:
+if let Ok(settings) = store_settings_get_core(&state).await {
+    if settings.auto_print {
+        let app_handle = app_handle.clone();
+        let invoice_id = inv.id.clone();
+        let state_for_print = state.inner().clone();
+        let printer_type = settings.printer_type.clone();
+        tokio::spawn(async move {
+            // Normalize PosResult<PrintResult> -> PrintResult before emitting.
+            let payload: PrintResult = if printer_type == "none" {
+                PrintResult {
+                    success: false,
+                    message: Some(
+                        "Auto-print enabled, but no printer is configured in Store Settings.".into(),
+                    ),
+                }
+            } else {
+                match print_receipt_core(&state_for_print, &invoice_id).await {
+                    Ok(pr) => pr,
+                    Err(err) => PrintResult {
+                        success: false,
+                        message: Some(err.message),
+                    },
+                }
+            };
+            let _ = app_handle.emit("printer:auto-print-result", payload);
+        });
+    }
+}
+```
+
+**Event payload contract (frontend ↔ backend, 1:1):**
+
+| Rust value | Emitted JSON | TS type |
+|------------|--------------|---------|
+| `PrintResult { success: true, message: None }` | `{ "success": true, "message": null }` | `PrintResult` |
+| `PrintResult { success: false, message: Some(msg) }` | `{ "success": false, "message": "<msg>" }` | `PrintResult` |
+
+Frontend listener (§7.1) consumes exactly this shape:
+```typescript
+listen<PrintResult>('printer:auto-print-result', (event) => {
+  // event.payload is PrintResult — NOT PosResult<PrintResult>
+  if (!event.payload.success) {
+    setGlobalError(`Print failed: ${event.payload.message ?? 'Printer offline'}`);
+  }
+})
+```
+
+### 4.8 SQL Integer ↔ Bool conversion in `store_settings_update_core`
+
+```rust
+let auto_print_int = if input.auto_print.unwrap_or(current.auto_print) { 1 } else { 0 };
+// fetch: let auto_print = row.get::<i64, _>("auto_print") != 0;
+```
+
+### 4.9 Option A — batch locking on batch scan (additive `batchId`)
+
+```typescript
+// TS (§3.3): additive optional parameter on the pre-existing PosApi method.
+addToCart(productId: string, qty: number, batchId?: string | null): Promise<Result<CartItem[]>>;
+```
+
+```rust
+// Rust: optional locked batch on cart_add_core / cart_add.
+async fn cart_add_core(state: &DbState, product_id: String, qty: f64, batch_id: Option<String>) -> PosResult<Vec<CartItem>>;
+#[tauri::command]
+async fn cart_add(app: AppHandle, product_id: String, qty: f64, batch_id: Option<String>) -> Result<PosResult<Vec<CartItem>>, String>;
+```
+
+Semantics: when `batch_id` is `Some`, it must exist in `product_batches` for that
+product (else typed `not_found`, cart unchanged) and is written to
+`cart_items.batch_id` (insert + `ON CONFLICT` update), so checkout deducts from
+the locked batch. `None` preserves any existing line batch. Frontend:
+`BillScreen.handleScan` passes `res.value.batchId` only on the `'batch'` variant
+(`addAndRefocus(res.value.productId, res.value.batchId)`); `MockPosApi` mirrors
+the same validation/locking.
+
+## 5. Migration `0004_counter_hardware.sql` (reference copy — see §4.1)
+
+The SQL in §4.1 is the verbatim file content; it is **not** duplicated here.
+
+## 6. Paired Assertion Airlocks & Bounded Error Cases
+
+| Boundary | Condition | Error Code (`PosApiErrorCode`) | Location |
+|----------|-----------|----------------------------------|----------|
+| `print_receipt` / `print_test_receipt` | `printer_type == "none"` or empty `printer_address` | `printer_not_configured` | `printer.rs` → `PosApiErrorCode::PrinterNotConfigured` |
+| `print_receipt` | Printer offline / out of range / write failure | `invalid_amount` (message carries the transport error) — **never rolls back checkout** | `printer.rs` |
+| `resolve_scan_code` | `code` empty | `not_found` | lib.rs + Mock |
+| `resolve_scan_code` | Barcode 2+ matches | **not an error** — returns `ScanResolution::Variant` | lib.rs + Mock |
+| `list_printers` | No printers paired | **not an error** — returns empty array | lib.rs |
+| `update_store_settings` | `printer_type` not in {none, bluetooth, usb} | `invalid_amount` | lib.rs (app-level check) + SQLite trigger |
+| `update_store_settings` | `paper_width_mm` not in {58, 80} | `invalid_amount` | lib.rs (app-level check) + SQLite trigger |
+| `checkout` | `auto_print=true` but `printer_type == "none"` | Skip print; emits `PrintResult { success: false, message: Some("Auto-print enabled, but no printer is configured in Store Settings.") }`; checkout succeeds | `checkout` command (§4.7) |
+
+**Bound:** `MAX_PRINTERS_DISCOVERED = 64` — `list_printers` truncates the discovered list to 64 entries.
+
+## 7. UI Contract (`apps/pos/src/App.tsx`)
+
+### 7.1 App shell — hoisted auto-print listener (D17)
+
+```tsx
+// In the TOP-LEVEL App component (sibling of CheckoutSheet — NOT inside it,
+// because CheckoutSheet unmounts when it closes).
+useEffect(() => {
+  let unlisten: (() => void) | undefined;
+  listen<PrintResult>('printer:auto-print-result', (event) => {
+    if (!event.payload.success) {
+      setGlobalError(`Print failed: ${event.payload.message ?? 'Printer offline'}`);
+    }
+  }).then((fn) => { unlisten = fn; });
+  return () => { unlisten?.(); };
+}, []);
+```
+
+### 7.2 Store Settings — Counter Hardware card + scanner test
+
+```tsx
+function StoreSettingsSheet({ api, settings, isOpen, onOpenChange, onSaved, isMobile }) {
+  const [shopName, setShopName] = useState("");
+  const [upiId, setUpiId] = useState("");
+  const [phone, setPhone] = useState("");
+  const [address, setAddress] = useState("");
+  const [gstin, setGstin] = useState("");
+  const [hardware, setHardware] = useState<StoreSettingsHardware>({
+    printerType: 'none', printerName: '', printerAddress: '', paperWidth: 58, autoPrint: false,
+  });
+  const [printers, setPrinters] = useState<readonly PrinterInfo[]>([]);
+  const [scannerTestValue, setScannerTestValue] = useState("");   // NEW: local state
+  const { error, notice, setError, run } = useAction();
+
+  // Rules of Hooks: unconditional, top-level call; `enabled` gates the listener.
+  useHidScanner({
+    enabled: isOpen && !isMobile,
+    onScan: (code) => setScannerTestValue(code),
+  });
+
+  // ... existing settings hydration useEffect ...
+
+  const refreshPrinters = async () => {
+    const res = await api.listPrinters();
+    if (res.ok) setPrinters(res.value); else setError(res.error.message);
+  };
+
+  return (
+    <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label="Store Settings" padding={4} height="tall">
+      <VStack gap={3}>
+        <Heading level={2}>Store Settings</Heading>
+        <Feedback message={error} isError />
+        <Feedback message={notice} />
+        {/* ... existing shop/upi/phone/address/gstin fields ... */}
+
+        <Section>
+          <VStack gap={3}>
+            <Heading level={2}>Counter Hardware</Heading>
+
+            <Selector
+              label="Paper Width"
+              options={[
+                { value: "58", label: "58mm (32 chars)" },
+                { value: "80", label: "80mm (48 chars)" },
+              ]}
+              value={String(hardware.paperWidth)}
+              onChange={(v) => setHardware({ ...hardware, paperWidth: v === "80" ? 80 : 58 })}
+            />
+
+            <HStack gap={2} wrap="wrap" vAlign="center">
+              <Text type="label">Printer</Text>
+              <Button label="Scan / Refresh Printers" size="lg" variant="secondary" onClick={() => void refreshPrinters()} />
+            </HStack>
+            {printers.length === 0 && (
+              <Text type="body" color="secondary">No printers found. Pair a Bluetooth printer (Android) or connect a USB printer (Desktop).</Text>
+            )}
+            <List hasDividers>
+              {printers.map((p) => (
+                <ListItem key={p.id} label={p.name}
+                  description={`${p.type === 'bluetooth' ? 'Bluetooth' : 'USB'} • ${p.address} • ${p.paperWidth}mm`}
+                  endContent={
+                    <Button
+                      label={hardware.printerAddress === p.address ? `Selected ${p.name}` : `Select ${p.name}`}
+                      size="lg"
+                      variant={hardware.printerAddress === p.address ? 'primary' : 'secondary'}
+                      onClick={() => setHardware({
+                        ...hardware, printerType: p.type, printerAddress: p.address, printerName: p.name,
+                      })}
+                    />
+                  } />
+              ))}
+            </List>
+
+            <Button label="Save & Test Print" size="lg" variant="primary" onClick={async () => {
+              const saved = await run(() => api.updateStoreSettings({ hardware }), "Settings saved");
+              if (saved?.ok) {
+                const test = await api.printTestReceipt();
+                if (!test.ok) setError(test.error.message);
+              }
+            }} />
+
+            <HStack gap={2} vAlign="center" wrap="wrap">
+              <Text type="label">Auto-Print on Checkout</Text>
+              <Button
+                label={hardware.autoPrint ? "Auto-Print ON" : "Auto-Print OFF"}
+                variant={hardware.autoPrint ? 'primary' : 'ghost'}
+                size="lg"
+                onClick={() => setHardware({ ...hardware, autoPrint: !hardware.autoPrint })}
+              />
+            </HStack>
+
+            <VStack gap={1}>
+              <Text type="label">Desktop Scanner Test</Text>
+              <TextInput label="Scan a barcode" value={scannerTestValue} onChange={setScannerTestValue} isReadOnly />
+              <Text type="body" color={scannerTestValue ? "success" : "secondary"}>
+                {scannerTestValue ? `Last scan OK: ${scannerTestValue}` : "Waiting for scan..."}
+              </Text>
+            </VStack>
+          </VStack>
+        </Section>
+      </VStack>
+    </BottomSheet>
+  );
+}
+```
+
+### 7.3 BillScreen — mobile camera scan overlay + gated HID scanner
+
+```tsx
+function BillScreen({ api, products, cart, heldBills, customers, refresh, lastInvoice,
+                      storeSettings, onCheckout, onNewBill,
+                      settingsOpen, variantModalOpen, checkoutOpen, isMobile }) {
+  const [query, setQuery] = useState("");
+  const [isScanning, setIsScanning] = useState(false);
+  const [variantModalOpenState, setVariantModalOpen] = useState(false);
+  const [variantProducts, setVariantProducts] = useState<readonly ScanVariantItem[]>([]);
+
+  // HID wedge is gated OFF whenever any sheet/modal is open (D16).
+  useHidScanner({
+    enabled: !isMobile && !settingsOpen && !variantModalOpenState && !checkoutOpen,
+    minBurstChars: 4,
+    maxInterKeystrokeMs: 45,
+    onScan: (code) => { void handleScan(code); },
+  });
+
+  const startMobileScan = async () => {
+    if (!isMobile) return;
+    setIsScanning(true);
+    document.documentElement.classList.add('scanning');
+    document.body.classList.add('scanning');
+    try {
+      const result = await scan({
+        windowed: true,
+        formats: ['QRCode', 'EAN13', 'EAN8', 'Code128', 'UPCA'],
+      });
+      if (result?.content) await handleScan(result.content);
+    } catch (err: unknown) {
+      const msg = err instanceof Error ? err.message : String(err);
+      if (!msg.toLowerCase().includes('cancel')) setError("Failed to scan barcode");
+    } finally {
+      document.documentElement.classList.remove('scanning');
+      document.body.classList.remove('scanning');
+      setIsScanning(false);
+    }
+  };
+
+  const stopMobileScan = async () => {
+    try { await cancel(); }
+    catch { /* already closed */ }
+    finally {
+      document.documentElement.classList.remove('scanning');
+      document.body.classList.remove('scanning');
+      setIsScanning(false);
+    }
+  };
+
+  const handleScan = async (code: string) => {
+    const res = await api.resolveScanCode(code);
+    if (!res.ok) { setError(res.error.message); return; }
+    switch (res.value.type) {
+      case 'batch':
+        await addAndRefocus(res.value.productId, res.value.batchId);
+        break;
+      case 'product':
+        await addAndRefocus(res.value.productId);
+        break;
+      case 'variant':
+        setVariantProducts(res.value.products);
+        setVariantModalOpen(true);
+        break;
+      case 'not_found':
+        setError(`No item found for code ${res.value.code}`);
+        break;
+    }
+  };
+
+  // Inline scan button — mobile opens the camera overlay; desktop uses HID.
+  <Button label="Scan barcode" variant="ghost" size="lg" isIconOnly
+    icon={<ScanBarcode size={20} />} onClick={() => { void startMobileScan(); }} />
+
+  // Mobile scanning overlay — Astryx primitives + tokens only (no raw hex/px/rgba).
+  {isMobile && isScanning && (
+    <VStack gap={3} padding={4} width="100%" height="100%"
+      style={{ position: 'fixed', inset: 0, zIndex: 1000, alignItems: 'center', justifyContent: 'center' }}>
+      <Heading level={3}>Scanning</Heading>
+      <Text type="body" color="secondary">Point the camera at a barcode or QR code</Text>
+      <Button label="Cancel Scan" variant="secondary" size="lg" onClick={() => { void stopMobileScan(); }} />
+    </VStack>
+  )}
+
+  <BottomSheet isOpen={variantModalOpenState} onOpenChange={setVariantModalOpen}
+    label="Select Variant" padding={4}>
+    <VStack gap={2}>
+      <Heading level={2}>Select Variant</Heading>
+      <Text type="body" color="secondary">Tap the correct variant to add to cart</Text>
+      <List hasDividers>
+        {variantProducts.map((p) => (
+          <ListItem key={p.productId} label={p.productName}
+            description={`${p.sku} • Stock ${p.stockQty} ${p.unit} • ${fmt(p.unitPricePaise)}`}
+            endContent={
+              <Button label={`Add ${p.productName}`} size="lg"
+                onClick={() => { setVariantModalOpen(false); void addAndRefocus(p.productId); }} />
+            } />
+        ))}
+      </List>
+    </VStack>
+  </BottomSheet>
+}
+```
+
+### 7.4 HID Scanner hook (`apps/pos/src/utils/scannerHook.ts`)
+
+```typescript
+export function useHidScanner({
+  onScan,
+  minBurstChars = 4,
+  maxBurstChars = 128,
+  maxInterKeystrokeMs = 45,
+  enabled = true,
+}: {
+  onScan: (code: string) => void;
+  minBurstChars?: number;
+  maxBurstChars?: number;
+  maxInterKeystrokeMs?: number;
+  enabled?: boolean;
+}) {
+  const [lastScan, setLastScan] = useState('');
+  const bufferRef = useRef('');
+  const overflowRef = useRef(false);
+  const lastKeyTimeRef = useRef(0);
+
+  useEffect(() => {
+    if (!enabled) return;
+    const handler = (e: KeyboardEvent) => {
+      if (e.ctrlKey || e.metaKey || e.altKey) return;          // ignore modifier combos
+      const active = document.activeElement;
+      if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) return;
+
+      const now = Date.now();
+      const interMs = now - lastKeyTimeRef.current;
+      lastKeyTimeRef.current = now;
+      if (interMs > maxInterKeystrokeMs) { bufferRef.current = ''; overflowRef.current = false; }   // gap → reset buffer
+
+      if (e.key === 'Enter') {
+        const code = bufferRef.current.trim();
+        const overflowed = overflowRef.current;
+        bufferRef.current = '';
+        overflowRef.current = false;
+        if (!overflowed && code.length >= minBurstChars) {
+          setLastScan(code);
+          onScan(code);
+          e.preventDefault();                                      // no stray submit
+        }
+        return;
+      }
+      if (e.key.length === 1) {
+        // Bounded burst: bufferRef never exceeds maxBurstChars (128); an
+        // over-long burst is discarded on Enter instead of scanning garbage.
+        if (bufferRef.current.length >= maxBurstChars) overflowRef.current = true;
+        else if (!overflowRef.current) bufferRef.current += e.key;
+      }
+    };
+    window.addEventListener('keydown', handler);
+    return () => window.removeEventListener('keydown', handler);
+  }, [onScan, minBurstChars, maxBurstChars, maxInterKeystrokeMs, enabled]);
+
+  return { lastScan };
+}
+```
+
+### 7.5 Bottom nav — equal flex via Grid
+
+```tsx
+<Grid columns={4} gap={0} width="100%">
+  {ROUTES.map((r) => (
+    <Button
+      key={r.path}
+      label={r.label}
+      size="lg"
+      variant={route === r.path ? 'primary' : 'ghost'}
+      icon={<r.Icon size={20} />}
+      width="100%"
+      onClick={() => navigate(r.path)()}
+    />
+  ))}
+</Grid>
+```
+Tabs: `Bill` (ReceiptText), `Stock` (Package), `Stats` (ChartColumn), `Khata` (NotebookPen).
+
+## 8. Verification Gate
+
+```bash
+just check
+cd apps/pos && npm run build && npx astryx doctor --built dist
+just verify
+grep '"identifier": "com.halkhata.pos"' apps/pos/src-tauri/tauri.conf.json
+```
+
+**Expected test counts:** Playwright ≥ 120 (existing 110 + hardware tests); Cargo ≥ 32 (existing 30 + ESC/POS + printer + migration tests).
+
+## 9. Sequential Atomic Execution Tasks
+
+- **Task 1: Migration 0004 + store_settings extension + Rust structs + error code**
+  - Write `0004_counter_hardware.sql` verbatim (§4.1); leave `ensure_columns` with the 8 pre-b-04 columns
+  - Extend `StoreSettings` / `NewStoreSettings`; add `PrinterNotConfigured` to `PosApiErrorCode` (Rust) and `PosApiErrorCode` union (TS)
+  - Update `store_settings_get/update` core + commands; validate `printer_type` / `paper_width_mm`
+  - Bump `MAX_MIGRATION_VERSION` to 4; Run `cargo check`
+
+- **Task 2: ESC/POS byte builder (`escpos.rs`) + deterministic tests**
+  - `EscPosBuilder`, `wrap_text`, `sanitize_escpos_text` (`₹` → `Rs.`), `format_invoice_receipt`
+  - Cargo tests: exact byte sequences, 32-col vs 48-col wrapping, rupee fallback
+  - Run `cargo test`
+
+- **Task 3: Printer transport + Tauri commands**
+  - `printer.rs`: `PrinterError`, `PrinterTransport`, `UsbSerialTransport` (serialport v4), `OsRawTransport` (lp/winspool), `BluetoothSppTransport` (JNI RFCOMM, UUID `00001101-0000-1000-8000-00805F9B34FB`)
+  - Android: manifest Bluetooth permissions + in-repo Kotlin helper
+  - Commands: `list_printers`, `print_receipt`, `print_test_receipt`; `MAX_PRINTERS_DISCOVERED = 64`
+  - Run `cargo check` + `npx tsc --noEmit`
+
+- **Task 4: `resolveScanCode` 4-variant resolution (Rust + Mock + TS)**
+  - Rust `ScanResolution` (camelCase fields + `tag = "type"`, `PartialEq` only); `MockPosApi` mirror
+  - TS `ScanResolution` union + mappers (§3.4)
+  - Run `cargo check` + `npx tsc --noEmit`
+
+- **Task 5: Auto-print hook + App-level listener**
+  - `checkout` command emits `printer:auto-print-result` after commit; App shell `useEffect` listener with Tauri v2 cleanup pattern
+  - Run `cargo test` + Playwright test
+
+- **Task 6: Store Settings Counter Hardware card + scanner test**
+  - Card per §7.2; `useHidScanner` called unconditionally at top level with `enabled`
+  - Run `just test-e2e` (both viewports)
+
+- **Task 7: Mobile camera overlay + Variant sheet**
+  - `@tauri-apps/plugin-barcode-scanner`; imperative `scan()`/`cancel()`; transparency class toggle; Astryx-token overlay
+  - Variant `BottomSheet` with `unit`
+  - Run `just test-e2e` (mobile-390x844)
+
+- **Task 8: Verification gate**
+  - `just verify`; `npm run build && npx astryx doctor --built dist`; identifier check
+  - All gates must pass clean
\ No newline at end of file
```

