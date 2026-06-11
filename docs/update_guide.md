# Update Guide

## Update steps
1) Replace module folder with the new version
2) Restart Odoo
3) Apps → Update Apps List
4) Upgrade “AUTO INFO - Fixes: Web Action Guard”

## Change Log
- 15.0.1.0.2 (2026-06-08)
  - Add Clipboard Guard for error dialogs (avoid `NotAllowedError: Document is not focused`)
  - Add backend asset bundle (`web.assets_backend`)
- 15.0.1.0.1 (2026-06-07)
  - Implement post_load + uninstall_hook to make patch reversible
  - Add docs structure

## Timeline
- ดูรายละเอียดใน `docs/timeline_changelog.md`
