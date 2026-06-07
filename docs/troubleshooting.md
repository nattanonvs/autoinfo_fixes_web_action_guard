# Troubleshooting

## Still seeing `KeyError: 'form'`
- Confirm the module is installed.
- Restart Odoo service.
- If problem persists, capture the action dict returned by the problematic button.

## Notes
- This module prevents crash but cannot fix the original module that returns an invalid action dict.
- It converts the action to `ir.actions.act_window` when possible.

