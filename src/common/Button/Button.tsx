import React from "react";
import { ButtonProps } from "./Button.types";
import "./Button.css";

const Button: React.FC<ButtonProps> = ({
    buttonText,
    type = "button",
    ...rest
}) => {
    return (
        <button className="button" type={type} {...rest}>
            {buttonText}
        </button>
    );
};

export default Button;
