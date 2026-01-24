import { Author, Course } from "../../constants.types";

export interface CourseInfoProps {
    course: Course;
    authors: Author[];
    onBack?: () => void;
}
