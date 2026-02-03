import Input from "../../../../common/Input/Input";
import Button from "../../../../common/Button/Button";

import { BUTTON_TEXT } from "../../../../constants";

import styles from "./SearchBar.module.css";

interface SearchBarProps {
    value: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onSearch: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, onSearch }) => {
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSearch();
    };

    return (
        <form className={styles["search-bar"]} onSubmit={handleSubmit}>
            <div className={styles["search-bar__field"]}>
                <Input
                    labelText=""
                    placeholderText="Input text"
                    value={value}
                    onChange={onChange}
                    className={styles["search-bar__input"]}
                />
            </div>
            <Button type="submit" buttonText={BUTTON_TEXT.SEARCH} />
        </form>
    );
};

export default SearchBar;
