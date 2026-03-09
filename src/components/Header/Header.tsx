import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import Logo from "./components/Logo/Logo";
import Button from "../../common/Button/Button";

import { BUTTON_TEXT, STORAGE_KEYS } from "../../constants";
import type { AppDispatch } from "../../store";
import { logoutUserThunk } from "../../store/user/thunk";
import { removeUser } from "../../store/user/userSlice";
import { getIsAuth, getUserName } from "../../store/user/user.selectors";

import styles from "./Header.module.css";

const Header: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const isAuthorized = useSelector(getIsAuth);
    const userName = useSelector(getUserName);
    const location = useLocation();
    const navigate = useNavigate();
    const isAuthPage =
        location.pathname === "/login" || location.pathname === "/registration";
    const shouldShowUserControls = isAuthorized && !isAuthPage;
    const shouldShowLoginButton = !isAuthorized && !isAuthPage;

    const handleLogout = async () => {
        try {
            await dispatch(logoutUserThunk()).unwrap();
        } catch (error) {
            console.error(error);
        } finally {
            dispatch(removeUser());
            localStorage.removeItem(STORAGE_KEYS.TOKEN);
            localStorage.removeItem(STORAGE_KEYS.USER_NAME);
            navigate("/login");
        }
    };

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
                            onClick={handleLogout}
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
