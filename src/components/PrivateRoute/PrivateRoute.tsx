import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

import { getUserRole } from "../../store/user/user.selectors";
import type { PrivateRouteProps } from "./PrivateRoute.types";

const PrivateRoute: React.FC<PrivateRouteProps> = ({
    redirectPath = "/courses",
    children,
}) => {
    const userRole = useSelector(getUserRole);
    const isAdmin = userRole.toUpperCase() === "ADMIN";

    if (!isAdmin) {
        return <Navigate to={redirectPath} replace />;
    }

    return <>{children}</>;
};

export default PrivateRoute;
