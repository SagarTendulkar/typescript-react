// interface ButtonProps {
//     title: string;
//     onClick: () => void;
// }
// const Button = ({ title, onClick }: ButtonProps) => {
//     return <button onClick={onClick}>{title}</button>;
// };
interface ButtonProps {
    title: string;
    onClick: (id: number) => void;
}

const Button = ({ title, onClick }: ButtonProps) => {
    return <button onClick={() => onClick(5)}>{title}</button>;
};

export default Button;
