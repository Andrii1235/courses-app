export interface CoursesProps {
    isAuthorized: boolean;
    canManageCourses: boolean;
    onAddCourse?: () => void;
}
