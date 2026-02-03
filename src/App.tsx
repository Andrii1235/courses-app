import Header from "./components/Header/Header";
import styles from "./App.module.css";

function App() {
    return (
        <div className={styles.app}>
            <Header />
            <main className={styles["app__content"]}>
            </main>
        </div>
    );
}

export default App;
