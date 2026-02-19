import { Link, useParams } from "react-router-dom";

import formatCreationDate from "../../helpers/formatCreationDate";
import getCourseDuration from "../../helpers/getCourseDuration";
import resolveAuthors from "../../helpers/resolveAuthors";

import { CourseInfoProps } from "./CourseInfo.types";

import Button from "../../common/Button/Button";

import { BUTTON_TEXT } from "../../constants";

import styles from "./CourseInfo.module.css";

const CourseInfo: React.FC<CourseInfoProps> = ({ courses, authors }) => {
    const { courseId } = useParams<{ courseId: string }>();
    const course = courses.find((item) => item.id === courseId);

    if (!course) {
        return (
            <section
                className={`${styles["course-info"]} ${styles["courseInfo--page"]}`}
            >
                <div className={styles["course-info__empty-state"]}>
                    <p className={styles["course-info__card-title"]}>
                        Course not found.
                    </p>
                    <div className={styles["course-info__actions"]}>
                        <Link to="/courses">
                            <Button buttonText={BUTTON_TEXT.BACK} />
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    const authorsString = resolveAuthors(course, authors).join(", ");

    const durationText = getCourseDuration(course.duration);
    const [time = "", unit = ""] = durationText.split(" ");

    return (
        <section
            className={`${styles["course-info"]} ${styles["courseInfo--page"]}`}
        >
            <h2 className={styles["course-info__title"]}>{course.title}</h2>

            <div className={styles["course-info__card"]}>
                <p className={styles["course-info__card-title"]}>
                    Description:
                </p>
                <div className={styles["course-info__description"]}>
                    <p className={styles["course-info__description-text"]}>
                        {course.description}
                    </p>

                    <div className={styles["course-info__meta-column"]}>
                        <p className={styles["course-info__meta-row"]}>
                            <span className={styles["course-info__meta-label"]}>
                                ID:
                            </span>
                            <span className={styles["course-info__meta-value"]}>
                                {course.id}
                            </span>
                        </p>
                        <p className={styles["course-info__meta-row"]}>
                            <span className={styles["course-info__meta-label"]}>
                                Duration:
                            </span>
                            <span className={styles["course-info__meta-value"]}>
                                <span
                                    className={
                                        styles["course-info__duration-time"]
                                    }
                                >
                                    {time}
                                </span>{" "}
                                {unit}
                            </span>
                        </p>
                        <p className={styles["course-info__meta-row"]}>
                            <span className={styles["course-info__meta-label"]}>
                                Created:
                            </span>
                            <span className={styles["course-info__meta-value"]}>
                                {formatCreationDate(course.creationDate)}
                            </span>
                        </p>
                        <p className={styles["course-info__meta-row"]}>
                            <span className={styles["course-info__meta-label"]}>
                                Authors:
                            </span>
                            <span className={styles["course-info__meta-value"]}>
                                {authorsString}
                            </span>
                        </p>
                    </div>
                </div>
            </div>

            <div className={styles["course-info__actions"]}>
                <Link to="/courses">
                    <Button buttonText={BUTTON_TEXT.BACK} />
                </Link>
            </div>
        </section>
    );
};

export default CourseInfo;
