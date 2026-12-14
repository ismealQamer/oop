export interface Entity {
    readonly id: number;
}

export interface Payable {
    calculatePay(): number;
}

export interface Printable {
    toReport(): string;
}