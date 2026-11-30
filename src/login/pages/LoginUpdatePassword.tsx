import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { getKcClsx, type KcClsx } from "keycloakify/login/lib/kcClsx";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { I18n } from "../i18n";
import type { KcContext } from "../KcContext";
import { Button, Checkbox, Form, FormGroup, FormHelperText, HelperText, HelperTextItem, TextInput } from "@patternfly/react-core";
import PasswordWrapper from "../components/PasswordWrapper";
import RhUiErrorFillIcon from "@patternfly/react-icons/dist/esm/icons/rh-ui-error-fill-icon";

export default function LoginUpdatePassword(props: PageProps<Extract<KcContext, { pageId: "login-update-password.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { kcClsx } = getKcClsx({
        doUseDefaultCss,
        classes
    });

    const { msg, msgStr } = i18n;

    const { url, messagesPerField, isAppInitiatedAction } = kcContext;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={!messagesPerField.existsError("password", "password-confirm")}
            headerNode={msg("updatePasswordTitle")}
        >
            <Form id="kc-passwd-update-form" action={url.loginAction} method="post">
                <FormGroup label={msg("passwordNew")}>
                    <PasswordWrapper kcClsx={kcClsx} i18n={i18n} passwordInputId="password-new">
                        <TextInput
                            type="password"
                            id="password-new"
                            name="password-new"
                            className={kcClsx("kcInputClass")}
                            autoFocus
                            autoComplete="new-password"
                            aria-invalid={messagesPerField.existsError("password", "password-confirm")}
                            validated={messagesPerField.existsError("password", "password-confirm") ? "error" : "default"}
                        />
                    </PasswordWrapper>

                    {messagesPerField.existsError("password") && (
                        <FormHelperText>
                            <HelperText>
                                <HelperTextItem
                                    id="input-error-password"
                                    icon={<RhUiErrorFillIcon />}
                                    variant="error"
                                    aria-live="polite"
                                >
                                    <div dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.get("password")) }} />
                                </HelperTextItem>
                            </HelperText>
                        </FormHelperText>
                    )}
                </FormGroup>

                <FormGroup label={msg("passwordConfirm")}>
                    <PasswordWrapper kcClsx={kcClsx} i18n={i18n} passwordInputId="password-confirm">
                        <TextInput
                            type="password"
                            id="password-confirm"
                            name="password-confirm"
                            className={kcClsx("kcInputClass")}
                            autoComplete="new-password"
                            aria-invalid={messagesPerField.existsError("password-confirm")}
                            validated={messagesPerField.existsError("password-confirm") ? "error" : "default"}
                        />
                    </PasswordWrapper>

                    {messagesPerField.existsError("password-confirm") && (
                        <FormHelperText>
                            <HelperText>
                                <HelperTextItem
                                    id="input-error-password-confirm"
                                    icon={<RhUiErrorFillIcon />}
                                    variant="error"
                                    aria-live="polite"
                                >
                                    <div dangerouslySetInnerHTML={{ __html: kcSanitize(messagesPerField.get("password-confirm")) }} />
                                </HelperTextItem>
                            </HelperText>
                        </FormHelperText>
                    )}
                </FormGroup>
                <FormGroup>
                    <LogoutOtherSessions kcClsx={kcClsx} i18n={i18n} />
                </FormGroup>
                <FormGroup id="kc-form-buttons">
                    <Button type="submit">
                        {msgStr("doSubmit")}
                    </Button>
                    {isAppInitiatedAction && (
                        <Button
                            type="submit"
                            name="cancel-aia"
                            value="true"
                        >
                            {msg("doCancel")}
                        </Button>
                    )}
                </FormGroup>
            </Form>
        </Template>
    );
}

function LogoutOtherSessions(props: { kcClsx: KcClsx; i18n: I18n }) {
    const { i18n } = props;

    const { msg } = i18n;

    return (
        <FormGroup>
            <Checkbox
                id="logout-sessions"
                name="logout-sessions"
                value="on"
                label={msg("logoutOtherSessions")}
            />
        </FormGroup>
    );
}
