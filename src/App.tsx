import { useEffect, useState } from "react";

import Header from "./components/Header/Header";
import CreateCourse from "./components/CreateCourse/CreateCourse";

import type { Author, Course } from "./constants.types";

import { mockedAuthorsList, mockedCoursesList, STORAGE_KEYS } from "./constants";
import { loadFromStorage, saveToStorage } from "./helpers/storage";

import styles from "./App.module.css";

function App() {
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
                <CreateCourse
                    authors={authors}
                    setAuthors={setAuthors}
                    onCreateCourse={(course) =>
                        setCourses((prev) => [...prev, course])
                    }
                />
            </main>
        </div>
    );
}

export default App;
