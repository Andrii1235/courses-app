import { createAsyncThunk } from "@reduxjs/toolkit";

import { fetchAuthors } from "../../services/content/content.service";
import type { Author } from "../../constants.types";

export const getAuthorsThunk = createAsyncThunk<Author[]>(
    "authors/getAll",
    async () => fetchAuthors()
);
