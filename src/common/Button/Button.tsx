import React from "react";

import { ButtonProps } from "./Button.types";

import styles from "./Button.module.css";

const Button: React.FC<ButtonProps> = ({
    buttonText,
    type = "button",
    className,
    children,
    ...rest
}) => {
    const buttonClassName = className
        ? `${styles.button} ${className}`
        : styles.button;

    return (
        <button className={buttonClassName} type={type} {...rest}>
            {children ?? buttonText}
        </button>
    );
};

export default Button;
