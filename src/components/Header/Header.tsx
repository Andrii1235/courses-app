import React from "react";

import Logo from "./components/Logo/Logo";
import Button from "../../common/Button/Button";
import type { HeaderProps } from "./Header.types";

import { BUTTON_TEXT } from "../../constants";

import styles from "./Header.module.css";

const Header: React.FC<HeaderProps> = ({ isAuthorized, onLogout }) => {
    return (
        <header className={styles.header}>
            <div className={styles["header__inner"]}>
                <Logo />
                {isAuthorized ? (
                    <Button
                        buttonText={BUTTON_TEXT.LOGOUT}
                        onClick={onLogout}
                    />
                ) : null}
            </div>
        </header>
    );
};

export default Header;
