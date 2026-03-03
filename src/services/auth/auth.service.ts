import { API_BASE_URL } from "../../constants";

import type {
    ApiResponse,
    LoginPayload,
    LoginResult,
    RegisterPayload,
} from "./auth.types";

const parseError = (
    response: Response,
    result: ApiResponse<unknown>,
    fallbackMessage: string
) => {
    if (response.ok && result.successful) {
        return null;
    }

    if (Array.isArray(result.errors) && result.errors.length > 0) {
        return result.errors[0];
    }

    return fallbackMessage;
};

export const loginUser = async (
    payload: LoginPayload
): Promise<LoginResult> => {
    const response = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    const result = (await response.json()) as ApiResponse<string>;
    const error = parseError(response, result, "Login failed.");
    if (error) {
        throw new Error(error);
    }

    if (typeof result.result !== "string" || !result.result.trim()) {
        throw new Error("Token was not received.");
    }

    return {
        token: result.result,
        userName: typeof result.user?.name === "string" ? result.user.name : "",
        userEmail:
            typeof result.user?.email === "string" ? result.user.email : "",
    };
};

export const registerUser = async (payload: RegisterPayload): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    const result = (await response.json()) as ApiResponse<unknown>;
    const error = parseError(response, result, "Registration failed.");
    if (error) {
        throw new Error(error);
    }
};
