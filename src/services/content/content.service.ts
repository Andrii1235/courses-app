import { API_BASE_URL } from "../../constants";
import type { Author, Course } from "../../constants.types";
import type {
    ApiItemResponse,
    ApiListResponse,
    CreateAuthorPayload,
    CreateCoursePayload,
} from "./content.types";

const parseListResponse = <T>(
    response: Response,
    payload: ApiListResponse<T>,
    fallbackMessage: string
) => {
    if (response.ok && payload.successful && Array.isArray(payload.result)) {
        return payload.result;
    }

    if (Array.isArray(payload.errors) && payload.errors.length > 0) {
        throw new Error(payload.errors[0]);
    }

    throw new Error(fallbackMessage);
};

const parseItemResponse = <T>(
    response: Response,
    payload: ApiItemResponse<T>,
    fallbackMessage: string
) => {
    if (response.ok && payload.successful && payload.result) {
        return payload.result;
    }

    if (Array.isArray(payload.errors) && payload.errors.length > 0) {
        throw new Error(payload.errors[0]);
    }

    throw new Error(fallbackMessage);
};

export const fetchCourses = async (): Promise<Course[]> => {
    const response = await fetch(`${API_BASE_URL}/courses/all`);
    const payload = (await response.json()) as ApiListResponse<Course>;
    return parseListResponse(response, payload, "Failed to load courses.");
};

export const fetchAuthors = async (): Promise<Author[]> => {
    const response = await fetch(`${API_BASE_URL}/authors/all`);
    const payload = (await response.json()) as ApiListResponse<Author>;
    return parseListResponse(response, payload, "Failed to load authors.");
};

export const deleteCourse = async (
    courseId: string,
    token: string
): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/courses/${courseId}`, {
        method: "DELETE",
        headers: {
            Authorization: token,
        },
    });

    if (!response.ok) {
        throw new Error("Failed to delete course.");
    }
};

export const createCourse = async (
    payload: CreateCoursePayload,
    token: string
): Promise<Course> => {
    const response = await fetch(`${API_BASE_URL}/courses/add`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: token,
        },
        body: JSON.stringify(payload),
    });
    const result = (await response.json()) as ApiItemResponse<Course>;

    return parseItemResponse(response, result, "Failed to create course.");
};

export const createAuthor = async (
    payload: CreateAuthorPayload,
    token: string
): Promise<Author> => {
    const response = await fetch(`${API_BASE_URL}/authors/add`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: token,
        },
        body: JSON.stringify(payload),
    });
    const result = (await response.json()) as ApiItemResponse<Author>;

    return parseItemResponse(response, result, "Failed to create author.");
};

export const updateCourse = async (
    courseId: string,
    payload: CreateCoursePayload,
    token: string
): Promise<Course> => {
    const response = await fetch(`${API_BASE_URL}/courses/${courseId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: token,
        },
        body: JSON.stringify(payload),
    });
    const result = (await response.json()) as ApiItemResponse<Course>;

    return parseItemResponse(response, result, "Failed to update course.");
};
