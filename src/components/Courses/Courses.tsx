import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import CourseCard from "./components/CourseCard/CourseCard";
import SearchBar from "./components/SearchBar/SearchBar";
import Button from "../../common/Button/Button";

import type { CoursesProps } from "./Courses.types";
import type { AppDispatch } from "../../store";

import { BUTTON_TEXT } from "../../constants";
import {
    fetchAuthors,
    fetchCourses,
} from "../../services/content/content.service";
import { setAuthors as setAuthorsAction } from "../../store/authors/authorsSlice";
import { getAuthors } from "../../store/authors/authors.selectors";
import {
    removeCourse as removeCourseAction,
    setCourses as setCoursesAction,
} from "../../store/courses/coursesSlice";
import { getCourses } from "../../store/courses/courses.selectors";

import styles from "./Courses.module.css";

const Courses: React.FC<CoursesProps> = ({
    isAuthorized,
    setCourses,
    setAuthors,
    onAddCourse,
}) => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const courses = useSelector(getCourses);
    const authors = useSelector(getAuthors);
    const [searchValue, setSearchValue] = useState("");
    const [appliedQuery, setAppliedQuery] = useState("");

    useEffect(() => {
        const loadContent = async () => {
            try {
                const [coursesResponse, authorsResponse] = await Promise.all([
                    fetchCourses(),
                    fetchAuthors(),
                ]);

                dispatch(setCoursesAction(coursesResponse));
                dispatch(setAuthorsAction(authorsResponse));
                setCourses(coursesResponse);
                setAuthors(authorsResponse);
            } catch (error) {
                console.error(error);
            }
        };

        loadContent();
    }, [dispatch, setCourses, setAuthors]);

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
        dispatch(removeCourseAction(courseId));
        setCourses((prev) => prev.filter((course) => course.id !== courseId));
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
                        onDeleteCourse={handleDeleteCourse}
                    />
                ))}
            </div>
        </section>
    );
};

export default Courses;
