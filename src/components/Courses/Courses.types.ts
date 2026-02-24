import type { Dispatch, SetStateAction } from "react";
import { Author, Course } from "../../constants.types";

export interface CoursesProps {
    isAuthorized: boolean;
    setCourses: Dispatch<SetStateAction<Course[]>>;
    setAuthors: Dispatch<SetStateAction<Author[]>>;
    onAddCourse?: () => void;
}
