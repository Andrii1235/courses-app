import Button from "../../../../common/Button/Button";
import editIcon from "../../../../assets/course_card_buttons/edit_button_icon.svg";
import trashIcon from "../../../../assets/course_card_buttons/trash_button_icon.svg";

import formatCreationDate from "../../../../helpers/formatCreationDate";
import getCourseDuration from "../../../../helpers/getCourseDuration";
import resolveAuthors from "../../../../helpers/resolveAuthors";

import { CourseCardProps } from "./CourseCard.types";

import { BUTTON_TEXT } from "../../../../constants";

import styles from "./CourseCard.module.css";

const CourseCard: React.FC<CourseCardProps> = ({
    course,
    authors,
    canManageCourses,
    onShowCourse,
    onDeleteCourse,
    onUpdateCourse,
}) => {
    const authorsString = resolveAuthors(course, authors).join(", ");

    return (
        <article className={styles["course-card"]}>
            <h2 className={styles["course-card__title"]}>{course.title}</h2>

            <div className={styles["course-card__main"]}>
                <p className={styles["course-card__description"]}>
                    {course.description}
                </p>

                <div className={styles["course-card__sidebar"]}>
                    <div className={styles["course-card__info"]}>
                        <div className={styles["course-card__info-row"]}>
                            <span className={styles["course-card__label"]}>
                                Authors:
                            </span>
                            <span
                                className={`${styles["course-card__value"]} ${styles["course-card__authors"]}`}
                            >
                                {authorsString}
                            </span>
                        </div>

                        <div className={styles["course-card__info-row"]}>
                            <span className={styles["course-card__label"]}>
                                Duration:
                            </span>
                            <span className={styles["course-card__value"]}>
                                {getCourseDuration(course.duration)}
                            </span>
                        </div>

                        <div className={styles["course-card__info-row"]}>
                            <span className={styles["course-card__label"]}>
                                Created:
                            </span>
                            <span className={styles["course-card__value"]}>
                                {formatCreationDate(course.creationDate)}
                            </span>
                        </div>
                    </div>

                    <div className={styles["course-card__button-wrapper"]}>
                        <Button
                            buttonText={BUTTON_TEXT.SHOW_COURSE}
                            onClick={() => onShowCourse?.(course.id)}
                        />
                        {canManageCourses ? (
                            <>
                                <Button
                                    aria-label="Delete course"
                                    title="Delete course"
                                    className={
                                        styles["course-card__icon-button"]
                                    }
                                    onClick={() => onDeleteCourse?.(course.id)}
                                >
                                    <img
                                        src={trashIcon}
                                        alt=""
                                        className={styles["course-card__icon"]}
                                    />
                                </Button>
                                <Button
                                    aria-label="Edit course"
                                    title="Edit course"
                                    className={
                                        styles["course-card__icon-button"]
                                    }
                                    onClick={() => onUpdateCourse?.(course.id)}
                                >
                                    <img
                                        src={editIcon}
                                        alt=""
                                        className={styles["course-card__icon"]}
                                    />
                                </Button>
                            </>
                        ) : null}
                    </div>
                </div>
            </div>
        </article>
    );
};

export default CourseCard;
