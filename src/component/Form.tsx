import { useState } from "react";

function Form() {
    const [name, setName] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    };
    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Form Submitted", name);
    };
    return (
        <div>
            <h1>Hello {name}</h1>
            <br />

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    onChange={handleChange}
                    placeholder="Enter Your Name"
                />
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default Form;
