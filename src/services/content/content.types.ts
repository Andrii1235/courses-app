export interface ApiListResponse<T> {
    successful?: boolean;
    result?: T[];
    errors?: string[];
}

export interface ApiItemResponse<T> {
    successful?: boolean;
    result?: T;
    errors?: string[];
}

export interface CreateCoursePayload {
    title: string;
    description: string;
    duration: number;
    authors: string[];
}

export interface CreateAuthorPayload {
    name: string;
}
