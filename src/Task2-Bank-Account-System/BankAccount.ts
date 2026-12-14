import { InsufficientFundsError, InvalidAmountError } from "./BankErrors";

export class BankAccount {
    private static nextAccountNumber = 1001;

    public readonly accountNumber: string;
    protected balance: number;
    public owner: string;

    #pin: string;
    private transactions: string[] = [];

    constructor(owner: string, initialBalance: number, pin: string) {
        if (initialBalance < 0 || Number.isNaN(initialBalance)) {
            throw new InvalidAmountError("Initial balance cannot be negative.");
        }
        this.accountNumber = `EG-${BankAccount.nextAccountNumber++}`;
        this.owner = owner;
        this.balance = initialBalance;
        this.#pin = pin;
        this.log(`Opened account with balance ${initialBalance.toLocaleString()} EGP`);
    }

    public get history(): readonly string[] {
        return [...this.transactions];
    }

    public getBalance(): number {
        return this.balance;
    }

    public verifyPin(pin: string): boolean {
        return this.#pin === pin;
    }

    protected ensureValidPin(pin: string): void {
        if (!this.verifyPin(pin)) {
            throw new Error(`Invalid PIN for account ${this.accountNumber}.`);
        }
    }

    protected validatePositiveAmount(amount: number): void {
        if (amount <= 0 || Number.isNaN(amount)) {
            throw new InvalidAmountError(`Amount must be greater than 0. Received: ${amount}`);
        }
    }

    protected log(message: string): void {
        this.transactions.push(message);
    }

    public deposit(amount: number): void {
        this.validatePositiveAmount(amount);
        this.balance += amount;
        this.log(`Deposited ${amount.toLocaleString()} EGP | Balance: ${this.balance.toLocaleString()} EGP`);
    }

    public withdraw(amount: number, pin: string): void {
        this.ensureValidPin(pin);
        this.validatePositiveAmount(amount);

        if (amount > this.balance) {
            throw new InsufficientFundsError(amount, this.balance);
        }

        this.balance -= amount;
        this.log(`Withdrew ${amount.toLocaleString()} EGP | Balance: ${this.balance.toLocaleString()} EGP`);
    }
}