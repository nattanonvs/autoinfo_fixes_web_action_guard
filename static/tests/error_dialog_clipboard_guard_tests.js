/** @odoo-module **/

import { browser } from "@web/core/browser/browser";
import { ErrorDialog } from "@web/core/errors/error_dialogs";
import { registry } from "@web/core/registry";
import { uiService } from "@web/core/ui/ui_service";
import { hotkeyService } from "@web/core/hotkeys/hotkey_service";
import { makeTestEnv } from "@web/../tests/helpers/mock_env";
import {
    makeFakeDialogService,
    makeFakeLocalizationService,
    makeFakeNotificationService,
} from "@web/../tests/helpers/mock_services";
import { click, getFixture, nextTick, patchWithCleanup } from "@web/../tests/helpers/utils";

const { Component, mount, tags } = owl;
const serviceRegistry = registry.category("services");

QUnit.module("autoinfo_fixes_web_action_guard - clipboard guard", {
    async beforeEach() {
        this.target = getFixture();
        serviceRegistry.add("ui", uiService);
        serviceRegistry.add("hotkey", hotkeyService);
        serviceRegistry.add("localization", makeFakeLocalizationService());
        serviceRegistry.add("dialog", makeFakeDialogService());
    },
});

QUnit.test("shows notification when document is not focused and fallback copy fails", async (assert) => {
    assert.expect(1);

    serviceRegistry.add(
        "notification",
        makeFakeNotificationService(() => {
            assert.step("notify");
        })
    );

    patchWithCleanup(document, {
        hasFocus: () => false,
        execCommand: () => false,
    });
    patchWithCleanup(browser, {
        navigator: {
            clipboard: {
                writeText: async () => {
                    throw new DOMException("Document is not focused.", "NotAllowedError");
                },
            },
        },
    });

    const env = await makeTestEnv();
    class Parent extends Component {
        setup() {
            this.message = "MSG";
            this.name = "NAME";
            this.traceback = "TB";
        }
    }
    Parent.components = { ErrorDialog };
    Parent.template = tags.xml`<ErrorDialog traceback="traceback" name="name" message="message" data="data"/>`;
    const parent = await mount(Parent, { env, target: this.target });

    click(this.target.querySelector(".fa-clipboard"));
    await nextTick();

    assert.verifySteps(["notify"]);
    parent.unmount();
});

QUnit.test("shows notification when clipboard API rejects while focused", async (assert) => {
    assert.expect(1);

    serviceRegistry.add(
        "notification",
        makeFakeNotificationService(() => {
            assert.step("notify");
        })
    );

    patchWithCleanup(document, {
        hasFocus: () => true,
    });
    patchWithCleanup(browser, {
        navigator: {
            clipboard: {
                writeText: async () => {
                    throw new DOMException("Not allowed", "NotAllowedError");
                },
            },
        },
    });

    const env = await makeTestEnv();
    class Parent extends Component {
        setup() {
            this.message = "MSG";
            this.name = "NAME";
            this.traceback = "TB";
        }
    }
    Parent.components = { ErrorDialog };
    Parent.template = tags.xml`<ErrorDialog traceback="traceback" name="name" message="message" data="data"/>`;
    const parent = await mount(Parent, { env, target: this.target });

    click(this.target.querySelector(".fa-clipboard"));
    await nextTick();

    assert.verifySteps(["notify"]);
    parent.unmount();
});

