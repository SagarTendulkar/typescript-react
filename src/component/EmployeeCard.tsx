import type Employee from "./Employee";

interface EmployeeCardProps {
    employee: Employee;
}
const EmployeeCard = ({ employee }: EmployeeCardProps) => {
    // console.log("first", employee);
    return (
        <div>
            {employee.name} - {employee.department}
        </div>
    );
};

export default EmployeeCard;
