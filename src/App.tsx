import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

import Header from "./components/Header/Header";
import AppRoutes from "./routes/AppRoutes";

import { STORAGE_KEYS } from "./constants";
import type { AppDispatch } from "./store";
import { getAuthorsThunk } from "./store/authors/thunk";
import { getCoursesThunk } from "./store/courses/thunk";
import { getIsAuth, getIsUserLoaded } from "./store/user/user.selectors";
import { removeUser } from "./store/user/userSlice";
import { getCurrentUserThunk } from "./store/user/thunk";

import styles from "./App.module.css";

function App() {
    const dispatch = useDispatch<AppDispatch>();
    const location = useLocation();
    const hasToken = useSelector(getIsAuth);
    const isUserLoaded = useSelector(getIsUserLoaded);
    const [hasLoadedContent, setHasLoadedContent] = useState(false);

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, [location.pathname]);

    useEffect(() => {
        const loadContent = async () => {
            try {
                await Promise.all([
                    dispatch(getCoursesThunk()).unwrap(),
                    dispatch(getAuthorsThunk()).unwrap(),
                ]);
            } catch (error) {
                console.error(error);
            } finally {
                setHasLoadedContent(true);
            }
        };

        if (!hasLoadedContent) {
            loadContent();
        }
    }, [dispatch, hasLoadedContent]);

    useEffect(() => {
        if (!hasToken) {
            return;
        }
        dispatch(getCurrentUserThunk())
            .unwrap()
            .catch(() => {
                dispatch(removeUser());
                localStorage.removeItem(STORAGE_KEYS.TOKEN);
                localStorage.removeItem(STORAGE_KEYS.USER_NAME);
            });
    }, [dispatch, hasToken]);

    const handleLogin = (token: string, userName: string) => {
        localStorage.setItem(STORAGE_KEYS.TOKEN, token);
        localStorage.setItem(STORAGE_KEYS.USER_NAME, userName.trim());
    };

    return (
        <div className={styles.app}>
            <Header />
            <main className={styles["app__content"]}>
                {!hasLoadedContent || (hasToken && !isUserLoaded) ? null : (
                    <AppRoutes hasToken={hasToken} onLogin={handleLogin} />
                )}
            </main>
        </div>
    );
}

export default App;
