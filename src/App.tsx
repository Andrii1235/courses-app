import Header from "./components/Header/Header";
import styles from "./App.module.css";
import CreateCourse from "./components/CreateCourse/CreateCourse";

function App() {
    return (
        <div className={styles.app}>
            <Header />
            <main className={styles["app__content"]}>
                <CreateCourse />
            </main>
        </div>
    );
}

export default App;
