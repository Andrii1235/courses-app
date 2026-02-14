import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

import Header from "./components/Header/Header";
import Courses from "./components/Courses/Courses";
import CreateCourse from "./components/CreateCourse/CreateCourse";
import CourseInfo from "./components/CourseInfo/CourseInfo";
import Login from "./components/Login/Login";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import Registration from "./components/Registration/Registration";

import type { Author, Course } from "./constants.types";

import {
    mockedAuthorsList,
    mockedCoursesList,
    STORAGE_KEYS,
} from "./constants";
import { loadFromStorage, saveToStorage } from "./helpers/storage";

import styles from "./App.module.css";

function App() {
    const navigate = useNavigate();
    const [token, setToken] = useState<string | null>(() =>
        localStorage.getItem(STORAGE_KEYS.TOKEN)
    );
    const hasToken = Boolean(token);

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

    const handleLogin = (nextToken: string) => {
        const trimmedToken = nextToken.trim();
        const bearerToken = trimmedToken.startsWith("Bearer ")
            ? trimmedToken
            : `Bearer ${trimmedToken}`;

        setToken(bearerToken);
        localStorage.setItem(STORAGE_KEYS.TOKEN, bearerToken);
    };

    const handleLogout = () => {
        setToken(null);
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        navigate("/login");
    };

    return (
        <div className={styles.app}>
            <Header isAuthorized={hasToken} onLogout={handleLogout} />
            <main className={styles["app__content"]}>
                <Routes>
                    <Route
                        path="/courses"
                        element={
                            <ProtectedRoute isAllowed={hasToken}>
                                <Courses
                                    courses={courses}
                                    authors={authors}
                                    onAddCourse={() => navigate("/courses/add")}
                                />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/courses/add"
                        element={
                            <ProtectedRoute isAllowed={hasToken}>
                                <CreateCourse
                                    authors={authors}
                                    setAuthors={setAuthors}
                                    onCreateCourse={(course) => {
                                        setCourses((prev) => [...prev, course]);
                                        navigate("/courses");
                                    }}
                                    onCancel={() => navigate("/courses")}
                                />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/courses/:courseId"
                        element={
                            <ProtectedRoute isAllowed={hasToken}>
                                <CourseInfo
                                    courses={courses}
                                    authors={authors}
                                />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/login"
                        element={
                            hasToken ? (
                                <Navigate to="/courses" replace />
                            ) : (
                                <Login onLogin={handleLogin} />
                            )
                        }
                    />
                    <Route
                        path="/registration"
                        element={
                            hasToken ? (
                                <Navigate to="/courses" replace />
                            ) : (
                                <Registration />
                            )
                        }
                    />
                    <Route
                        path="/"
                        element={
                            <Navigate
                                to={hasToken ? "/courses" : "/login"}
                                replace
                            />
                        }
                    />
                    <Route
                        path="*"
                        element={
                            <Navigate
                                to={hasToken ? "/courses" : "/login"}
                                replace
                            />
                        }
                    />
                </Routes>
            </main>
        </div>
    );
}

export default App;
