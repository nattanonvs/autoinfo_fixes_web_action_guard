# Configuration Guide

## Default
- ไม่มีการตั้งค่าเพิ่มเติม โมดูลทำงานอัตโนมัติหลังติดตั้ง

## Best Practices
- หลัง install/upgrade/uninstall แนะนำ restart Odoo service เพื่อให้แน่ใจว่า patch และ assets ถูกโหลดตามเวอร์ชันล่าสุด
- ถ้าพบปัญหา web client ที่ยังเหมือนเดิมหลัง upgrade:
  - ให้ทำ Hard refresh (Ctrl+F5) และล้าง cache ที่เกี่ยวข้อง

## Temporary Disable
- แนวทางที่รองรับและปลอดภัย: Uninstall โมดูล แล้ว restart Odoo
