import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { v4 as uuidv4 } from "uuid";

import type { Author, Course } from "../../constants.types";

import Input from "../../common/Input/Input";
import Button from "../../common/Button/Button";
import AuthorItem from "../AuthorItem/AuthorItem";

import { CreateCourseProps } from "./CreateCourse.types";

import {
    BUTTON_TEXT,
    mockedAuthorsList,
    mockedCoursesList,
} from "../../constants";
import getCourseDuration from "../../helpers/getCourseDuration";

import styles from "./CreateCourse.module.css";


const generateId = () => uuidv4();

const formatDate = (date: Date) => {
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear().toString();

    return `${day}/${month}/${year}`;
};

const AUTHORS_STORAGE_KEY = "coursesApp.authors";
const COURSES_STORAGE_KEY = "coursesApp.courses";

const loadFromStorage = <T,>(key: string, fallback: T): T => {
    try {
        const item = localStorage.getItem(key);
        if (!item) return fallback;
        return JSON.parse(item) as T;
    } catch {
        return fallback;
    }
};

const saveToStorage = (key: string, value: unknown) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error(e);
    }
};

const CreateCourse: React.FC<CreateCourseProps> = ({ onCancel }) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [duration, setDuration] = useState("");
    const [authorName, setAuthorName] = useState("");

    const [authors, setAuthors] = useState<Author[]>(() =>
        loadFromStorage(AUTHORS_STORAGE_KEY, mockedAuthorsList)
    );
    const [selectedAuthorIds, setSelectedAuthorIds] = useState<string[]>([]);
    const [courses, setCourses] = useState<Course[]>(() =>
        loadFromStorage(COURSES_STORAGE_KEY, mockedCoursesList)
    );

    const [errors, setErrors] = useState({
        title: "",
        description: "",
        duration: "",
        courseAuthors: "",
        authorName: "",
    });

    useEffect(() => {
        saveToStorage(AUTHORS_STORAGE_KEY, authors);
    }, [authors]);

    useEffect(() => {
        saveToStorage(COURSES_STORAGE_KEY, courses);
    }, [courses]);

    const handleDurationChange = (event: ChangeEvent<HTMLInputElement>) => {
        const onlyDigits = event.target.value.replace(/\D/g, "");
        setDuration(onlyDigits);
        if (errors.duration) {
            setErrors((prev) => ({ ...prev, duration: "" }));
        }
    };

    const handleCreateAuthor = () => {
        if (authorName.trim().length < 2) {
            setErrors((prev) => ({
                ...prev,
                authorName: "Author name should be at least 2 characters.",
            }));
            return;
        }

        const newAuthor: Author = {
            id: generateId(),
            name: authorName.trim(),
        };

        setAuthors((prev) => [...prev, newAuthor]);
        setAuthorName("");
        setErrors((prev) => ({ ...prev, authorName: "" }));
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

    const handleCreateCourse = (event: FormEvent<HTMLFormElement>) => {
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

        if (Object.values(nextErrors).some(Boolean)) {
            return;
        }

        const newCourse: Course = {
            id: generateId(),
            title: title.trim(),
            description: description.trim(),
            duration: Number(duration),
            creationDate: formatDate(new Date()),
            authors: selectedAuthorIds,
        };

        setCourses((prev) => [...prev, newCourse]);
        setTitle("");
        setDescription("");
        setDuration("");
        setSelectedAuthorIds([]);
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
                Course Edit/Create Page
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
                    />
                    <Button
                        type="submit"
                        buttonText={BUTTON_TEXT.CREATE_COURSE}
                    />
                </div>
            </form>
        </section>
    );
};

export default CreateCourse;
