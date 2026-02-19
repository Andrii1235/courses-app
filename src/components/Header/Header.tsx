import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Logo from "./components/Logo/Logo";
import Button from "../../common/Button/Button";
import type { HeaderProps } from "./Header.types";

import { BUTTON_TEXT } from "../../constants";

import styles from "./Header.module.css";

const Header: React.FC<HeaderProps> = ({
    isAuthorized,
    userName,
    onLogout,
}) => {
    const location = useLocation();
    const navigate = useNavigate();
    const isAuthPage =
        location.pathname === "/login" || location.pathname === "/registration";
    const shouldShowUserControls = isAuthorized && !isAuthPage;
    const shouldShowLoginButton = !isAuthorized && !isAuthPage;

    return (
        <header className={styles.header}>
            <div className={styles["header__inner"]}>
                <Logo />
                {shouldShowUserControls ? (
                    <div className={styles["header__actions"]}>
                        <span className={styles["header__user-name"]}>
                            {userName}
                        </span>
                        <Button
                            buttonText={BUTTON_TEXT.LOGOUT}
                            onClick={onLogout}
                        />
                    </div>
                ) : null}
                {shouldShowLoginButton ? (
                    <Button
                        buttonText={BUTTON_TEXT.LOGIN}
                        onClick={() => navigate("/login")}
                    />
                ) : null}
            </div>
        </header>
    );
};

export default Header;
