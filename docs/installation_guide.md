# Installation Guide

<p style="color:red;"><strong>IMPORTANT:</strong> โมดูลนี้มีทั้ง patch ฝั่ง Python แบบ in-memory และ Web assets ฝั่ง browser ดังนั้นห้ามติดตั้ง/อัปเกรดแบบไม่ restart Odoo ใน production และห้ามคัดลอกไฟล์ทับแบบครึ่งเดียวระหว่าง worker ยังทำงานอยู่ เพราะอาจทำให้ worker แต่ละตัวใช้โค้ดคนละเวอร์ชัน ส่งผลให้ behavior ไม่สม่ำเสมอหรือเกิดอาการคล้ายระบบค้างได้</p>

## Prerequisites
- Odoo 15
- ติดตั้งโมดูล `web` (มาตรฐาน)
- ในไฟล์ config ของ Odoo ต้องมี addons path ที่ชี้มาที่ `/var/odoo/custom15_autoinfo`
- สำหรับ environment ที่ต้อง compile SCSS: ต้องมี `libsass` (python package ที่ import ชื่อ `sass`) หรือมี `sassc` อยู่ใน PATH
- แนะนำให้มีสิทธิ์ restart service และ update Apps List ได้
- แนะนำให้ backup โค้ดและฐานข้อมูลก่อน deploy ทุกครั้ง

## Recommended Deployment Layout
- Module path: `/var/odoo/custom15_autoinfo/autoinfo_fixes_web_action_guard`
- Addons path example:

```ini
[options]
addons_path = /var/odoo/odoo15/addons,/var/odoo/custom15_autoinfo
```

## Installation Steps
1. คัดลอกโฟลเดอร์ `autoinfo_fixes_web_action_guard` ไปยัง `/var/odoo/custom15_autoinfo`
2. ตรวจสอบ owner/group ของไฟล์ให้ตรงกับ service account ที่รัน Odoo
3. Restart Odoo service
4. เข้าเมนู Apps
5. กด `Update Apps List`
6. ค้นหาชื่อ `AUTO-INFO : Fixes Web Action Guard`
7. ติดตั้งโมดูล
8. Restart Odoo service อีกครั้งเพื่อให้แน่ใจว่า Python patch และ asset cache ถูกโหลดตรงกันทุก worker
9. ให้ผู้ใช้ทำ hard refresh browser หนึ่งครั้งหลัง deploy

## CLI Example
```bash
sudo systemctl restart odoo15
```

## Verification Checklist
### Functional
- ทดสอบ flow เดิมที่เคยทำให้เกิด `KeyError: 'form'` หรือ `RPC_ERROR` จาก action dict ที่ผิด
- เปิด error dialog แล้วกด `Copy the full error to clipboard`

### Expected Result
- ฝั่ง Server: ไม่ crash ด้วย `KeyError` จาก `clean_action()`
- ฝั่ง Browser:
  - ถ้าแท็บ focus: คัดลอกได้ตามปกติ
  - ถ้าแท็บไม่ focus: ไม่เกิด `UncaughtPromiseError` ใน console และมีข้อความเตือนให้ focus tab ก่อนลองใหม่

## Rollback Readiness
- หากต้อง rollback ให้ใช้ขั้นตอนใน `docs/uninstallation_guide.md`
- ถ้าต้องการหยุดใช้ชั่วคราวโดยยังไม่ลบโค้ด ให้ใช้ `docs/temporary_disable_guide.md`
