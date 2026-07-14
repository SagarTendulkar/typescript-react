import { useState } from "react";
import EmployeeCard from "./EmployeeCard";

interface Employee {
    id: number;
    name: string;
    department: string;
}

const Employee = () => {
    const [employees] = useState<Employee[]>([
        {
            id: 1,
            name: "John",
            department: "HR",
        },
        {
            id: 2,
            name: "Alice",
            department: "IT",
        },
    ]);
    return (
        <div>
            {employees.map((employee) => (
                <EmployeeCard key={employee.id} employee={employee} />
            ))}
        </div>
    );
};

export default Employee;
