import { Department, EmployeeType } from "./Enums";
import { Entity, Payable, Printable } from "./Interfaces";

export type EmployeeData =
    | {
    id: number;
    name: string;
    department: Department;
    type: EmployeeType.FullTime;
    monthlySalary: number;
    bonus: number;
}
    | {
    id: number;
    name: string;
    department: Department;
    type: EmployeeType.PartTime;
    hoursWorked: number;
    hourlyRate: number;
}
    | {
    id: number;
    name: string;
    department: Department;
    type: EmployeeType.Contractor;
    projectFee: number;
};

export type EmployeeCreator = (data: EmployeeData) => Employee;

export abstract class Employee implements Entity, Payable, Printable {
    public abstract readonly type: EmployeeType;
    private static creatorFn: EmployeeCreator | null = null;

    constructor(
        public readonly id: number,
        public name: string,
        public department: Department
    ) {}

    public static registerCreator(fn: EmployeeCreator): void {
        Employee.creatorFn = fn;
    }

    public static create(data: EmployeeData): Employee {
        if (!Employee.creatorFn) {
            throw new Error("Employee creator is not registered.");
        }
        return Employee.creatorFn(data);
    }

    public abstract calculatePay(): number;

    public toReport(): string {
        const pay = this.calculatePay().toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
        return `${this.id} ${this.name} | ${this.department} | ${pay} EGP`;
    }
}