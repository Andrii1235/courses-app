import { useState } from "react";
import { useNavigate } from "react-router-dom";

import CourseCard from "./components/CourseCard/CourseCard";
import SearchBar from "./components/SearchBar/SearchBar";
import Button from "../../common/Button/Button";

import { CoursesProps } from "./Courses.types";

import { BUTTON_TEXT } from "../../constants";

import styles from "./Courses.module.css";

const Courses: React.FC<CoursesProps> = ({
    courses,
    authors,
    isAuthorized,
    onAddCourse,
}) => {
    const navigate = useNavigate();
    const [searchValue, setSearchValue] = useState("");
    const [appliedQuery, setAppliedQuery] = useState("");

    const handleSearch = () => {
        setAppliedQuery(searchValue);
    };

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const nextValue = event.target.value;
        setSearchValue(nextValue);
        if (nextValue.trim() === "") {
            setAppliedQuery("");
        }
    };

    const filteredCourses = courses.filter((course) => {
        const query = appliedQuery.trim().toLowerCase();
        if (!query) return true;
        const titleMatch = course.title.toLowerCase().includes(query);
        const idMatch = course.id.toLowerCase().includes(query);
        return titleMatch || idMatch;
    });
    return (
        <section className={`${styles.courses} ${styles["courses--page"]}`}>
            <div className={styles["courses__toolbar"]}>
                <SearchBar
                    value={searchValue}
                    onChange={handleSearchChange}
                    onSearch={handleSearch}
                />
                <Button
                    buttonText={BUTTON_TEXT.ADD_NEW_COURSE}
                    onClick={onAddCourse}
                />
            </div>

            <div className={styles["courses__list"]}>
                {filteredCourses.map((course) => (
                    <CourseCard
                        key={course.id}
                        course={course}
                        authors={authors}
                        isAuthorized={isAuthorized}
                        onShowCourse={(courseId) =>
                            navigate(`/courses/${courseId}`)
                        }
                    />
                ))}
            </div>
        </section>
    );
};

export default Courses;
