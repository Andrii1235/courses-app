export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    buttonText?: string;
    children?: React.ReactNode;
}
