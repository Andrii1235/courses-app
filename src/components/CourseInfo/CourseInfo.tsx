import formatCreationDate from "../../helpers/formatCreationDate";
import getCourseDuration from "../../helpers/getCourseDuration";
import resolveAuthors from "../../helpers/resolveAuthors";

import { CourseInfoProps } from "./CourseInfo.types";

import Button from "../../common/Button/Button";

import { BUTTON_TEXT, mockedAuthorsList, mockedCoursesList } from "../../constants";

import styles from "./CourseInfo.module.css";

const CourseInfo: React.FC<CourseInfoProps> = ({
    course,
    authors = [],
    onBack,
}) => {
    const courseData = course ?? mockedCoursesList[0];
    const authorsData =
        (authors && authors.length > 0 ? authors : mockedAuthorsList) ?? [];

    if (!courseData) {
        return (
            <section
                className={`${styles["course-info"]} ${styles["page--courseInfo"]}`}
            >
                <div className={styles["course-info__actions"]}>
                    <Button buttonText={BUTTON_TEXT.BACK} onClick={onBack} />
                </div>
            </section>
        );
    }

    const authorsString = resolveAuthors(courseData, authorsData).join(", ");

    const durationText = getCourseDuration(courseData.duration);
    const [time, unit] = durationText.split(" ");

    return (
        <section
            className={`${styles["course-info"]} ${styles["page--courseInfo"]}`}
        >
            <h2 className={styles["course-info__title"]}>{courseData.title}</h2>

            <div className={styles["course-info__card"]}>
                <p className={styles["course-info__card-title"]}>
                    Description:
                </p>
                <div className={styles["course-info__description"]}>
                    <p className={styles["course-info__description-text"]}>
                        {courseData.description}
                    </p>

                    <div className={styles["course-info__meta-column"]}>
                        <p className={styles["course-info__meta-row"]}>
                            <span className={styles["course-info__meta-label"]}>
                                ID:
                            </span>
                            <span className={styles["course-info__meta-value"]}>
                                {courseData.id}
                            </span>
                        </p>
                        <p className={styles["course-info__meta-row"]}>
                            <span className={styles["course-info__meta-label"]}>
                                Duration:
                            </span>
                            <span
                                className={styles["course-info__meta-duration"]}
                            >
                                <span
                                    className={
                                        styles["course-info__meta-value--bold"]
                                    }
                                >
                                    {time}
                                </span>{" "}
                                <span
                                    className={
                                        styles["course-info__meta-value"]
                                    }
                                >
                                    {unit}
                                </span>
                            </span>
                        </p>
                        <p className={styles["course-info__meta-row"]}>
                            <span className={styles["course-info__meta-label"]}>
                                Created:
                            </span>
                            <span className={styles["course-info__meta-value"]}>
                                {formatCreationDate(courseData.creationDate)}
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
                <Button buttonText={BUTTON_TEXT.BACK} onClick={onBack} />
            </div>
        </section>
    );
};

export default CourseInfo;
