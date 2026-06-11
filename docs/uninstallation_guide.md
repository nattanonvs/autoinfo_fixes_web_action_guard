# Uninstallation Guide

## Steps
1) Apps → search “AUTO INFO - Fixes: Web Action Guard”
2) Uninstall
3) Restart Odoo service

## Notes
- โมดูลนี้มีทั้ง patch ฝั่ง Python (in-memory) และ JS assets
- Restart หลัง uninstall แนะนำอย่างยิ่ง เพื่อให้แน่ใจว่า patch ถูกนำออกจากทุก worker และ asset cache ถูก refresh แล้ว
