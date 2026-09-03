from odoo import _
from odoo.addons.web.controllers import main as web_main
from odoo.exceptions import UserError


def _make_act_window_from_view_dict(action, view_mode):
    model = action.get("model") or action.get("res_model")
    view_id = action.get("id") if isinstance(action.get("id"), int) else False
    if not model:
        raise UserError(_("Invalid action type: %s") % view_mode)
    return {
        "type": "ir.actions.act_window",
        "name": action.get("name") or action.get("display_name") or "",
        "res_model": model,
        "view_mode": view_mode,
        "views": [(view_id or False, view_mode)],
        "target": "current",
        "context": action.get("context", {}),
        "domain": action.get("domain", []),
    }


def post_load():
    if getattr(web_main, "_autoinfo_fixes_web_action_guard_installed", False):
        return

    web_main._autoinfo_fixes_web_action_guard_orig_clean_action = web_main.clean_action

    def clean_action(action, env):
        # Only normalize legacy action dictionaries; leave other payload types untouched.
        if not isinstance(action, dict):
            return web_main._autoinfo_fixes_web_action_guard_orig_clean_action(action, env)
        action_type = action.get("type")
        if action_type in ("form", "tree", "kanban"):
            action = _make_act_window_from_view_dict(action, action_type)
        return web_main._autoinfo_fixes_web_action_guard_orig_clean_action(action, env)

    web_main.clean_action = clean_action
    web_main._autoinfo_fixes_web_action_guard_installed = True


def uninstall_hook(cr, registry):
    orig = getattr(web_main, "_autoinfo_fixes_web_action_guard_orig_clean_action", None)
    if orig:
        web_main.clean_action = orig
    if hasattr(web_main, "_autoinfo_fixes_web_action_guard_installed"):
        delattr(web_main, "_autoinfo_fixes_web_action_guard_installed")
    if hasattr(web_main, "_autoinfo_fixes_web_action_guard_orig_clean_action"):
        delattr(web_main, "_autoinfo_fixes_web_action_guard_orig_clean_action")
