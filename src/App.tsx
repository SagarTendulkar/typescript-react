import "./App.css";
import Button from "./component/Button";
import Employee from "./component/Employee";
import Form from "./component/Form";
import Greeting from "./component/Greeting";
import Products from "./component/Products";
import UseRef from "./component/UseRef";

function App() {
    const handleClick = (id: number) => {
        console.log("Button Clicked", id);
    };
    return (
        <>
            <h1>Welcome To TypeScript With React</h1>
            <Greeting name="Mr. Bean" />
            <Button title="Delete" onClick={handleClick} />
            <Products />
            <Form />
            <Employee />
            <UseRef />
            {/* <Button title="Click Me" onClick={() => console.log("Deleted")} /> */}
            {/* <Greeting name={5} /> // Typescript compile time error because name is a string*/}
        </>
    );
}

export default App;
