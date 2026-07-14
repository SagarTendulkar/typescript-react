import { useRef } from "react";
import Button from "./Button";

const UseRef = () => {
    const inputRef = useRef<HTMLInputElement>(null);
    return (
        <div>
            <h2>UseRef</h2>
            <input type="text" ref={inputRef} />
            <Button
                title="Focus On Input"
                onClick={() => inputRef.current?.focus()}
            />
            <Button
                title="Select All Text"
                onClick={() => inputRef.current?.select()}
            />
        </div>
    );
};

export default UseRef;
