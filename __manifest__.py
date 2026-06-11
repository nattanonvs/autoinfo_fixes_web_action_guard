# -*- coding: utf-8 -*-

{
    "name": "AUTO INFO - Fixes: Web Action Guard",
    "version": "15.0.1.0.2",
    "category": "Tools",
    "summary": "Guards for Odoo Web (invalid action type + safe clipboard copy in error dialogs)",
    "author": "The Auto-Info Co., Ltd.",
    "website": "https://www.auto-info.co.th",
    "depends": ["web"],
    "post_load": "post_load",
    "uninstall_hook": "uninstall_hook",
    "data": [],
    "assets": {
        "web.assets_backend": [
            "autoinfo_fixes_web_action_guard/static/src/js/error_dialog_clipboard_guard.js",
        ],
    },
    "application": False,
    "license": "LGPL-3",
}
