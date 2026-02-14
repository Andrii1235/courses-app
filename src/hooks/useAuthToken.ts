import { useEffect, useState } from "react";

import { STORAGE_KEYS } from "../constants";

const useAuthToken = () => {
    const [token, setToken] = useState<string | null>(() =>
        localStorage.getItem(STORAGE_KEYS.TOKEN)
    );

    useEffect(() => {
        const onStorage = (event: StorageEvent) => {
            if (event.key === STORAGE_KEYS.TOKEN) {
                setToken(event.newValue);
            }
        };

        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, []);

    const login = (nextToken: string) => {
        const trimmedToken = nextToken.trim();
        if (!trimmedToken) {
            return;
        }

        const bearerToken = trimmedToken.startsWith("Bearer ")
            ? trimmedToken
            : `Bearer ${trimmedToken}`;

        setToken(bearerToken);
        localStorage.setItem(STORAGE_KEYS.TOKEN, bearerToken);
    };

    const logout = () => {
        setToken(null);
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
    };

    return {
        token,
        hasToken: Boolean(token),
        login,
        logout,
    };
};

export default useAuthToken;
