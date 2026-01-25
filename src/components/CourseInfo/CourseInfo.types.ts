import { Author, Course } from "../../constants.types";

export interface CourseInfoProps {
  courses: Course[];
  authors: Author[];
  showCourseId: string;
  onBack: () => void;
}
