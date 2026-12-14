import { InsufficientFundsError, InvalidAmountError } from "./BankErrors";
import { Bank } from "./Bank";
import { CurrentAccount } from "./CurrentAccount";
import { SavingsAccount } from "./SavingsAccount";

function handleError(error: unknown): void {
    if (error instanceof InsufficientFundsError) {
        console.log(`[InsufficientFundsError] ${error.message}`);
    } else if (error instanceof InvalidAmountError) {
        console.log(`[InvalidAmountError] ${error.message}`);
    } else if (error instanceof Error) {
        console.log(`[Error] ${error.message}`);
    } else {
        console.log("[Unknown Error]");
    }
}

const bank = new Bank();

const saraSavings = new SavingsAccount("Sara", 10000, "1234", 0.102);
const omarCurrent = new CurrentAccount("Omar", 2000, "5678", 5000);

bank.openAccount(saraSavings);
bank.openAccount(omarCurrent);

console.log(
    `Opened ${saraSavings.accountNumber} for ${saraSavings.owner} (Savings, ${saraSavings.getBalance().toLocaleString()} EGP)`
);
console.log(
    `Opened ${omarCurrent.accountNumber} for ${omarCurrent.owner} (Current, ${omarCurrent.getBalance().toLocaleString()} EGP, overdraft ${omarCurrent.overdraftLimit.toLocaleString()})`
);

try {
    bank.transfer(saraSavings.accountNumber, omarCurrent.accountNumber, 1500, "1234");
    console.log(`Transfer 1,500 EGP ${saraSavings.accountNumber} -> ${omarCurrent.accountNumber}: done`);
} catch (err) {
    handleError(err);
}

try {
    omarCurrent.withdraw(6000, "5678");
    console.log(
        `${omarCurrent.owner} withdrew 6,000 EGP | balance ${omarCurrent.getBalance().toLocaleString()} EGP`
    );
} catch (err) {
    handleError(err);
}

try {
    omarCurrent.withdraw(4000, "5678");
} catch (err) {
    handleError(err);
}

try {
    saraSavings.deposit(-100);
} catch (err) {
    handleError(err);
}

const interestAdded = saraSavings.addMonthlyInterest();
console.log(`${saraSavings.owner} monthly interest added: ${interestAdded} EGP`);
console.log(`Total bank deposits: ${bank.getTotalDeposits().toLocaleString()} EGP`);