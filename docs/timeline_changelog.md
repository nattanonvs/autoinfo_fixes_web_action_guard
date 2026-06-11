# Timeline & Change Log

## 2026-05-29
- พบปัญหา: กด “Copy the full error to clipboard” แล้วขึ้น `NotAllowedError: Document is not focused`
- ผลกระทบ: เกิด `UncaughtPromiseError` ใน browser console และผู้ใช้เข้าใจว่า “ระบบ error ซ้ำ” ทั้งที่เป็นแค่ copy ไม่สำเร็จ

## 2026-06-07
- ปรับโครงสร้างโมดูลให้เป็น standalone และมี `post_load` + `uninstall_hook`
- จัดทำเอกสารโครงสร้างพื้นฐานสำหรับการติดตั้ง/ถอนการติดตั้ง/อัปเดต

## 2026-06-08
- เพิ่ม Clipboard Guard สำหรับ Error Dialog (Web Client)
  - จัดการกรณีแท็บไม่ focus ก่อนเรียก clipboard API
  - fallback เป็น `document.execCommand("copy")`
  - ถ้า copy ไม่สำเร็จจะแสดง notification แบบ warning แทนการปล่อยให้เกิด UncaughtPromiseError
- เพิ่ม asset bundle สำหรับ backend (`web.assets_backend`)

