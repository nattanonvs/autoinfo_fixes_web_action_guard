# Uninstallation Guide

## Purpose
- ใช้เมื่อจำเป็นต้องถอนโมดูลออกจากระบบอย่างถาวร
- การถอนโมดูลนี้ต้องตามด้วยการ restart Odoo เพื่อให้ Python patch ถูกถอดจาก memory ของทุก worker อย่างสมบูรณ์

## Steps
1. เข้าเมนู Apps
2. ค้นหา `AUTO-INFO : Fixes Web Action Guard`
3. กด `Uninstall`
4. Restart Odoo service
5. ให้ผู้ใช้ hard refresh browser ถ้ายังเปิด session เดิมค้างอยู่

## Notes
- โมดูลนี้มีทั้ง patch ฝั่ง Python (in-memory) และ JS assets
- Restart หลัง uninstall แนะนำอย่างยิ่ง เพื่อให้แน่ใจว่า patch ถูกนำออกจากทุก worker และ asset cache ถูก refresh แล้ว

## Post-Uninstall Verification
- ตรวจสอบว่าเมนู Apps ไม่แสดงสถานะ Installed
- ทดสอบ flow ปกติของระบบหลักอีกครั้ง
- หากยังพบ behavior เดิมจาก asset cache ให้ล้าง browser cache และ restart worker เพิ่มเติม
