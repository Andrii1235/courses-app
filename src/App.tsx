import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

import Header from "./components/Header/Header";
import Courses from "./components/Courses/Courses";
import CreateCourse from "./components/CreateCourse/CreateCourse";
import CourseInfo from "./components/CourseInfo/CourseInfo";
import Login from "./components/Login/Login";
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

    return (
        <div className={styles.app}>
            <Header />
            <main className={styles["app__content"]}>
                <Routes>
                    <Route
                        path="/courses"
                        element={
                            <Courses
                                courses={courses}
                                authors={authors}
                                onAddCourse={() => navigate("/courses/add")}
                            />
                        }
                    />
                    <Route
                        path="/courses/add"
                        element={
                            <CreateCourse
                                authors={authors}
                                setAuthors={setAuthors}
                                onCreateCourse={(course) => {
                                    setCourses((prev) => [...prev, course]);
                                    navigate("/courses");
                                }}
                                onCancel={() => navigate("/courses")}
                            />
                        }
                    />
                    <Route
                        path="/courses/:courseId"
                        element={
                            <CourseInfo courses={courses} authors={authors} />
                        }
                    />
                    <Route path="/login" element={<Login />} />
                    <Route path="/registration" element={<Registration />} />
                    <Route
                        path="*"
                        element={<Navigate to="/courses" replace />}
                    />
                </Routes>
            </main>
        </div>
    );
}

export default App;
