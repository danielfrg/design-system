# Shared Design Rules

These rules apply to apps using the synced themes. Theme usage, stylesheet import order, and
syncing are documented in [README.md](README.md). Keep shared interaction requirements here;
app design docs should link to them rather than duplicate them.

## Mobile Input Focus

- On touch screens, every editable field must have a computed font size of at least 16 CSS px
  before focus. iOS Safari auto-zooms fields with smaller text; increasing the control's height
  or padding alone does not prevent it.
- This applies to searches, text inputs, textareas, native selects, and contenteditable fields,
  including compact controls and fields inside dialogs. Preserve larger inherited text sizes.
- Use the shared theme's `(pointer: coarse)` font-size floor. It belongs in generated component
  CSS, not gallery-only demo CSS. Never override it with smaller mobile text or a transform that
  visually shrinks the field. Fine-pointer desktop layouts keep their compact typography.
- Preserve pinch-to-zoom: keep `width=device-width, initial-scale=1` in the viewport meta tag;
  never add `user-scalable=no` or a restrictive `maximum-scale` to suppress focus zoom.
- For new or changed fields, check computed font sizes and focus behavior in phone portrait and
  landscape layouts, including dialogs. Verify on iOS Safari when a real device is available;
  desktop viewport emulation alone cannot prove that Safari will not auto-zoom.
