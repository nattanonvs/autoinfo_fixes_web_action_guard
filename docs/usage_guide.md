# Usage Guide

## General users
- No extra steps. The patch prevents a server-side crash from invalid action dicts.

## Administrators
- If a button returns an invalid action dict (type=form/tree/kanban) this module converts it to a valid `ir.actions.act_window`.
- If you uninstall, restart is recommended.

