import React from "react";

import { InputProps } from "./Input.types";

import styles from "./Input.module.css";

const Input: React.FC<InputProps> = ({
    labelText,
    placeholderText,
    id,
    className,
    placeholder,
    ...rest
}) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const resolvedPlaceholder = placeholderText ?? placeholder;
    const inputClassName = className
        ? `${styles["input__field"]} ${className}`
        : styles["input__field"];

    return (
        <div className={styles.input}>
            <label className={styles["input__label"]} htmlFor={inputId}>
                {labelText}
            </label>
            <input
                id={inputId}
                className={inputClassName}
                placeholder={resolvedPlaceholder}
                {...rest}
            />
        </div>
    );
};

export default Input;
