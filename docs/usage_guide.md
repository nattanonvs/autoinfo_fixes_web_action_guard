# Usage Guide

## General users
- ไม่ต้องทำอะไรเพิ่มเติม
- Action Guard จะทำงานอัตโนมัติเมื่อมี action dict ที่ผิดรูปแบบ
- Clipboard Guard จะทำงานอัตโนมัติเมื่อผู้ใช้กดปุ่มคัดลอก error

## Intermediate users (Power users)
- กรณีต้องส่งปัญหาให้ทีม support:
  1) เปิด error dialog
  2) กด “Copy the full error to clipboard”
  3) วาง (Paste) ใน ticket/แชทที่ใช้รายงานปัญหา
- ถ้าแท็บไม่ได้ focus ระบบจะขึ้นแจ้งเตือนให้ focus แท็บก่อน แล้วกด copy ใหม่

## Administrators
- Action Guard
  - ถ้า custom module ใด ๆ return action dict แบบ `type=form/tree/kanban` โมดูลนี้จะ convert เป็น `ir.actions.act_window` ก่อนให้ Odoo ประมวลผลต่อ
- Clipboard Guard
  - ป้องกัน error จาก Clipboard API ในบางกรณี (เช่นสลับไปอีกหน้าต่าง) เพื่อลด noise ใน console และช่วยให้ผู้ใช้ไม่สับสน
- การหยุดใช้งานชั่วคราว
  - วิธีที่ปลอดภัยที่สุด: Uninstall โมดูล แล้ว restart Odoo (สามารถติดตั้งกลับได้ภายหลัง)
