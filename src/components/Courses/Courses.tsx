import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import CourseCard from "./components/CourseCard/CourseCard";
import EmptyCourseList from "./components/EmptyCourseList/EmptyCourseList";
import SearchBar from "./components/SearchBar/SearchBar";
import Button from "../../common/Button/Button";

import type { CoursesProps } from "./Courses.types";
import type { AppDispatch } from "../../store";

import { BUTTON_TEXT } from "../../constants";
import { getAuthors } from "../../store/authors/authors.selectors";
import { getCourses } from "../../store/courses/courses.selectors";
import { deleteCourseThunk } from "../../store/courses/thunk";

import styles from "./Courses.module.css";

const Courses: React.FC<CoursesProps> = ({ canManageCourses, onAddCourse }) => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const courses = useSelector(getCourses);
    const authors = useSelector(getAuthors);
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

    const handleDeleteCourse = (courseId: string) => {
        dispatch(deleteCourseThunk(courseId));
    };

    const handleUpdateCourse = (courseId: string) => {
        navigate(`/courses/update/${courseId}`);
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
                {canManageCourses && filteredCourses.length > 0 ? (
                    <Button
                        buttonText={BUTTON_TEXT.ADD_NEW_COURSE}
                        onClick={onAddCourse}
                    />
                ) : null}
            </div>

            <div className={styles["courses__list"]}>
                {filteredCourses.length > 0 ? (
                    filteredCourses.map((course) => (
                        <CourseCard
                            key={course.id}
                            course={course}
                            authors={authors}
                            canManageCourses={canManageCourses}
                            onShowCourse={(courseId) =>
                                navigate(`/courses/${courseId}`)
                            }
                            onDeleteCourse={handleDeleteCourse}
                            onUpdateCourse={handleUpdateCourse}
                        />
                    ))
                ) : (
                    <EmptyCourseList
                        canManageCourses={canManageCourses}
                        onAddCourse={onAddCourse}
                    />
                )}
            </div>
        </section>
    );
};

export default Courses;
