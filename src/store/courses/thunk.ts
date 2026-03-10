import { createAsyncThunk } from "@reduxjs/toolkit";

import { STORAGE_KEYS } from "../../constants";
import type { Course } from "../../constants.types";
import {
    deleteCourse,
    fetchCourses,
} from "../../services/content/content.service";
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
