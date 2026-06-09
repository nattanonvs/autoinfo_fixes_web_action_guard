# Installation (autoinfo_fixes_web_action_guard)

## 1) Deploy addon
- Copy folder `autoinfo_fixes_web_action_guard` to your addons path (แนะนำ `/var/odoo/custom15_autoinfo/`)

## 2) Install module
- Restart Odoo
- Apps → Update Apps List
- Install “AUTO INFO - Fixes: Web Action Guard”

## 3) Verify
- ทำขั้นตอนเดิมที่เคยทำให้เกิด `KeyError: 'form'`
- ผลที่คาดหวัง: ไม่ล้มด้วย KeyError (จะทำงานต่อหรือขึ้น error ที่อ่านง่ายกว่า)
- เพิ่มเติม: ทดสอบปุ่ม “Copy the full error to clipboard” ใน error dialog ว่าไม่เกิด UncaughtPromiseError ใน console
