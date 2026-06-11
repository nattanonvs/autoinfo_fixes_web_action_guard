# Changes (autoinfo_fixes_web_action_guard)

## Fixes included
- Fix Odoo Server Error `KeyError: 'form'` in `clean_action()` when an action dict returns `type='form'`
- Fix Web Client error when copying error dialog to clipboard while the document is not focused (`NotAllowedError: Document is not focused`)

## Implementation
- Server patch (Python): `hooks.py`
  - if `action.type in ('form', 'tree', 'kanban')` → convert to `ir.actions.act_window`
  - then call original `web.controllers.main.clean_action()`
- Web client patch (JS): `static/src/js/error_dialog_clipboard_guard.js`
  - guard `navigator.clipboard.writeText()` เมื่อแท็บไม่ focus
  - fallback เป็น `document.execCommand("copy")`
