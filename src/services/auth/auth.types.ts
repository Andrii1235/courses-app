export interface ApiResponse<T> {
    successful?: boolean;
    result?: T;
    errors?: string[];
    user?: {
        email?: string;
        name?: string;
    };
}

export interface LoginPayload {
    email: string;
    password: string;
}

export interface RegisterPayload {
    name: string;
    email: string;
    password: string;
}

export interface LoginResult {
    token: string;
    userName: string;
    userEmail: string;
}

export interface CurrentUserResult {
    name: string;
    email: string;
    role: string;
}
