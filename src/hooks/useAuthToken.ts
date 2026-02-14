import { useEffect, useState } from "react";

import { STORAGE_KEYS } from "../constants";

const useAuthToken = () => {
    const [token, setToken] = useState<string | null>(() =>
        localStorage.getItem(STORAGE_KEYS.TOKEN)
    );
    const [userName, setUserName] = useState<string>(() =>
        localStorage.getItem(STORAGE_KEYS.USER_NAME) ?? ""
    );

    useEffect(() => {
        const onStorage = (event: StorageEvent) => {
            if (event.key === STORAGE_KEYS.TOKEN) {
                setToken(event.newValue);
            }

            if (event.key === STORAGE_KEYS.USER_NAME) {
                setUserName(event.newValue ?? "");
            }
        };

        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, []);

    const login = (nextToken: string, nextUserName: string) => {
        const trimmedToken = nextToken.trim();
        if (!trimmedToken) {
            return;
        }

        const bearerToken = trimmedToken.startsWith("Bearer ")
            ? trimmedToken
            : `Bearer ${trimmedToken}`;

        setToken(bearerToken);
        localStorage.setItem(STORAGE_KEYS.TOKEN, bearerToken);

        const trimmedUserName = nextUserName.trim();
        setUserName(trimmedUserName);
        localStorage.setItem(STORAGE_KEYS.USER_NAME, trimmedUserName);
    };

    const logout = () => {
        setToken(null);
        setUserName("");
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER_NAME);
    };

    return {
        token,
        userName,
        hasToken: Boolean(token),
        login,
        logout,
    };
};

export default useAuthToken;
