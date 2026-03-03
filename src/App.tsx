import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

import Header from "./components/Header/Header";
import AppRoutes from "./routes/AppRoutes";

import { STORAGE_KEYS } from "./constants";
import { fetchAuthors, fetchCourses } from "./services/content/content.service";
import type { AppDispatch } from "./store";
import { setAuthors as setAuthorsAction } from "./store/authors/authorsSlice";
import { setCourses as setCoursesAction } from "./store/courses/coursesSlice";
import { getIsAuth } from "./store/user/user.selectors";

import styles from "./App.module.css";

function App() {
    const dispatch = useDispatch<AppDispatch>();
    const location = useLocation();
    const hasToken = useSelector(getIsAuth);
    const [hasLoadedContent, setHasLoadedContent] = useState(false);

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, [location.pathname]);

    useEffect(() => {
        const loadContent = async () => {
            try {
                const [coursesResponse, authorsResponse] = await Promise.all([
                    fetchCourses(),
                    fetchAuthors(),
                ]);

                dispatch(setCoursesAction(coursesResponse));
                dispatch(setAuthorsAction(authorsResponse));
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

    const handleLogin = (token: string, userName: string) => {
        const normalizedToken = token.startsWith("Bearer ")
            ? token
            : `Bearer ${token}`;

        localStorage.setItem(STORAGE_KEYS.TOKEN, normalizedToken);
        localStorage.setItem(STORAGE_KEYS.USER_NAME, userName.trim());
    };

    return (
        <div className={styles.app}>
            <Header />
            <main className={styles["app__content"]}>
                <AppRoutes hasToken={hasToken} onLogin={handleLogin} />
            </main>
        </div>
    );
}

export default App;
