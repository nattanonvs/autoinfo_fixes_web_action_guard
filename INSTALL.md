# Installation (autoinfo_fixes_web_action_guard)

## 1) Deploy addon
- Copy folder `autoinfo_fixes_web_action_guard` to `/var/odoo/custom15_autoinfo/`
- Ensure Odoo config includes `/var/odoo/custom15_autoinfo` in `addons_path`

## 2) Install module
- Restart Odoo
- Apps → Update Apps List
- Install `AUTO-INFO : Fixes Web Action Guard`
- Restart Odoo once more after installation in production environments

## 3) Verify
- ทำขั้นตอนเดิมที่เคยทำให้เกิด `KeyError: 'form'`
- ผลที่คาดหวัง: ไม่ล้มด้วย KeyError (จะทำงานต่อหรือขึ้น error ที่อ่านง่ายกว่า)
- เพิ่มเติม: ทดสอบปุ่ม “Copy the full error to clipboard” ใน error dialog ว่าไม่เกิด UncaughtPromiseError ใน console
