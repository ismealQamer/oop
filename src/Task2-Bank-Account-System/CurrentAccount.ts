import { InsufficientFundsError } from "./BankErrors";
import { BankAccount } from "./BankAccount";

export class CurrentAccount extends BankAccount {
    public readonly overdraftLimit: number;

    constructor(
        owner: string,
        initialBalance: number,
        pin: string,
        overdraftLimit = 5000
    ) {
        super(owner, initialBalance, pin);
        this.overdraftLimit = overdraftLimit;
    }

    public override withdraw(amount: number, pin: string): void {
        this.ensureValidPin(pin);
        this.validatePositiveAmount(amount);

        const maxAllowedWithdrawal = this.balance + this.overdraftLimit;
        if (amount > maxAllowedWithdrawal) {
            throw new InsufficientFundsError(
                amount,
                maxAllowedWithdrawal,
                `Insufficient Funds: needed ${amount.toLocaleString()}, available ${maxAllowedWithdrawal.toLocaleString()}`
            );
        }

        this.balance -= amount;
        this.log(`Withdrew ${amount.toLocaleString()} EGP | Balance: ${this.balance.toLocaleString()} EGP`);
    }
}