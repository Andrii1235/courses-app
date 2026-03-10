import type { Author } from "../../constants.types";

export interface CourseFormProps {
    authors: Author[];
    onCancel?: () => void;
}
