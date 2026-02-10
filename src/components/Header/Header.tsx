import React from "react";

import Logo from "./components/Logo/Logo";
import Button from "../../common/Button/Button";

import { BUTTON_TEXT } from "../../constants";

import styles from "./Header.module.css";

const Header: React.FC = () => {
    return (
        <header className={styles.header}>
            <div className={styles["header__inner"]}>
                <Logo />
                <Button buttonText={BUTTON_TEXT.LOGOUT} />
            </div>
        </header>
    );
};

export default Header;
