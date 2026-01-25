import Header from "./components/Header/Header";
import EmptyCourseList from "./components/EmptyCourseList/EmptyCourseList";
import Courses from "./components/Courses/Courses";

import { mockedCoursesList, mockedAuthorsList } from "./constants";

import styles from "./App.module.css";
import CourseInfo from "./components/CourseInfo/CourseInfo";

function App() {
    const hasCourses = mockedCoursesList.length > 0;

    return (
        <div className={styles.app}>
            <Header />
            <main className={styles["app__content"]}>
                {hasCourses ? (
                    <Courses
                        courses={mockedCoursesList}
                        authors={mockedAuthorsList}
                    />
                ) : (
                    <EmptyCourseList />
                )}
                <CourseInfo courses={mockedCoursesList} authors={mockedAuthorsList} showCourseId="b5630fdd-7bf7-4d39-b75a-2b5906fd0916" onBack={()=>{}}/>
            </main>
        </div>
    );
}

export default App;
