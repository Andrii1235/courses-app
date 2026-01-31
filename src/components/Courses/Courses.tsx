import CourseCard from "./components/CourseCard/CourseCard";
import SearchBar from "./components/SearchBar (extra task)/SearchBar";
import Button from "../../common/Button/Button";

import { CoursesProps } from "./Courses.types";

import { BUTTON_TEXT } from "../../constants";

import styles from "./Courses.module.css";

const Courses: React.FC<CoursesProps> = ({ courses, authors }) => {
    return (
        <section className={`${styles.courses} ${styles["courses--page"]}`}>
            <div className={styles["courses__toolbar"]}>
                <SearchBar />
                <Button buttonText={BUTTON_TEXT.ADD_NEW_COURSE} />
            </div>

            <div className={styles["courses__list"]}>
                {courses.map((course) => (
                    <CourseCard
                        key={course.id}
                        course={course}
                        authors={authors}
                    />
                ))}
            </div>
        </section>
    );
};

export default Courses;
