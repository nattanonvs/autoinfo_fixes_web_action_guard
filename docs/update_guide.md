# Update Guide

## Update steps
1) Replace module folder with the new version
2) Restart Odoo
3) Apps → Update Apps List
4) Upgrade “AUTO INFO - Fixes: Web Action Guard”

## Change Log
- 15.0.1.0.1 (2026-06-07)
  - Rename module to `autoinfo_fixes_web_action_guard`
  - Implement post_load + uninstall_hook to make patch reversible
  - Add full docs structure

## Timeline
- 2026-05: observed `KeyError: 'form'` in production (web clean_action)
- 2026-06: refactor into standalone fix module with uninstall support

