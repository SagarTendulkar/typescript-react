import "./App.css";
import Greeting from "./component/Greeting";

function App() {
    return (
        <>
            <h1>Welcome To TypeScript With React</h1>
            <Greeting name="Mr. Bean" />
            {/* <Greeting name={5} /> // Typescript compile time error because name is a string*/}
        </>
    );
}

export default App;
