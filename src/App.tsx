import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Header from "./components/Header/Header";
import AppRoutes from "./routes/AppRoutes";

import type { Author, Course } from "./constants.types";

import {
    mockedAuthorsList,
    mockedCoursesList,
    STORAGE_KEYS,
} from "./constants";
import { loadFromStorage, saveToStorage } from "./helpers/storage";
import useAuthToken from "./hooks/useAuthToken";

import styles from "./App.module.css";

function App() {
    const navigate = useNavigate();
    const location = useLocation();
    const { hasToken, userName, login, logout } = useAuthToken();

    const [courses, setCourses] = useState<Course[]>(() =>
        loadFromStorage(STORAGE_KEYS.COURSES, mockedCoursesList)
    );
    const [authors, setAuthors] = useState<Author[]>(() =>
        loadFromStorage(STORAGE_KEYS.AUTHORS, mockedAuthorsList)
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

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className={styles.app}>
            <Header
                isAuthorized={hasToken}
                userName={userName}
                onLogout={handleLogout}
            />
            <main className={styles["app__content"]}>
                <AppRoutes
                    hasToken={hasToken}
                    courses={courses}
                    authors={authors}
                    setAuthors={setAuthors}
                    setCourses={setCourses}
                    onLogin={login}
                />
            </main>
        </div>
    );
}

export default App;
