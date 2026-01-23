import Button from "../../../../common/Button/Button";
import { formatCreationDate } from "../../../../helpers/formatCreationDate";
import { getCourseDuration } from "../../../../helpers/getCourseDuration";
import { CourseCardProps } from "./CourseCard.types";
import "./CourseCard.css";

const CourseCard: React.FC<CourseCardProps> = ({ course, authors }) => {
    const courseAuthorsNames = course.authors
        .map(
            (authorId) => authors.find((author) => author.id === authorId)?.name
        )
        .filter(Boolean) as string[];

    const authorsString = courseAuthorsNames.join(", ");

    return (
        <article className="course-card">
            <h2 className="course-card__title">{course.title}</h2>

            <div className="course-card__main">
                <p className="course-card__description">{course.description}</p>
                
                <div className="course-card__sidebar">
                    <div className="course-card__info">
                        <div className="course-card__info-row">
                            <span className="course-card__label">Authors:</span>
                            <span className="course-card__value course-card__authors">
                                {authorsString}
                            </span>
                        </div>

                        <div className="course-card__info-row">
                            <span className="course-card__label">
                                Duration:
                            </span>
                            <span className="course-card__value">
                                {getCourseDuration(course.duration)}
                            </span>
                        </div>

                        <div className="course-card__info-row">
                            <span className="course-card__label">Created:</span>
                            <span className="course-card__value">
                                {formatCreationDate(course.creationDate)}
                            </span>
                        </div>
                    </div>

                    <div className="course-card__button-wrapper">
                        <Button buttonText="Show course" />
                    </div>
                </div>
            </div>
        </article>
    );
};

export default CourseCard;
