import { Course, Author } from "../../../../constants.types";

export interface CourseCardProps {
    course: Course;
    authors: Author[];
    isAuthorized: boolean;
    onShowCourse?: (courseId: string) => void;
    onDeleteCourse?: (courseId: string) => void;
}
