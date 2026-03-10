import { useDispatch, useSelector } from "react-redux";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

import CourseInfo from "../components/CourseInfo/CourseInfo";
import CourseForm from "../components/CourseForm/CourseForm";
import Courses from "../components/Courses/Courses";
import Login from "../components/Login/Login";
import PrivateRoute from "../components/PrivateRoute/PrivateRoute";
import Registration from "../components/Registration/Registration";
import type { AppDispatch } from "../store";
import { getAuthors } from "../store/authors/authors.selectors";
import { setAuthors as setAuthorsAction } from "../store/authors/authorsSlice";
import { getCourses } from "../store/courses/courses.selectors";
import { addCourse as addCourseAction } from "../store/courses/coursesSlice";
import { getUserRole } from "../store/user/user.selectors";

import type { AppRoutesProps } from "./AppRoutes.types";

const AppRoutes: React.FC<AppRoutesProps> = ({ hasToken, onLogin }) => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const courses = useSelector(getCourses);
    const authors = useSelector(getAuthors);
    const userRole = useSelector(getUserRole);
    const isAdmin = userRole.toUpperCase() === "ADMIN";

    return (
        <Routes>
            <Route
                path="/courses"
                element={
                    hasToken ? (
                        <Courses
                            canManageCourses={isAdmin}
                            onAddCourse={() => navigate("/courses/add")}
                        />
                    ) : (
                        <Navigate to="/login" replace />
                    )
                }
            />
            <Route
                path="/courses/add"
                element={
                    <PrivateRoute redirectPath="/courses">
                        <CourseForm
                            authors={authors}
                            setAuthors={(nextAuthors) => {
                                const resolvedAuthors =
                                    typeof nextAuthors === "function"
                                        ? nextAuthors(authors)
                                        : nextAuthors;
                                dispatch(setAuthorsAction(resolvedAuthors));
                            }}
                            onCreateCourse={(course) => {
                                dispatch(addCourseAction(course));
                                navigate("/courses");
                            }}
                            onCancel={() => navigate("/courses")}
                        />
                    </PrivateRoute>
                }
            />
            <Route
                path="/courses/:courseId"
                element={
                    hasToken ? (
                        <CourseInfo courses={courses} authors={authors} />
                    ) : (
                        <Navigate to="/login" replace />
                    )
                }
            />
            <Route
                path="/courses/update/:courseId"
                element={
                    <PrivateRoute redirectPath="/courses">
                        <CourseForm
                            authors={authors}
                            setAuthors={(nextAuthors) => {
                                const resolvedAuthors =
                                    typeof nextAuthors === "function"
                                        ? nextAuthors(authors)
                                        : nextAuthors;
                                dispatch(setAuthorsAction(resolvedAuthors));
                            }}
                            onCreateCourse={(course) => {
                                dispatch(addCourseAction(course));
                                navigate("/courses");
                            }}
                            onCancel={() => navigate("/courses")}
                        />
                    </PrivateRoute>
                }
            />
            <Route
                path="/login"
                element={
                    hasToken ? (
                        <Navigate to="/courses" replace />
                    ) : (
                        <Login onLogin={onLogin} />
                    )
                }
            />
            <Route
                path="/registration"
                element={
                    hasToken ? (
                        <Navigate to="/courses" replace />
                    ) : (
                        <Registration />
                    )
                }
            />
            <Route
                path="/"
                element={
                    <Navigate to={hasToken ? "/courses" : "/login"} replace />
                }
            />
            <Route
                path="*"
                element={
                    <Navigate to={hasToken ? "/courses" : "/login"} replace />
                }
            />
        </Routes>
    );
};

export default AppRoutes;
