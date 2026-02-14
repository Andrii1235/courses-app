export interface ApiResponse<T> {
    successful?: boolean;
    result?: T;
    errors?: string[];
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
