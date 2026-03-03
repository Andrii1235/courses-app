export interface AppRoutesProps {
    hasToken: boolean;
    onLogin: (token: string, userName: string) => void;
}
