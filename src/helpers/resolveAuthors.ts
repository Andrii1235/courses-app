import { Course, Author } from "../constants.types";

const resolveAuthors = (course?: Course, authors?: Author[]): string[] => {
    if (!course || !Array.isArray(course.authors) || !Array.isArray(authors)) {
        return [];
    }

    return course.authors
        .map((id) => authors.find((a) => a.id === id)?.name)
        .filter(Boolean) as string[];
};

export default resolveAuthors;
