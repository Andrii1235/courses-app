import formatCreationDate from "../../helpers/formatCreationDate";
import getCourseDuration from "../../helpers/getCourseDuration";
import resolveAuthors from "../../helpers/resolveAuthors";

import { CourseInfoProps } from "./CourseInfo.types";

import Button from "../../common/Button/Button";

import { BUTTON_TEXT } from "../../constants";

import styles from "./CourseInfo.module.css";

const CourseInfo: React.FC<CourseInfoProps> = (props) => {
    console.log("props", props);
    throw new Error(JSON.stringify(props));

    const authorsString = resolveAuthors(props.course, props.authors).join(
        ", "
    );

    const durationText = getCourseDuration(props.course?.duration);

    return (
        <section
            className={`${styles["course-info"]} ${styles["page--courseInfo"]}`}
        >
            <h2 className={styles["course-info__title"]}>
                {props.course?.title}
            </h2>

            <div className={styles["course-info__card"]}>
                <p className={styles["course-info__card-title"]}>
                    Description:
                </p>
                <div className={styles["course-info__description"]}>
                    <p className={styles["course-info__description-text"]}>
                        {props.course?.description}
                    </p>

                    <div className={styles["course-info__meta-column"]}>
                        <p className={styles["course-info__meta-row"]}>
                            <span className={styles["course-info__meta-label"]}>
                                ID:
                            </span>
                            <span className={styles["course-info__meta-value"]}>
                                {props.course?.id}
                            </span>
                        </p>
                        <p className={styles["course-info__meta-row"]}>
                            <span className={styles["course-info__meta-label"]}>
                                Duration:
                            </span>
                            <span className={styles["course-info__meta-value"]}>
                                {durationText}
                            </span>
                        </p>
                        <p className={styles["course-info__meta-row"]}>
                            <span className={styles["course-info__meta-label"]}>
                                Created:
                            </span>
                            <span className={styles["course-info__meta-value"]}>
                                {formatCreationDate(props.course?.creationDate)}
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
                <Button buttonText={BUTTON_TEXT.BACK} onClick={props.onBack} />
            </div>
        </section>
    );
};

export default CourseInfo;
