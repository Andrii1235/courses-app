import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { STORAGE_KEYS } from "../../constants";
import type { UserState } from "./user.types";

const storedToken = localStorage.getItem(STORAGE_KEYS.TOKEN) ?? "";
const storedName = localStorage.getItem(STORAGE_KEYS.USER_NAME) ?? "";

const initialState: UserState = {
    isAuth: Boolean(storedToken),
    name: storedName,
    email: "",
    token: storedToken,
    role: "",
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUserAuth: (
            state,
            action: PayloadAction<{
                token: string;
                name: string;
                email: string;
                role?: string;
            }>
        ) => {
            state.isAuth = true;
            state.token = action.payload.token;
            state.name = action.payload.name;
            state.email = action.payload.email;
            state.role = action.payload.role ?? "";
        },
        removeUser: (state) => {
            state.isAuth = false;
            state.token = "";
            state.name = "";
            state.email = "";
            state.role = "";
        },
    },
});

export const { setUserAuth, removeUser } = userSlice.actions;
export default userSlice.reducer;
