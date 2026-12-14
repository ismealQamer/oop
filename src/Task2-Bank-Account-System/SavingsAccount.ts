import { BankAccount } from "./BankAccount";

export class SavingsAccount extends BankAccount {
    public readonly interestRate: number;
    private monthlyWithdrawals = 0;
    private static readonly MAX_MONTHLY_WITHDRAWALS = 3;

    constructor(owner: string, initialBalance: number, pin: string, interestRate: number) {
        super(owner, initialBalance, pin);
        this.interestRate = interestRate;
    }

    public addMonthlyInterest(): number {
        const interest = Number((this.balance * (this.interestRate / 12)).toFixed(2));
        this.balance += interest;
        this.log(
            `Monthly interest added: ${interest.toLocaleString()} EGP | Balance: ${this.balance.toLocaleString()} EGP`
        );
        return interest;
    }

    public override withdraw(amount: number, pin: string): void {
        if (this.monthlyWithdrawals >= SavingsAccount.MAX_MONTHLY_WITHDRAWALS) {
            throw new Error(
                `Monthly withdrawal limit (${SavingsAccount.MAX_MONTHLY_WITHDRAWALS}) reached for ${this.accountNumber}.`
            );
        }
        super.withdraw(amount, pin);
        this.monthlyWithdrawals += 1;
    }
}