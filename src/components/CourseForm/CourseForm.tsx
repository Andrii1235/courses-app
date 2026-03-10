import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import type { AppDispatch } from "../../store";

import Button from "../../common/Button/Button";
import Input from "../../common/Input/Input";
import AuthorItem from "./components/AuthorItem/AuthorItem";

import { BUTTON_TEXT } from "../../constants";
import getCourseDuration from "../../helpers/getCourseDuration";
import { createAuthorThunk } from "../../store/authors/thunk";
import { getCourses } from "../../store/courses/courses.selectors";
import {
    createCourseThunk,
    updateCourseThunk,
} from "../../store/courses/thunk";

import { CourseFormProps } from "./CourseForm.types";
import styles from "./CourseForm.module.css";

const CourseForm: React.FC<CourseFormProps> = ({ authors, onCancel }) => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const { courseId } = useParams();
    const courses = useSelector(getCourses);
    const currentCourse = courseId
        ? courses.find((course) => course.id === courseId)
        : undefined;
    const isEditMode = Boolean(courseId);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [duration, setDuration] = useState("");
    const [authorName, setAuthorName] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [selectedAuthorIds, setSelectedAuthorIds] = useState<string[]>([]);

    const [errors, setErrors] = useState({
        title: "",
        description: "",
        duration: "",
        courseAuthors: "",
        authorName: "",
    });

    useEffect(() => {
        if (!currentCourse) {
            return;
        }

        setTitle(currentCourse.title);
        setDescription(currentCourse.description);
        setDuration(String(currentCourse.duration));
        setSelectedAuthorIds(currentCourse.authors);
    }, [currentCourse]);

    if (isEditMode && !currentCourse) {
        return (
            <section
                className={`${styles["create-course"]} ${styles["create-course--empty"]}`}
            >
                <div className={styles["create-course__empty-state"]}>
                    <h2 className={styles["create-course__title"]}>
                        Course not found
                    </h2>
                    <Button
                        type="button"
                        buttonText={BUTTON_TEXT.BACK}
                        onClick={() => navigate("/courses")}
                    />
                </div>
            </section>
        );
    }

    const handleDurationChange = (event: ChangeEvent<HTMLInputElement>) => {
        const onlyDigits = event.target.value.replace(/\D/g, "");
        setDuration(onlyDigits);
        if (errors.duration) {
            setErrors((prev) => ({ ...prev, duration: "" }));
        }
    };

    const handleCreateAuthor = async () => {
        if (authorName.trim().length < 2) {
            setErrors((prev) => ({
                ...prev,
                authorName: "Author name should be at least 2 characters.",
            }));
            return;
        }

        try {
            setIsSubmitting(true);
            await dispatch(
                createAuthorThunk({
                    name: authorName.trim(),
                })
            ).unwrap();
            setAuthorName("");
            setErrors((prev) => ({ ...prev, authorName: "" }));
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleAddAuthor = (authorId: string) => {
        setSelectedAuthorIds((prev) =>
            prev.includes(authorId) ? prev : [...prev, authorId]
        );
        if (errors.courseAuthors) {
            setErrors((prev) => ({ ...prev, courseAuthors: "" }));
        }
    };

    const handleDeleteAuthor = (authorId: string) => {
        setSelectedAuthorIds((prev) => prev.filter((id) => id !== authorId));
    };

    const handleCreateCourse = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors = {
            title:
                title.trim().length >= 2
                    ? ""
                    : "Title is required and should be at least 2 characters.",
            description:
                description.trim().length >= 2
                    ? ""
                    : "Description is required and should be at least 2 characters.",
            duration:
                Number(duration) > 0
                    ? ""
                    : "Duration is required and should be greater than 0.",
            courseAuthors:
                selectedAuthorIds.length > 0 ? "" : "Authors are required.",
            authorName: errors.authorName,
        };

        setErrors(nextErrors);

        if (
            Object.entries(nextErrors).some(
                ([key, value]) => key !== "authorName" && Boolean(value)
            )
        ) {
            return;
        }

        try {
            setIsSubmitting(true);
            const payload = {
                title: title.trim(),
                description: description.trim(),
                duration: Number(duration),
                authors: selectedAuthorIds,
            };

            if (isEditMode && courseId) {
                await dispatch(
                    updateCourseThunk({
                        courseId,
                        payload,
                    })
                ).unwrap();
            } else {
                await dispatch(createCourseThunk(payload)).unwrap();
            }
            setTitle("");
            setDescription("");
            setDuration("");
            setSelectedAuthorIds([]);
            navigate("/courses");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCancel = () => {
        setTitle("");
        setDescription("");
        setDuration("");
        setAuthorName("");
        setErrors({
            title: "",
            description: "",
            duration: "",
            courseAuthors: "",
            authorName: "",
        });
        setSelectedAuthorIds([]);
        onCancel?.();
    };

    const durationText =
        Number(duration) > 0
            ? getCourseDuration(Number(duration))
            : "00:00 hours";
    const [durationTime = "00:00", durationUnit = "hours"] =
        durationText.split(" ");

    const availableAuthors = authors.filter(
        (author) => !selectedAuthorIds.includes(author.id)
    );
    const courseAuthors = authors.filter((author) =>
        selectedAuthorIds.includes(author.id)
    );

    return (
        <section className={styles["create-course"]}>
            <h2 className={styles["create-course__title"]}>
                {isEditMode ? "Course Edit Page" : "Course Create Page"}
            </h2>

            <form
                className={styles["create-course__form"]}
                onSubmit={handleCreateCourse}
            >
                <div className={styles["create-course__card"]}>
                    <h3 className={styles["create-course__section-title"]}>
                        Main Info
                    </h3>

                    <div className={styles["create-course__field"]}>
                        <Input
                            labelText="Title"
                            placeholderText="Input text"
                            value={title}
                            onChange={(event) => {
                                setTitle(event.target.value);
                                if (errors.title) {
                                    setErrors((prev) => ({
                                        ...prev,
                                        title: "",
                                    }));
                                }
                            }}
                            className={
                                errors.title
                                    ? styles["create-course__input--error"]
                                    : undefined
                            }
                        />
                        <span className={styles["create-course__error"]}>
                            {errors.title}
                        </span>
                    </div>

                    <div className={styles["create-course__field"]}>
                        <label
                            className={styles["create-course__label"]}
                            htmlFor="description"
                        >
                            Description
                        </label>
                        <textarea
                            id="description"
                            className={`${styles["create-course__textarea"]} ${
                                errors.description
                                    ? styles["create-course__textarea--error"]
                                    : ""
                            }`}
                            placeholder="Input text"
                            value={description}
                            onChange={(event) => {
                                setDescription(event.target.value);
                                if (errors.description) {
                                    setErrors((prev) => ({
                                        ...prev,
                                        description: "",
                                    }));
                                }
                            }}
                        />
                        <span className={styles["create-course__error"]}>
                            {errors.description}
                        </span>
                    </div>

                    <div className={styles["create-course__duration"]}>
                        <h3 className={styles["create-course__section-title"]}>
                            Duration
                        </h3>
                        <div
                            className={
                                styles["create-course__duration-field-wrapper"]
                            }
                        >
                            <div
                                className={
                                    styles["create-course__duration-field"]
                                }
                            >
                                <Input
                                    labelText="Duration"
                                    placeholderText="Input text"
                                    value={duration}
                                    inputMode="numeric"
                                    onChange={handleDurationChange}
                                    className={`${styles["create-course__duration-input"]} ${
                                        errors.duration
                                            ? styles[
                                                  "create-course__input--error"
                                              ]
                                            : ""
                                    }`}
                                />
                                <span
                                    className={styles["create-course__error"]}
                                >
                                    {errors.duration}
                                </span>
                            </div>
                            <div
                                className={
                                    styles["create-course__duration-preview"]
                                }
                            >
                                <span
                                    className={
                                        styles["create-course__duration-time"]
                                    }
                                >
                                    <span
                                        className={
                                            styles[
                                                "create-course__duration-time-value"
                                            ]
                                        }
                                    >
                                        {durationTime}
                                    </span>{" "}
                                    <span>{durationUnit}</span>
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className={styles["create-course__authors"]}>
                        <div
                            className={styles["create-course__authors-section"]}
                        >
                            <h3
                                className={
                                    styles["create-course__section-title"]
                                }
                            >
                                Authors
                            </h3>
                            <div
                                className={
                                    styles["create-course__author-create"]
                                }
                            >
                                <div
                                    className={
                                        styles["create-course__author-field"]
                                    }
                                >
                                    <Input
                                        labelText="Author Name"
                                        placeholderText="Input text"
                                        value={authorName}
                                        onChange={(event) => {
                                            setAuthorName(event.target.value);
                                            if (errors.authorName) {
                                                setErrors((prev) => ({
                                                    ...prev,
                                                    authorName: "",
                                                }));
                                            }
                                        }}
                                        className={`${
                                            styles[
                                                "create-course__author-input"
                                            ]
                                        } ${
                                            errors.authorName
                                                ? styles[
                                                      "create-course__input--error"
                                                  ]
                                                : ""
                                        }`}
                                    />
                                    <span
                                        className={
                                            styles["create-course__error"]
                                        }
                                    >
                                        {errors.authorName}
                                    </span>
                                </div>
                                <Button
                                    type="button"
                                    buttonText={BUTTON_TEXT.CREATE_AUTHOR}
                                    onClick={handleCreateAuthor}
                                    className={
                                        styles["create-course__author-button"]
                                    }
                                    disabled={isSubmitting}
                                />
                            </div>

                            <div
                                className={
                                    styles["create-course__authors-list"]
                                }
                            >
                                <h4
                                    className={
                                        styles[
                                            "create-course__subsection-title"
                                        ]
                                    }
                                >
                                    Authors List
                                </h4>
                                <div
                                    className={
                                        styles["create-course__authors-items"]
                                    }
                                >
                                    {availableAuthors.length === 0 ? (
                                        <span
                                            className={
                                                styles["create-course__empty"]
                                            }
                                        >
                                            Author list is empty
                                        </span>
                                    ) : (
                                        availableAuthors.map((author) => (
                                            <AuthorItem
                                                key={author.id}
                                                authorName={author.name}
                                                actionType="add"
                                                onClick={() =>
                                                    handleAddAuthor(author.id)
                                                }
                                            />
                                        ))
                                    )}
                                </div>
                                {availableAuthors.length > 3 ? (
                                    <p
                                        className={
                                            styles["create-course__scroll-hint"]
                                        }
                                    >
                                        Scroll to see more
                                    </p>
                                ) : null}
                            </div>
                        </div>

                        <div
                            className={
                                styles["create-course__course-authors-section"]
                            }
                        >
                            <h3
                                className={
                                    styles["create-course__section-title"]
                                }
                            >
                                Course Authors
                            </h3>
                            {courseAuthors.length === 0 ? (
                                <span
                                    className={styles["create-course__empty"]}
                                >
                                    Author list is empty
                                </span>
                            ) : (
                                <div
                                    className={
                                        styles[
                                            "create-course__course-authors-list"
                                        ]
                                    }
                                >
                                    <div
                                        className={
                                            styles[
                                                "create-course__course-authors-items"
                                            ]
                                        }
                                    >
                                        {courseAuthors.map((author) => (
                                            <AuthorItem
                                                key={author.id}
                                                authorName={author.name}
                                                actionType="delete"
                                                onClick={() =>
                                                    handleDeleteAuthor(
                                                        author.id
                                                    )
                                                }
                                            />
                                        ))}
                                    </div>
                                    {courseAuthors.length > 3 ? (
                                        <p
                                            className={
                                                styles[
                                                    "create-course__scroll-hint"
                                                ]
                                            }
                                        >
                                            Scroll to see more
                                        </p>
                                    ) : null}
                                </div>
                            )}
                            <span className={styles["create-course__error"]}>
                                {errors.courseAuthors}
                            </span>
                        </div>
                    </div>
                </div>

                <div className={styles["create-course__actions"]}>
                    <Button
                        type="button"
                        buttonText={BUTTON_TEXT.CANCEL}
                        onClick={handleCancel}
                        disabled={isSubmitting}
                    />
                    <Button
                        type="submit"
                        buttonText={
                            isEditMode
                                ? BUTTON_TEXT.UPDATE_COURSE
                                : BUTTON_TEXT.CREATE_COURSE
                        }
                        disabled={isSubmitting}
                    />
                </div>
            </form>
        </section>
    );
};

export default CourseForm;
