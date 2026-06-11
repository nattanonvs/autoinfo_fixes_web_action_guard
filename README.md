# autoinfo_fixes_web_action_guard

ชุด Fix/Guard สำหรับ Odoo 15 (Web) ที่ออกแบบให้ติดตั้ง/ถอนติดตั้งแยกได้ โดยไม่แก้ core

## Business Value
- ลดเคสผู้ใช้กดปุ่มแล้วเจอ crash/หน้าค้างจาก action dict ที่ผิดรูปแบบ
- ลดเคส “Copy error to clipboard” แล้วขึ้น UncaughtPromiseError ใน browser console
- ลดงาน support และเพิ่มความเสถียรของระบบในสภาพแวดล้อมจริง

## Fix Scope
- ไม่แก้ core
- ติดตั้ง/ถอนติดตั้งแยกได้
- มี uninstall_hook เพื่อ revert patch (แนะนำ restart หลัง uninstall)
- ครอบคลุมทั้งฝั่ง Server (Python) และ Web Client (JS assets)

## Fixes Included
- Web action guard: กัน crash ใน `web.clean_action()` เมื่อ action dict ส่ง `type` ผิด (เช่น `form/tree/kanban`)
- Clipboard guard (Error Dialog): กัน `NotAllowedError: Document is not focused` จาก `navigator.clipboard.writeText()` และลด UncaughtPromiseError

## Limitations
- Clipboard API ถูกจำกัดโดย policy ของ browser/OS; โมดูลนี้ช่วยลด error แต่ไม่สามารถบังคับให้ copy สำเร็จได้ทุกกรณี
- Action Guard แก้ “อาการ crash” แต่ไม่ได้แก้ “สาเหตุ” ของโมดูลต้นทางที่ return action ผิดรูปแบบ

## Documentation
- `docs/installation_guide.md`
- `docs/uninstallation_guide.md`
- `docs/update_guide.md`
- `docs/usage_guide.md`
- `docs/configuration_guide.md`
- `docs/troubleshooting.md`
- `docs/timeline_changelog.md`

## Credits
Development Team: The Auto-Info Co., Ltd. : Dev Team / Mr. Nattanon Vinyangkoon – Project conception, implementation, and thorough review of all deliverables.
AI Coding Assistant: TRAE SOLO / MICROSOFT 365 COPILOT - Utilized to support code generation and productivity improvements under human oversight (e.g., suggesting code snippets and optimizations).
