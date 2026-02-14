import type { Dispatch, SetStateAction } from "react";

import type { Author, Course } from "../constants.types";

export interface AppRoutesProps {
    hasToken: boolean;
    courses: Course[];
    authors: Author[];
    setAuthors: Dispatch<SetStateAction<Author[]>>;
    setCourses: Dispatch<SetStateAction<Course[]>>;
    onLogin: (token: string, userName: string) => void;
}
