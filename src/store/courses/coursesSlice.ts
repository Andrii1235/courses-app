import { createSlice } from "@reduxjs/toolkit";

import type { Course } from "../../constants.types";
import {
    createCourseThunk,
    deleteCourseThunk,
    getCoursesThunk,
    updateCourseThunk,
} from "./thunk";

const coursesInitialState: Course[] = [];

const coursesSlice = createSlice({
    name: "courses",
    initialState: coursesInitialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getCoursesThunk.fulfilled, (_state, action) => {
            return action.payload;
        });
        builder.addCase(createCourseThunk.fulfilled, (state, action) => {
            state.push(action.payload);
        });
        builder.addCase(updateCourseThunk.fulfilled, (state, action) => {
            const courseIndex = state.findIndex(
                (course) => course.id === action.payload.id
            );

            if (courseIndex !== -1) {
                state[courseIndex] = action.payload;
            } else {
                state.push(action.payload);
            }
        });
        builder.addCase(deleteCourseThunk.fulfilled, (state, action) => {
            return state.filter((course) => course.id !== action.payload);
        });
    },
});

export default coursesSlice.reducer;
