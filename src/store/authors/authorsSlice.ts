import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { Author } from "../../constants.types";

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
});

export const { setAuthors, addAuthor, removeAuthor } = authorsSlice.actions;
export default authorsSlice.reducer;
