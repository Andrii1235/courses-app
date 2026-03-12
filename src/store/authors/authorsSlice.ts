import { createSlice } from "@reduxjs/toolkit";

import type { Author } from "../../constants.types";
import { createAuthorThunk, getAuthorsThunk } from "./thunk";

const authorsInitialState: Author[] = [];

const authorsSlice = createSlice({
    name: "authors",
    initialState: authorsInitialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getAuthorsThunk.fulfilled, (_state, action) => {
            return action.payload;
        });
        builder.addCase(createAuthorThunk.fulfilled, (state, action) => {
            state.push(action.payload);
        });
    },
});

export default authorsSlice.reducer;
