import { Employee, EmployeeData } from "./Employee";
import { Department, EmployeeType } from "./Enums";

export class FullTimeEmployee extends Employee {
    public readonly type = EmployeeType.FullTime;

    constructor(
        id: number,
        name: string,
        department: Department,
        public monthlySalary: number,
        public bonus: number
    ) {
        super(id, name, department);
    }

    public calculatePay(): number {
        const grossPay = this.monthlySalary + this.bonus;
        return grossPay * 0.9;
    }
}

export class PartTimeEmployee extends Employee {
    public readonly type = EmployeeType.PartTime;
    private static readonly REGULAR_HOURS_LIMIT = 120;
    private static readonly OVERTIME_MULTIPLIER = 1.5;

    constructor(
        id: number,
        name: string,
        department: Department,
        public hoursWorked: number,
        public hourlyRate: number
    ) {
        super(id, name, department);
    }

    public calculatePay(): number {
        if (this.hoursWorked <= PartTimeEmployee.REGULAR_HOURS_LIMIT) {
            return this.hoursWorked * this.hourlyRate;
        }

        const regularPay = PartTimeEmployee.REGULAR_HOURS_LIMIT * this.hourlyRate;
        const overtimeHours = this.hoursWorked - PartTimeEmployee.REGULAR_HOURS_LIMIT;
        const overtimePay =
            overtimeHours * this.hourlyRate * PartTimeEmployee.OVERTIME_MULTIPLIER;

        return regularPay + overtimePay;
    }
}

export class Contractor extends Employee {
    public readonly type = EmployeeType.Contractor;

    constructor(
        id: number,
        name: string,
        department: Department,
        public projectFee: number
    ) {
        super(id, name, department);
    }

    public calculatePay(): number {
        return this.projectFee;
    }

    public override toReport(): string {
        return `${super.toReport()} (external)`;
    }
}

Employee.registerCreator((data: EmployeeData): Employee => {
    switch (data.type) {
        case EmployeeType.FullTime:
            return new FullTimeEmployee(
                data.id,
                data.name,
                data.department,
                data.monthlySalary,
                data.bonus
            );
        case EmployeeType.PartTime:
            return new PartTimeEmployee(
                data.id,
                data.name,
                data.department,
                data.hoursWorked,
                data.hourlyRate
            );
        case EmployeeType.Contractor:
            return new Contractor(
                data.id,
                data.name,
                data.department,
                data.projectFee
            );
    }
});