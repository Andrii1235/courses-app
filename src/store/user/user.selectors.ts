import type { RootState } from "../index";

export const getIsAuth = (state: RootState) => state.user.isAuth;
export const getIsUserLoaded = (state: RootState) => state.user.isUserLoaded;
export const getUserName = (state: RootState) => state.user.name;
export const getUserRole = (state: RootState) => state.user.role;
