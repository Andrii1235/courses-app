import Button from "../../../../common/Button/Button";

import { BUTTON_TEXT } from "../../../../constants";

import styles from "./SearchBar.module.css";

const SearchBar = () => {
    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
    };

    return (
        <form className={styles["search-bar"]} onSubmit={handleSubmit}>
            <input
                className={styles["search-bar__input"]}
                type="text"
                placeholder="Input text"
                aria-label="Search"
            />
            <Button type="submit" buttonText={BUTTON_TEXT.SEARCH} />
        </form>
    );
};

export default SearchBar;
