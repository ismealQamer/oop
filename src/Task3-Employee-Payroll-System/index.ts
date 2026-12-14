import "./EmployeeSubclasses";
import { Employee, EmployeeData } from "./Employee";
import { Department, EmployeeType } from "./Enums";
import { Payroll } from "./Payroll";
import { Repository } from "./Repository";
const employeeSeedData: EmployeeData[] = [
    {
        id: 1,
        name: "Mona",
        department: Department.Engineering,
        type: EmployeeType.FullTime,
        monthlySalary: 28000,
        bonus: 2000,
    },
    {
        id: 2,
        name: "Karim",
        department: Department.Sales,
        type: EmployeeType.PartTime,
        hoursWorked: 130,
        hourlyRate: 70,
    },
    {
        id: 3,
        name: "Youssef",
        department: Department.Engineering,
        type: EmployeeType.Contractor,
        projectFee: 40000,
    },
    {
        id: 4,
        name: "Nadia",
        department: Department.HR,
        type: EmployeeType.FullTime,
        monthlySalary: 18000,
        bonus: 2000,
    },
    {
        id: 5,
        name: "Tarek",
        department: Department.Sales,
        type: EmployeeType.FullTime,
        monthlySalary: 12000,
        bonus: 1000,
    },
    {
        id: 6,
        name: "Salma",
        department: Department.Operations,
        type: EmployeeType.PartTime,
        hoursWorked: 100,
        hourlyRate: 120,
    },
];

const repo = new Repository<Employee>();
for (const data of employeeSeedData) {
    repo.add(Employee.create(data));
}

// Polymorphic loop: استدعاء toReport / calculatePay مباشرة دون أي فحص للنوع
for (const employee of repo.getAll()) {
    console.log(employee.toReport());
}

const payroll = new Payroll(repo);

console.log(
    `Total payroll: ${payroll.totalPayroll().toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })} EGP`
);

const byDept = payroll.payrollByDepartment();
const deptSummary = Array.from(byDept.entries())
    .map(([dept, total]) => `${dept}: ${total.toLocaleString("en-US")}`)
    .join(" ");
console.log(deptSummary);

const topEmployee = payroll.highestPaid();
console.log(
    `Highest paid: ${topEmployee.name} (${topEmployee.calculatePay().toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })} EGP)`
);

console.log("Find by id 3:", repo.find(3)?.name);
console.log("Find Mona by predicate:", repo.find((e) => e.name === "Mona")?.id);