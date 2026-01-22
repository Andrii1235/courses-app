import Header from "./components/Header/Header";
import "./App.css";

function App() {
    return (
        <div className="app">
            <Header></Header>
            <main className="app__content">
                <p>Some text</p>
            </main>
        </div>
    );
}

export default App;
