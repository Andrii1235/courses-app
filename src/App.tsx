import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

import Header from "./components/Header/Header";
import AppRoutes from "./routes/AppRoutes";

import type { Author, Course } from "./constants.types";

import { STORAGE_KEYS } from "./constants";
import { loadFromStorage, saveToStorage } from "./helpers/storage";
import { getIsAuth } from "./store/user/user.selectors";

import styles from "./App.module.css";

function App() {
    const location = useLocation();
    const hasToken = useSelector(getIsAuth);

    const [courses, setCourses] = useState<Course[]>(() =>
        loadFromStorage<Course[]>(STORAGE_KEYS.COURSES, [])
    );
    const [authors, setAuthors] = useState<Author[]>(() =>
        loadFromStorage<Author[]>(STORAGE_KEYS.AUTHORS, [])
    );

    useEffect(() => {
        saveToStorage(STORAGE_KEYS.COURSES, courses);
    }, [courses]);

    useEffect(() => {
        saveToStorage(STORAGE_KEYS.AUTHORS, authors);
    }, [authors]);

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, [location.pathname]);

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
                <AppRoutes
                    hasToken={hasToken}
                    courses={courses}
                    authors={authors}
                    setAuthors={setAuthors}
                    setCourses={setCourses}
                    onLogin={handleLogin}
                />
            </main>
        </div>
    );
}

export default App;
