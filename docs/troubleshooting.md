# Troubleshooting

## Still seeing `KeyError: 'form'`
- Confirm the module is installed.
- Restart Odoo service.
- If problem persists, capture the action dict returned by the problematic button.

## Still seeing `NotAllowedError: Document is not focused`
- Confirm the module version is `15.0.1.0.2` or newer.
- Apps → Update Apps List → Upgrade module
- Restart Odoo service
- Hard refresh browser (Ctrl+F5)
- ทดสอบใหม่โดย “focus ที่แท็บ Odoo” แล้วกด copy อีกครั้ง

## Copy button does nothing
- บาง browser policy อาจบล็อก clipboard ในบางเงื่อนไข
- ให้ลอง focus แท็บ แล้วกด copy ใหม่
- ถ้ายังไม่ได้ ให้ลอง paste ใน Notepad เพื่อแยกปัญหา “คัดลอกไม่สำเร็จ” ออกจาก “วางไม่สำเร็จ”

## Login page shows “Style error / The style compilation failed”
- สาเหตุที่พบบ่อย: environment ไม่มี `libsass` และไม่มี `sassc` ทำให้ compile SCSS ไม่ได้
- แนวทางแก้:
  - ติดตั้ง `libsass` ใน python venv ที่ Odoo ใช้งาน (ตรวจสอบว่า `python -c "import sass"` ทำงานได้)
  - หรือ ติดตั้ง `sassc` ให้เรียกได้จาก PATH

## Notes
- This module prevents crash but cannot fix the original module that returns an invalid action dict.
- It converts the action to `ir.actions.act_window` when possible.
