import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Input from "../../common/Input/Input";
import Button from "../../common/Button/Button";

import { BUTTON_TEXT } from "../../constants";
import type { LoginProps } from "./Login.types";

import styles from "./Login.module.css";

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const navigate = useNavigate();
    const [values, setValues] = useState({
        email: "",
        password: "",
    });
    const [errors, setErrors] = useState({
        email: "",
        password: "",
    });
    const [requestError, setRequestError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;

        setValues((prev) => ({ ...prev, [name]: value }));
        if (requestError) {
            setRequestError("");
        }
        if (errors[name as keyof typeof errors]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors = {
            email: values.email.trim() ? "" : "Email is required.",
            password: values.password.trim() ? "" : "Password is required.",
        };

        setErrors(nextErrors);

        if (Object.values(nextErrors).some(Boolean)) {
            return;
        }

        setIsSubmitting(true);
        setRequestError("");

        try {
            const response = await fetch("http://localhost:4000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: values.email.trim(),
                    password: values.password,
                }),
            });

            const result = await response.json();

            if (!response.ok || !result.successful) {
                const apiError =
                    Array.isArray(result.errors) && result.errors.length > 0
                        ? result.errors[0]
                        : "Login failed.";
                setRequestError(apiError);
                return;
            }

            if (typeof result.result === "string" && result.result.trim()) {
                onLogin(result.result);
                navigate("/courses");
                return;
            }

            setRequestError("Token was not received.");
        } catch {
            setRequestError("Server is unavailable.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className={styles.login}>
            <h2 className={styles["login__title"]}>Login</h2>
            <div className={styles["login__card"]}>
                <form
                    className={styles["login__form"]}
                    onSubmit={handleSubmit}
                    noValidate
                >
                    <div className={styles["login__field"]}>
                        <Input
                            labelText="Email"
                            placeholderText="Input text"
                            name="email"
                            type="email"
                            value={values.email}
                            onChange={handleChange}
                            className={
                                errors.email
                                    ? styles["login__input--error"]
                                    : undefined
                            }
                        />
                        <span className={styles["login__error"]}>
                            {errors.email}
                        </span>
                    </div>

                    <div className={styles["login__field"]}>
                        <Input
                            labelText="Password"
                            placeholderText="Input text"
                            name="password"
                            type="password"
                            value={values.password}
                            onChange={handleChange}
                            className={
                                errors.password
                                    ? styles["login__input--error"]
                                    : undefined
                            }
                        />
                        <span className={styles["login__error"]}>
                            {errors.password}
                        </span>
                    </div>

                    <div className={styles["login__actions"]}>
                        <Button
                            type="submit"
                            buttonText={BUTTON_TEXT.LOGIN}
                            className={styles["login__submit"]}
                            disabled={isSubmitting}
                        />
                        <span className={styles["login__request-error"]}>
                            {requestError}
                        </span>
                        <p className={styles["login__link"]}>
                            If you don't have an account you may{" "}
                            <Link to="/registration">Registration</Link>
                        </p>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default Login;
