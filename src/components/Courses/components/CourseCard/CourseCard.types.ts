import { Course, Author } from "../../../../constants.types";

export interface CourseCardProps {
    course: Course;
    authors: Author[];
    onShowCourse?: (courseId: string) => void;
}
