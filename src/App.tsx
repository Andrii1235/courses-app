import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Header from "./components/Header/Header";
import AppRoutes from "./routes/AppRoutes";

import type { Author, Course } from "./constants.types";

import { STORAGE_KEYS } from "./constants";
import { loadFromStorage, saveToStorage } from "./helpers/storage";
import useAuthToken from "./hooks/useAuthToken";

import styles from "./App.module.css";

function App() {
    const navigate = useNavigate();
    const location = useLocation();
    const { hasToken, userName, login, logout } = useAuthToken();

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
