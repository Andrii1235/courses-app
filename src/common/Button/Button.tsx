import React from "react";

import { ButtonProps } from "./Button.types";

import styles from "./Button.module.css";

const Button: React.FC<ButtonProps> = ({
    buttonText,
    type = "button",
    ...rest
}) => {
    return (
        <button className={styles.button} type={type} {...rest}>
            {buttonText}
        </button>
    );
};

export default Button;
