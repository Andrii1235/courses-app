import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { STORAGE_KEYS } from "../../constants";
import type { Course } from "../../constants.types";
import { loadFromStorage } from "../../helpers/storage";

const initialState: Course[] = loadFromStorage<Course[]>(
    STORAGE_KEYS.COURSES,
    []
);

const coursesSlice = createSlice({
    name: "courses",
    initialState,
    reducers: {
        setCourses: (_state, action: PayloadAction<Course[]>) => action.payload,
        addCourse: (state, action: PayloadAction<Course>) => {
            state.push(action.payload);
        },
        removeCourse: (state, action: PayloadAction<string>) =>
            state.filter((course) => course.id !== action.payload),
    },
});

export const { setCourses, addCourse, removeCourse } = coursesSlice.actions;
export default coursesSlice.reducer;
