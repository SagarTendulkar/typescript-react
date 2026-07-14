import { useState } from "react";
import Button from "./Button";

interface GreetingProps {
    name?: string;
}
interface User {
    id: number;
    name: string;
}

const Greeting = ({ name = "Guest" }: GreetingProps) => {
    const [count, setCount] = useState(0);
    const [user, setUser] = useState<User | null>(null);

    return (
        <div>
            <h1>Greetings {name}</h1>
            {/* create a button to fetch user */}
            <Button
                title="User"
                onClick={() => setUser({ id: 1, name: "Sagar" })}
            />
            <br />
            <span>{user ? `Hello ${user.name}` : "No User"}</span>
            <br />
            <Button title="Add + 1" onClick={() => setCount((p) => p + 1)} />
            <br />
            <span>{count}</span>
        </div>
    );
};

export default Greeting;
