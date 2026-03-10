import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { Author } from "../../constants.types";
import { createAuthorThunk, getAuthorsThunk } from "./thunk";

const authorsInitialState: Author[] = [];

const authorsSlice = createSlice({
    name: "authors",
    initialState: authorsInitialState,
    reducers: {
        setAuthors: (_state, action: PayloadAction<Author[]>) => action.payload,
        addAuthor: (state, action: PayloadAction<Author>) => {
            state.push(action.payload);
        },
        removeAuthor: (state, action: PayloadAction<string>) =>
            state.filter((author) => author.id !== action.payload),
    },
    extraReducers: (builder) => {
        builder.addCase(getAuthorsThunk.fulfilled, (_state, action) => {
            return action.payload;
        });
        builder.addCase(createAuthorThunk.fulfilled, (state, action) => {
            state.push(action.payload);
        });
    },
});

export const { setAuthors, addAuthor, removeAuthor } = authorsSlice.actions;
export default authorsSlice.reducer;
