# Installation Guide

## Prerequisites
- Odoo 15
- ติดตั้งโมดูล `web` (มาตรฐาน)
- ในไฟล์ config ของ Odoo ต้องมี addons path ที่ชี้มาที่ `/var/odoo/custom15_autoinfo`
- สำหรับ environment ที่ต้อง compile SCSS: ต้องมี `libsass` (python package ที่ import ชื่อ `sass`) หรือมี `sassc` อยู่ใน PATH

## Steps (Recommended)
1) Copy โฟลเดอร์ `autoinfo_fixes_web_action_guard` ไปที่ `/var/odoo/custom15_autoinfo/`
2) Restart Odoo service
3) Apps → Update Apps List
4) Install โมดูล “AUTO INFO - Fixes: Web Action Guard”

## Verification Checklist
- Server-side (Action Guard)
  - ทำ flow เดิมที่เคยทำให้เกิด `KeyError: 'form'` / `RPC_ERROR` จาก action dict ที่ผิด
  - ผลที่คาดหวัง: ไม่ crash ด้วย `KeyError` และระบบยังตอบสนองได้ปกติ
- Web Client (Clipboard Guard)
  - เปิด error dialog ของ Odoo (เช่นจำลองด้วยการทำให้เกิด client error)
  - กดปุ่ม “Copy the full error to clipboard”
  - ผลที่คาดหวัง:
    - ถ้าแท็บ focus: คัดลอกได้
    - ถ้าแท็บไม่ focus: ไม่เกิด `UncaughtPromiseError` ใน console และจะแจ้งเตือนให้กลับมา focus แล้วลองใหม่
