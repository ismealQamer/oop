import { BankAccount } from "./BankAccount";

export class Bank {
    private accounts: Map<string, BankAccount> = new Map();

    public openAccount(account: BankAccount): void {
        this.accounts.set(account.accountNumber, account);
    }

    public getAccount(accountNumber: string): BankAccount {
        const account = this.accounts.get(accountNumber);
        if (!account) {
            throw new Error(`Account ${accountNumber} not found.`);
        }
        return account;
    }

    public transfer(fromNo: string, toNo: string, amount: number, pin: string): void {
        const sender = this.getAccount(fromNo);
        const receiver = this.getAccount(toNo);

        sender.withdraw(amount, pin);
        try {
            receiver.deposit(amount);
        } catch (error) {
            sender.deposit(amount);
            throw error;
        }
    }

    public getTotalDeposits(): number {
        let total = 0;
        for (const account of this.accounts.values()) {
            total += account.getBalance();
        }
        return total;
    }
}