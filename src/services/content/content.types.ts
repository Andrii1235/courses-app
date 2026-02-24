export interface ApiListResponse<T> {
    successful?: boolean;
    result?: T[];
    errors?: string[];
}
