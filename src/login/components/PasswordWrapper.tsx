import { useIsPasswordRevealed } from "keycloakify/tools/useIsPasswordRevealed";
import type { I18n } from "../i18n";
import { type KcClsx } from "keycloakify/login/lib/kcClsx";
import { Button, InputGroup, InputGroupItem } from "@patternfly/react-core";
import RhUiViewFillIcon from "@patternfly/react-icons/dist/esm/icons/rh-ui-view-fill-icon";
import RhUiViewOffFillIcon from "@patternfly/react-icons/dist/esm/icons/rh-ui-view-off-fill-icon";

export default function PasswordWrapper(props: { kcClsx: KcClsx; i18n: I18n; passwordInputId: string; children: JSX.Element }) {
    const { i18n, passwordInputId, children } = props;

    const { msgStr } = i18n;

    const { isPasswordRevealed, toggleIsPasswordRevealed } = useIsPasswordRevealed({ passwordInputId });

    return (
        <InputGroup>
            <InputGroupItem>{children}</InputGroupItem>
            <InputGroupItem>
                <Button
                    variant="control"
                    aria-label={msgStr(isPasswordRevealed ? "hidePassword" : "showPassword")}
                    aria-controls={passwordInputId}
                    icon={isPasswordRevealed ? <RhUiViewOffFillIcon /> : <RhUiViewFillIcon />}
                    onClick={toggleIsPasswordRevealed}
                    tabIndex={4}
                />
            </InputGroupItem>
        </InputGroup>
    );
}
