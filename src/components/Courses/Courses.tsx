import { mockedCoursesList, mockedAuthorsList } from "../../constants";
import CourseCard from "./components/CourseCard/CourseCard";
import "./Courses.css";

export const Courses: React.FC = () => (
    <section className="courses">
        {mockedCoursesList.map((course) => (
            <CourseCard
                key={course.id}
                course={course}
                authors={mockedAuthorsList}
            />
        ))}
    </section>
);
