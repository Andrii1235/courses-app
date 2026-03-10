import { Course, Author } from "../../../../constants.types";

export interface CourseCardProps {
    course: Course;
    authors: Author[];
    canManageCourses: boolean;
    onShowCourse?: (courseId: string) => void;
    onDeleteCourse?: (courseId: string) => void;
    onUpdateCourse?: (courseId: string) => void;
}
