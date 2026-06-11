/** @odoo-module **/

import { browser } from "@web/core/browser/browser";
import { ErrorDialog, RPCErrorDialog } from "@web/core/errors/error_dialogs";
import { patch } from "@web/core/utils/patch";

async function copyToClipboard(text, containerEl) {
    if (browser.navigator.clipboard && document.hasFocus()) {
        await browser.navigator.clipboard.writeText(text);
        return true;
    }
    const textareaEl = document.createElement("textarea");
    textareaEl.value = text;
    textareaEl.setAttribute("readonly", "readonly");
    textareaEl.style.position = "fixed";
    textareaEl.style.top = "0";
    textareaEl.style.left = "0";
    textareaEl.style.opacity = "0";
    const parentEl = containerEl || document.body;
    parentEl.appendChild(textareaEl);
    textareaEl.focus();
    textareaEl.select();
    const ok = document.execCommand("copy");
    textareaEl.remove();
    return ok;
}

patch(ErrorDialog.prototype, "autoinfo_fixes_web_action_guard.ErrorDialog", {
    async onClickClipboard() {
        const text = `${this.props.name}\n${this.props.message}\n${this.props.traceback}`;
        try {
            const ok = await copyToClipboard(text, this.el);
            if (!ok) {
                this.env.services.notification.add(
                    this.env._t("Could not copy to clipboard. Please focus the browser tab and try again."),
                    { type: "warning" }
                );
            }
        } catch (error) {
            this.env.services.notification.add(
                this.env._t("Could not copy to clipboard. Please focus the browser tab and try again."),
                { type: "warning" }
            );
        }
    },
});

patch(RPCErrorDialog.prototype, "autoinfo_fixes_web_action_guard.RPCErrorDialog", {
    async onClickClipboard() {
        const traceback = this.traceback || this.props.traceback;
        const text = `${this.props.name}\n${this.props.message}\n${traceback}`;
        try {
            const ok = await copyToClipboard(text, this.el);
            if (!ok) {
                this.env.services.notification.add(
                    this.env._t("Could not copy to clipboard. Please focus the browser tab and try again."),
                    { type: "warning" }
                );
            }
        } catch (error) {
            this.env.services.notification.add(
                this.env._t("Could not copy to clipboard. Please focus the browser tab and try again."),
                { type: "warning" }
            );
        }
    },
});

