export interface AuthorItemProps {
    id?: string;
    authorName?: string;
    name?: string;
    author?: {
        id: string;
        name: string;
    };
    buttonText: string;
    onButtonClick?: (id: string) => void;
}
