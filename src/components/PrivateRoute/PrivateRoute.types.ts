import type { ReactNode } from "react";

export interface PrivateRouteProps {
    isAllowed: boolean;
    redirectPath?: string;
    children: ReactNode;
}
