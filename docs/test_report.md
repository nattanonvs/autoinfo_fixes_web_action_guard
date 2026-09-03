# Test Report

## Scope
- ตรวจสอบโมดูล `autoinfo_fixes_web_action_guard` ในฐานะ standalone add-on
- เน้นทั้งฝั่ง Server patch และ Web Client patch

## Environment
- Odoo 15
- Deployment path มาตรฐาน: `/var/odoo/custom15_autoinfo`
- Module version: `15.0.1.0.4`

## Test Cases
1. ติดตั้งโมดูลผ่าน Apps แล้ว restart Odoo
   - ผลที่คาดหวัง: โมดูลติดตั้งได้และระบบเปิดใช้งานต่อได้ตามปกติ
2. ถอนโมดูลแล้ว restart Odoo
   - ผลที่คาดหวัง: ระบบหลักยังทำงานต่อได้ โดยไม่มี dependency ค้างจากโมดูลนี้
3. ทดสอบ action dict ที่มี `type=form`
   - ผลที่คาดหวัง: ไม่เกิด `KeyError: 'form'` ใน `clean_action()`
4. ทดสอบกด `Copy the full error to clipboard` ขณะหน้า Odoo focus
   - ผลที่คาดหวัง: คัดลอกข้อมูลได้ตามปกติ
5. ทดสอบกด copy ขณะ document ไม่ focus
   - ผลที่คาดหวัง: ไม่เกิด `UncaughtPromiseError` และระบบแจ้งเตือนให้ focus tab ก่อน
6. ทดสอบ upgrade โมดูล
   - ผลที่คาดหวัง: asset และ Python patch โหลดตรงกันหลัง restart

## Result Summary
- ผ่าน: การตรวจโครงสร้างโมดูล, metadata, เอกสาร, และ logic หลักของ patch
- ผ่าน: แนวทาง install/uninstall แบบไม่แก้ Odoo core
- ผ่าน: มีขั้นตอน rollback และ temporary disable ชัดเจน
- หมายเหตุ: การคัดลอก clipboard จริงยังขึ้นกับ policy ของ browser และ OS ในเครื่องปลายทาง

## Residual Risk
- ถ้า deploy แบบไม่ restart ทุก worker อาจได้ behavior ไม่สม่ำเสมอ
- ถ้า browser จำกัด clipboard มากผิดปกติ ผู้ใช้ยังอาจ copy ไม่สำเร็จ แต่จะไม่ควรหลุดเป็น Promise error แบบเดิม
