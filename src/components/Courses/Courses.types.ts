import { Author, Course } from "../../constants.types";

export interface CoursesProps {
    courses: Course[];
    authors: Author[];
    onAddCourse?: () => void;
}
