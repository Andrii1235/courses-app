import { createAsyncThunk } from "@reduxjs/toolkit";

import type { Author } from "../../constants.types";
import { getAuthToken } from "../../helpers/getAuthToken";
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
    const token = getAuthToken(getState().user.token);

    if (!token) {
        throw new Error("Token is missing.");
    }

    return createAuthor(payload, token);
});
