import { createAsyncThunk } from "@reduxjs/toolkit";

import { getAuthToken } from "../../helpers/getAuthToken";
import { getCurrentUser, logoutUser } from "../../services/auth/auth.service";
import type { CurrentUserResult } from "../../services/auth/auth.types";
import type { RootState } from "../index";

export const getCurrentUserThunk = createAsyncThunk<
    CurrentUserResult,
    void,
    { state: RootState }
>("user/getCurrentUser", async (_, { getState }) => {
    const token = getAuthToken(getState().user.token);

    if (!token) {
        throw new Error("Token is missing.");
    }

    return getCurrentUser(token);
});

export const logoutUserThunk = createAsyncThunk<
    void,
    void,
    { state: RootState }
>("user/logout", async (_, { getState }) => {
    const token = getAuthToken(getState().user.token);

    if (!token) {
        throw new Error("Token is missing.");
    }

    await logoutUser(token);
});
