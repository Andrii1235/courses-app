import React from "react";

import { ButtonProps } from "./Button.types";

import styles from "./Button.module.css";

const Button: React.FC<ButtonProps> = ({
    buttonText,
    type = "button",
    className,
    ...rest
}) => {
    const buttonClassName = className
        ? `${styles.button} ${className}`
        : styles.button;

    return (
        <button className={buttonClassName} type={type} {...rest}>
            {buttonText}
        </button>
    );
};

export default Button;
