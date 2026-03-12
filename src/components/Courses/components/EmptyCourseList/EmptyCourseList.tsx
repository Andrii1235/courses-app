import Button from "../../../../common/Button/Button";
import { BUTTON_TEXT } from "../../../../constants";

import type { EmptyCourseListProps } from "./EmptyCourseList.types";

import styles from "./EmptyCourseList.module.css";

const EmptyCourseList: React.FC<EmptyCourseListProps> = ({
    canManageCourses,
    onAddCourse,
}) => {
    return (
        <section className={styles["empty-courses"]}>
            <h2 className={styles["empty-courses__title"]}>
                Your List Is Empty
            </h2>
            {canManageCourses ? (
                <>
                    <p className={styles["empty-courses__text"]}>
                        Please use "Add New Course" button to add your first
                        course
                    </p>
                    <Button
                        buttonText={BUTTON_TEXT.ADD_NEW_COURSE}
                        onClick={onAddCourse}
                    />
                </>
            ) : (
                <p className={styles["empty-courses__text"]}>
                    You don't have permissions to create a course. Please log in
                    as ADMIN
                </p>
            )}
        </section>
    );
};

export default EmptyCourseList;
