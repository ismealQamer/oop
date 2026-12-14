export class InvalidAmountError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "InvalidAmountError";
        Object.setPrototypeOf(this, InvalidAmountError.prototype);
    }
}

export class InsufficientFundsError extends Error {
    public readonly needed: number;
    public readonly available: number;

    constructor(needed: number, available: number, message?: string) {
        super(
            message ??
            `Insufficient Funds: needed ${needed.toLocaleString()} EGP, available ${available.toLocaleString()} EGP`
        );
        this.name = "InsufficientFundsError";
        this.needed = needed;
        this.available = available;
        Object.setPrototypeOf(this, InsufficientFundsError.prototype);
    }
}