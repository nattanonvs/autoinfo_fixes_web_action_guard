# -*- coding: utf-8 -*-

{
    "name": "AUTO-INFO : Fixes Web Action Guard",
    "version": "15.0.1.0.4",
    "category": "Tools",
    "summary": "Guard invalid web actions and clipboard copy errors in Odoo error dialogs",
    "author": "The Auto-Info Co., Ltd.",
    "maintainer": "The Auto-Info Co., Ltd.",
    "website": "https://www.auto-info.co.th",
    "support": "dev@auto-info.co.th",
    "depends": ["web"],
    "post_load": "post_load",
    "uninstall_hook": "uninstall_hook",
    "data": [],
    "assets": {
        "web.assets_backend": [
            "autoinfo_fixes_web_action_guard/static/src/js/error_dialog_clipboard_guard.js",
        ],
    },
    "description": """
AUTO-INFO : Fixes Web Action Guard
==================================

Production-ready guard module for Odoo Web that:
- prevents invalid action dictionaries from crashing `web.clean_action()`
- handles clipboard copy failures in error dialogs more safely
- installs and uninstalls without modifying Odoo core files

Deployment path example:
- /var/odoo/custom15_autoinfo
""",
    "images": ["static/description/icon.png"],
    "application": False,
    "installable": True,
    "license": "LGPL-3",
}
