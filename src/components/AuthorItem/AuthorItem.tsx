import Button from "../../common/Button/Button";

import { AuthorItemProps } from "./AuthorItem.types";

import styles from "./AuthorItem.module.css";

const AuthorItem: React.FC<AuthorItemProps> = ({
    id,
    authorName,
    name,
    author,
    buttonText,
    onButtonClick,
}) => {
    const resolvedId = id ?? author?.id;
    const displayName = authorName ?? name ?? author?.name ?? "";
    return (
        <div className={styles["author-item"]}>
            <span className={styles["author-item__name"]}>{displayName}</span>
            <Button
                onClick={() => {
                    if (resolvedId) {
                        onButtonClick?.(resolvedId);
                    }
                }}
                className={styles["author-item__button"]}
            >
                {buttonText}
            </Button>
        </div>
    );
};

export default AuthorItem;
