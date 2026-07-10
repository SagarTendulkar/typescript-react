interface GreetingProps {
    name?: string;
}

const Greeting = ({ name = "Guest" }: GreetingProps) => {
    return <div>Greetings {name}</div>;
};

export default Greeting;
