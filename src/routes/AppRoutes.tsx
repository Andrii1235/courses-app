import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

import CourseInfo from "../components/CourseInfo/CourseInfo";
import Courses from "../components/Courses/Courses";
import CreateCourse from "../components/CreateCourse/CreateCourse";
import Login from "../components/Login/Login";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";
import Registration from "../components/Registration/Registration";

import type { AppRoutesProps } from "./AppRoutes.types";

const AppRoutes: React.FC<AppRoutesProps> = ({
    hasToken,
    courses,
    authors,
    setAuthors,
    setCourses,
    onLogin,
}) => {
    const navigate = useNavigate();

    return (
        <Routes>
            <Route
                path="/courses"
                element={
                    <ProtectedRoute isAllowed={hasToken}>
                        <Courses
                            courses={courses}
                            authors={authors}
                            onAddCourse={() => navigate("/courses/add")}
                        />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/courses/add"
                element={
                    <ProtectedRoute isAllowed={hasToken}>
                        <CreateCourse
                            authors={authors}
                            setAuthors={setAuthors}
                            onCreateCourse={(course) => {
                                setCourses((prev) => [...prev, course]);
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
