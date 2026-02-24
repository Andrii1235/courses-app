import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { STORAGE_KEYS } from "../../constants";
import type { Author } from "../../constants.types";
import { loadFromStorage } from "../../helpers/storage";

const initialState: Author[] = loadFromStorage<Author[]>(
    STORAGE_KEYS.AUTHORS,
    []
);

const authorsSlice = createSlice({
    name: "authors",
    initialState,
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
