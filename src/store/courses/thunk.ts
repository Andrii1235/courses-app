import { createAsyncThunk } from "@reduxjs/toolkit";

import { fetchCourses } from "../../services/content/content.service";
import type { Course } from "../../constants.types";

export const getCoursesThunk = createAsyncThunk<Course[]>(
    "courses/getAll",
    async () => fetchCourses()
);
