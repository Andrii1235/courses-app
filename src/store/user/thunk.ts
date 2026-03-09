import { createAsyncThunk } from "@reduxjs/toolkit";

import { STORAGE_KEYS } from "../../constants";
import { getCurrentUser, logoutUser } from "../../services/auth/auth.service";
import type { CurrentUserResult } from "../../services/auth/auth.types";
import type { RootState } from "../index";

export const getCurrentUserThunk = createAsyncThunk<
    CurrentUserResult,
    void,
    { state: RootState }
>("user/getCurrentUser", async (_, { getState }) => {
    const tokenFromState = getState().user.token;
    const tokenFromStorage = localStorage.getItem(STORAGE_KEYS.TOKEN) ?? "";
    const token = tokenFromState || tokenFromStorage;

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
    const tokenFromState = getState().user.token;
    const tokenFromStorage = localStorage.getItem(STORAGE_KEYS.TOKEN) ?? "";
    const token = tokenFromState || tokenFromStorage;

    if (!token) {
        throw new Error("Token is missing.");
    }

    await logoutUser(token);
});
