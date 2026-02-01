import Header from "./components/Header/Header";
import EmptyCourseList from "./components/EmptyCourseList/EmptyCourseList";
import Courses from "./components/Courses/Courses";

import { mockedCoursesList, mockedAuthorsList } from "./constants";

import styles from "./App.module.css";
import Registration from "./components/Registration/Registration";

function App() {
    const hasCourses = mockedCoursesList.length > 0;

    return (
        <div className={styles.app}>
            <Header />
            <main className={styles["app__content"]}>
                {/* {hasCourses ? (
                    <Courses
                        courses={mockedCoursesList}
                        authors={mockedAuthorsList}
                    />
                ) : (
                    <EmptyCourseList />
                )} */}
                <Registration/>
            </main>
        </div>
    );
}

export default App;
