# Usage Guide

## General Users
- ไม่ต้องตั้งค่าอะไรเพิ่ม โมดูลทำงานอัตโนมัติหลังติดตั้ง
- เมื่อเกิด error dialog ผู้ใช้ยังสามารถใช้ปุ่มคัดลอกรายละเอียด error ได้ตามปกติ
- หากระบบแจ้งให้ focus browser tab ก่อนคัดลอก ให้กลับมาที่แท็บ Odoo แล้วกดซ้ำ

## Intermediate Users
### Flow: ส่งรายละเอียดปัญหาให้ทีม support
1. เปิด error dialog
2. กด `Copy the full error to clipboard`
3. วางข้อความลงใน ticket, email หรือแชทภายใน
4. หาก copy ไม่สำเร็จ ให้ focus ที่แท็บ Odoo แล้วลองใหม่

### Expected User Experience
- ไม่เห็น UncaughtPromiseError ซ้อนใน browser console จากปุ่ม copy
- หาก browser policy ไม่อนุญาต จะเห็นข้อความเตือนที่เข้าใจได้ง่ายกว่า

## Administrators
### Action Guard
- ถ้า custom module ใด ๆ ส่ง action dict แบบ `type=form`, `type=tree`, หรือ `type=kanban`
- โมดูลนี้จะแปลง action ดังกล่าวเป็น `ir.actions.act_window` ก่อนส่งต่อให้ Odoo Web ประมวลผล

### Clipboard Guard
- ลด error จาก `navigator.clipboard.writeText()` เมื่อ document ไม่อยู่ในสถานะ focus
- fallback ไปที่ `document.execCommand("copy")` เพื่อพยายามคัดลอกต่อ
- หากยังไม่สำเร็จ จะขึ้น notification แทนการปล่อย Promise error หลุดขึ้น console

### Temporary Disable
- วิธีที่ปลอดภัยที่สุดคือ uninstall โมดูล แล้ว restart Odoo
- ดูขั้นตอนเต็มใน `docs/temporary_disable_guide.md`
