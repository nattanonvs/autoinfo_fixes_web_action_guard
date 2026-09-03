# Configuration Guide

## Default
- ไม่มีการตั้งค่าเพิ่มเติม โมดูลทำงานอัตโนมัติหลังติดตั้ง

## Relevant System Parameters
- ไม่มี `ir.config_parameter` เฉพาะของโมดูลนี้
- ไม่มีเมนู setting เพิ่มเติมใน Odoo UI

## Environment Recommendations
- Addons path ควรชี้ไปที่ `/var/odoo/custom15_autoinfo`
- Production ควร deploy ด้วยกระบวนการที่ restart service ได้ชัดเจน
- Multi-worker environments ควร restart ทุก worker หลัง install/upgrade/uninstall

## Best Practices
- หลัง install/upgrade/uninstall ให้ restart Odoo service เพื่อให้แน่ใจว่า patch และ assets ถูกโหลดตามเวอร์ชันล่าสุด
- ถ้าพบปัญหา web client ที่ยังเหมือนเดิมหลัง upgrade:
  - ให้ทำ Hard refresh (Ctrl+F5)
  - ล้าง cache ที่เกี่ยวข้อง
  - ตรวจสอบว่า asset bundle ตัวล่าสุดถูกเสิร์ฟแล้ว

## Temporary Disable
- แนวทางที่รองรับและปลอดภัย: Uninstall โมดูล แล้ว restart Odoo
