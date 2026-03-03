import { useDispatch, useSelector } from "react-redux";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

import CourseInfo from "../components/CourseInfo/CourseInfo";
import Courses from "../components/Courses/Courses";
import CreateCourse from "../components/CreateCourse/CreateCourse";
import Login from "../components/Login/Login";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";
import Registration from "../components/Registration/Registration";
import type { AppDispatch } from "../store";
import { getAuthors } from "../store/authors/authors.selectors";
import { setAuthors as setAuthorsAction } from "../store/authors/authorsSlice";
import { getCourses } from "../store/courses/courses.selectors";
import { addCourse as addCourseAction } from "../store/courses/coursesSlice";

import type { AppRoutesProps } from "./AppRoutes.types";

const AppRoutes: React.FC<AppRoutesProps> = ({ hasToken, onLogin }) => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const courses = useSelector(getCourses);
    const authors = useSelector(getAuthors);

    return (
        <Routes>
            <Route
                path="/courses"
                element={
                    <Courses
                        isAuthorized={hasToken}
                        onAddCourse={() => navigate("/courses/add")}
                    />
                }
            />
            <Route
                path="/courses/add"
                element={
                    <ProtectedRoute isAllowed={hasToken}>
                        <CreateCourse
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
                    </ProtectedRoute>
                }
            />
            <Route
                path="/courses/:courseId"
                element={
                    <ProtectedRoute isAllowed={hasToken}>
                        <CourseInfo courses={courses} authors={authors} />
                    </ProtectedRoute>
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
