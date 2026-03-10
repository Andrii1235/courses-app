import { createAsyncThunk } from "@reduxjs/toolkit";

import { STORAGE_KEYS } from "../../constants";
import type { Course } from "../../constants.types";
import {
    createCourse,
    deleteCourse,
    fetchCourses,
    updateCourse,
} from "../../services/content/content.service";
import type { CreateCoursePayload } from "../../services/content/content.types";
import type { RootState } from "../index";

export const getCoursesThunk = createAsyncThunk<Course[]>(
    "courses/getAll",
    async () => fetchCourses()
);

export const deleteCourseThunk = createAsyncThunk<
    string,
    string,
    { state: RootState }
>("courses/delete", async (courseId, { getState }) => {
    const tokenFromState = getState().user.token;
    const tokenFromStorage = localStorage.getItem(STORAGE_KEYS.TOKEN) ?? "";
    const token = tokenFromState || tokenFromStorage;

    if (!token) {
        throw new Error("Token is missing.");
    }

    await deleteCourse(courseId, token);

    return courseId;
});

export const createCourseThunk = createAsyncThunk<
    Course,
    CreateCoursePayload,
    { state: RootState }
>("courses/create", async (payload, { getState }) => {
    const tokenFromState = getState().user.token;
    const tokenFromStorage = localStorage.getItem(STORAGE_KEYS.TOKEN) ?? "";
    const token = tokenFromState || tokenFromStorage;

    if (!token) {
        throw new Error("Token is missing.");
    }

    return createCourse(payload, token);
});

export const updateCourseThunk = createAsyncThunk<
    Course,
    { courseId: string; payload: CreateCoursePayload },
    { state: RootState }
>("courses/update", async ({ courseId, payload }, { getState }) => {
    const tokenFromState = getState().user.token;
    const tokenFromStorage = localStorage.getItem(STORAGE_KEYS.TOKEN) ?? "";
    const token = tokenFromState || tokenFromStorage;

    if (!token) {
        throw new Error("Token is missing.");
    }

    return updateCourse(courseId, payload, token);
});
