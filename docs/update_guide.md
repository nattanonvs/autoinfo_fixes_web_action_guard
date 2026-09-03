# Update Guide

## Supported Update Path
- แทนที่โฟลเดอร์โมดูลใน `/var/odoo/custom15_autoinfo/autoinfo_fixes_web_action_guard`
- ใช้กับการอัปเดตข้ามเวอร์ชันย่อยของโมดูลนี้เท่านั้น

## Update Steps
1. Backup โค้ดและฐานข้อมูล
2. Replace โฟลเดอร์โมดูลด้วยเวอร์ชันใหม่
3. Restart Odoo
4. Apps → Update Apps List
5. Upgrade `AUTO-INFO : Fixes Web Action Guard`
6. Restart Odoo อีกรอบ
7. แจ้งผู้ใช้ให้ hard refresh browser

## Change Log
- 15.0.1.0.4 (2026-09-03)
  - Add app logo and app description assets for clearer Apps presentation
  - Complete operational documents for temporary disable, test report, Git release text, and value summary
  - Align README, documentation references, and packaging metadata with Linux deployment path `/var/odoo/custom15_autoinfo`
- 15.0.1.0.3 (2026-06-17)
  - Rename app display name to `AUTO-INFO : Fixes Web Action Guard`
  - Add module description metadata, app presentation assets, and expanded operational documents
  - Harden server patch to skip non-dict action payloads safely
  - Refine clipboard notification handling for cleaner JS patch maintenance
- 15.0.1.0.2 (2026-06-08)
  - Add Clipboard Guard for error dialogs (avoid `NotAllowedError: Document is not focused`)
  - Add backend asset bundle (`web.assets_backend`)
- 15.0.1.0.1 (2026-06-07)
  - Implement post_load + uninstall_hook to make patch reversible
  - Add docs structure

## Timeline
- ดูรายละเอียดใน `docs/timeline_changelog.md`
