import type { RootState } from "../index";

export const getIsAuth = (state: RootState) => state.user.isAuth;
export const getUserName = (state: RootState) => state.user.name;
