import { API_BASE_URL } from "../../constants";

import type {
    ApiResponse,
    CurrentUserResult,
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

export const getCurrentUser = async (
    token: string
): Promise<CurrentUserResult> => {
    const response = await fetch(`${API_BASE_URL}/users/me`, {
        method: "GET",
        headers: {
            Authorization: token,
        },
    });

    const result = (await response.json()) as ApiResponse<{
        name?: string;
        email?: string;
        role?: string;
    }>;
    const error = parseError(response, result, "Failed to load current user.");
    if (error) {
        throw new Error(error);
    }

    if (!result.result) {
        throw new Error("Current user was not received.");
    }

    return {
        name: typeof result.result.name === "string" ? result.result.name : "",
        email:
            typeof result.result.email === "string" ? result.result.email : "",
        role: typeof result.result.role === "string" ? result.result.role : "",
    };
};

export const logoutUser = async (token: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/logout`, {
        method: "DELETE",
        headers: {
            Authorization: token,
        },
    });

    if (!response.ok) {
        throw new Error("Logout failed.");
    }
};
