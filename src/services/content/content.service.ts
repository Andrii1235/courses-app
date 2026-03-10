import { API_BASE_URL } from "../../constants";
import type { Author, Course } from "../../constants.types";
import type { ApiListResponse } from "./content.types";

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
