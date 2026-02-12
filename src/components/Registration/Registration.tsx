import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Input from "../../common/Input/Input";
import Button from "../../common/Button/Button";

import { BUTTON_TEXT } from "../../constants";

import styles from "./Registration.module.css";

const Registration: React.FC = () => {
    const navigate = useNavigate();
    const [values, setValues] = useState({
        name: "",
        email: "",
        password: "",
    });
    const [errors, setErrors] = useState({
        name: "",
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
            name: values.name.trim() ? "" : "Name is required.",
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
            const response = await fetch("http://localhost:4000/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: values.name.trim(),
                    email: values.email.trim(),
                    password: values.password,
                }),
            });

            const result = await response.json();

            if (!response.ok || !result.successful) {
                const apiError =
                    Array.isArray(result.errors) && result.errors.length > 0
                        ? result.errors[0]
                        : "Registration failed.";
                setRequestError(apiError);
                return;
            }

            navigate("/login");
        } catch {
            setRequestError("Server is unavailable.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className={styles.registration}>
            <h2 className={styles["registration__title"]}>Registration</h2>
            <div className={styles["registration__card"]}>
                <form
                    className={styles["registration__form"]}
                    onSubmit={handleSubmit}
                    noValidate
                >
                    <div className={styles["registration__field"]}>
                        <Input
                            labelText="Name"
                            placeholderText="Input text"
                            name="name"
                            value={values.name}
                            onChange={handleChange}
                            className={
                                errors.name
                                    ? styles["registration__input--error"]
                                    : undefined
                            }
                        />
                        <span className={styles["registration__error"]}>
                            {errors.name}
                        </span>
                    </div>

                    <div className={styles["registration__field"]}>
                        <Input
                            labelText="Email"
                            placeholderText="Input text"
                            name="email"
                            type="email"
                            value={values.email}
                            onChange={handleChange}
                            className={
                                errors.email
                                    ? styles["registration__input--error"]
                                    : undefined
                            }
                        />
                        <span className={styles["registration__error"]}>
                            {errors.email}
                        </span>
                    </div>

                    <div className={styles["registration__field"]}>
                        <Input
                            labelText="Password"
                            placeholderText="Input text"
                            name="password"
                            type="password"
                            value={values.password}
                            onChange={handleChange}
                            className={
                                errors.password
                                    ? styles["registration__input--error"]
                                    : undefined
                            }
                        />
                        <span className={styles["registration__error"]}>
                            {errors.password}
                        </span>
                    </div>

                    <div className={styles["registration__actions"]}>
                        <Button
                            type="submit"
                            buttonText={BUTTON_TEXT.REGISTRATION}
                            className={styles["registration__submit"]}
                            disabled={isSubmitting}
                        />
                        <span
                            className={styles["registration__request-error"]}
                        >
                            {requestError}
                        </span>
                        <p className={styles["registration__link"]}>
                            If you have an account you may{" "}
                            <Link to="/login">Login</Link>
                        </p>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default Registration;
