# Changes (autoinfo_web_action_guard)

## Fixes included
- Fix Odoo Server Error `KeyError: 'form'` in `clean_action()` when an action dict returns `type='form'`

## Implementation
- Patch location: `patches.py`
- Behavior:
  - if `action.type in ('form', 'tree', 'kanban')` → convert to `ir.actions.act_window`
  - then call original `web.controllers.main.clean_action()`

