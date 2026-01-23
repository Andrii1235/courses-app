import Header from "./components/Header/Header";
import "./App.css";
import { Courses } from "./components/Courses/Courses";

function App() {
    return (
        <div className="app">
            <Header></Header>
            <main className="app__content">
                <Courses />
            </main>
        </div>
    );
}

export default App;
