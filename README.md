# autoinfo_fixes_web_action_guard

Server-side safety patch สำหรับ Odoo 15 เพื่อกัน crash ใน `web.clean_action()` เมื่อ action dict ส่ง `type` ผิด (เช่น `form`)

## Business Value
- ลดเคสผู้ใช้กดปุ่มแล้วเจอ RPC_ERROR / หน้าค้าง
- ลดงาน support ที่ต้องให้ผู้ใช้ F5 ทั้งที่ backend ทำงานต่อ

## Fix Scope
- ไม่แก้ core
- ติดตั้ง/ถอนติดตั้งแยกได้
- มี uninstall_hook เพื่อ revert patch (แนะนำ restart หลัง uninstall)

## Documentation
- `docs/installation_guide.md`
- `docs/uninstallation_guide.md`
- `docs/update_guide.md`
- `docs/usage_guide.md`
- `docs/configuration_guide.md`
- `docs/troubleshooting.md`

## Credits
Development Team: The Auto-Info Co., Ltd. : Dev Team / Mr. Nattanon Vinyangkoon – Project conception, implementation, and thorough review of all deliverables.
AI Coding Assistant: TRAE SOLO / MICROSOFT 365 COPILOT - Utilized to support code generation and productivity improvements under human oversight (e.g., suggesting code snippets and optimizations).
