import { STORAGE_KEYS } from "../constants";

export const getAuthToken = (stateToken: string): string =>
    stateToken || localStorage.getItem(STORAGE_KEYS.TOKEN) || "";
