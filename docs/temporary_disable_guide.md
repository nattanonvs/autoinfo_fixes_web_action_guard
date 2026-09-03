# Temporary Disable Guide

## Purpose
- ใช้เมื่อจำเป็นต้องหยุดผลของโมดูลชั่วคราวเพื่อวิเคราะห์ปัญหา
- แนวทางที่รองรับและปลอดภัยที่สุดคือ uninstall โมดูลชั่วคราว แล้ว restart Odoo

## Important Warning
- โมดูลนี้มี Python patch แบบ in-memory และ JS assets
- ถ้าหยุดแบบไม่ restart Odoo หลังถอนโมดูล อาจทำให้ worker บางตัวค้างพฤติกรรมเดิมอยู่ใน memory

## Recommended Steps
1. แจ้งผู้ใช้ล่วงหน้าว่าจะมีการ restart service
2. Backup ฐานข้อมูลและโค้ดก่อนทุกครั้ง
3. เข้าเมนู Apps
4. ค้นหา `AUTO-INFO : Fixes Web Action Guard`
5. กด `Uninstall`
6. Restart Odoo service ทุก worker
7. ให้ผู้ใช้ hard refresh browser

## Re-Enable
1. คัดลอกโฟลเดอร์โมดูลไว้ที่ `/var/odoo/custom15_autoinfo/autoinfo_fixes_web_action_guard`
2. Apps -> Update Apps List
3. ติดตั้งโมดูลใหม่
4. Restart Odoo อีกครั้ง

## Verification
- ทดสอบ flow ที่เคยป้องกัน `KeyError: 'form'`
- ทดสอบปุ่ม copy ใน error dialog
- ยืนยันว่า behavior ตรงกับสถานะที่ต้องการหลังปิดหรือเปิดใช้งานอีกครั้ง
