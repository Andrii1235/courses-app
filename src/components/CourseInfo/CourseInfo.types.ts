import { Author, Course } from "../../constants.types";

export interface CourseInfoProps {
    course: Course | undefined;
    authors: Author[];
    onBack?: () => void;
}
