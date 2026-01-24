import Button from "../../common/Button/Button";

import { BUTTON_TEXT } from "../../constants";

import styles from "./EmptyCourseList.module.css";

const EmptyCourseList: React.FC = () => {
    return (
        <div className={styles["empty-courses"]}>
            <h2 className={styles["empty-courses__title"]}>
                Course List is Empty
            </h2>
            <p className={styles["empty-courses__subtitle"]}>
                Please use "Add New Course" button to add your first course
            </p>

            <Button buttonText={BUTTON_TEXT.ADD_NEW_COURSE} />
        </div>
    );
};

export default EmptyCourseList;
