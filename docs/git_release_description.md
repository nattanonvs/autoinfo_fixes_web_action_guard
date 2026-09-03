# Git Release Description

## Repository
- `https://github.com/nattanonvs/autoinfo_fixes_web_action_guard.git`

## Suggested Repository Description
- Odoo 15 standalone guard module to prevent invalid web actions and clipboard copy errors without modifying core files

## Suggested Release Title
- `AUTO-INFO : Fixes Web Action Guard 15.0.1.0.4`

## Suggested Release Notes
- Protects Odoo Web from invalid legacy action dictionaries such as `type=form`, `type=tree`, and `type=kanban`
- Prevents extra browser-side clipboard Promise errors when users copy error details while the tab is not focused
- Installs and uninstalls cleanly without modifying original Odoo core files
- Includes operational documentation for installation, update, uninstall, temporary disable, troubleshooting, testing, and business value
- Uses Linux deployment path standard `/var/odoo/custom15_autoinfo`

## Suggested Git Topics
- `odoo`
- `odoo15`
- `autoinfo`
- `web`
- `clipboard`
- `hardening`
- `standalone-addon`

## Credits
Development Team: The Auto-Info Co., Ltd. : Dev Team / Mr. Nattanon Vinyangkoon – Project conception, implementation, and thorough review of all deliverables.
AI Coding Assistant: TRAE SOLO / MICROSOFT 365 COPILOT - Utilized to support code generation and productivity improvements under human oversight (e.g., suggesting code snippets and optimizations).
