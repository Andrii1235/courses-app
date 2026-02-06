import type { Dispatch, SetStateAction } from "react";

import type { Author, Course } from "../../constants.types";

export interface CreateCourseProps {
    authors: Author[];
    setAuthors: Dispatch<SetStateAction<Author[]>>;
    onCreateCourse: (course: Course) => void;
    onCancel?: () => void;
}
