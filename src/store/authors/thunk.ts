import { createAsyncThunk } from "@reduxjs/toolkit";

import { STORAGE_KEYS } from "../../constants";
import type { Author } from "../../constants.types";
import {
    createAuthor,
    fetchAuthors,
} from "../../services/content/content.service";
import type { CreateAuthorPayload } from "../../services/content/content.types";
import type { RootState } from "../index";

export const getAuthorsThunk = createAsyncThunk<Author[]>(
    "authors/getAll",
    async () => fetchAuthors()
);

export const createAuthorThunk = createAsyncThunk<
    Author,
    CreateAuthorPayload,
    { state: RootState }
>("authors/create", async (payload, { getState }) => {
    const tokenFromState = getState().user.token;
    const tokenFromStorage = localStorage.getItem(STORAGE_KEYS.TOKEN) ?? "";
    const token = tokenFromState || tokenFromStorage;

    if (!token) {
        throw new Error("Token is missing.");
    }

    return createAuthor(payload, token);
});
