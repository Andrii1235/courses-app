import React from "react";
import Logo from "./components/Logo/Logo";
import Button from "../../common/Button/Button";
import "./Header.css";

const Header: React.FC = () => {
    return (
        <header className="header">
            <div className="header__inner">
                <Logo />
                <Button buttonText="Logout" />
            </div>
        </header>
    );
};

export default Header;
