import { Entity } from "./Interfaces";

export class Repository<T extends Entity> {
    private items: T[] = [];

    public add(item: T): void {
        const exists = this.items.some((existing) => existing.id === item.id);
        if (exists) {
            throw new Error(`Item with id ${item.id} already exists in repository.`);
        }
        this.items.push(item);
    }

    public remove(id: number): boolean {
        const initialLength = this.items.length;
        this.items = this.items.filter((item) => item.id !== id);
        return this.items.length < initialLength;
    }

    public getAll(): T[] {
        return [...this.items];
    }

    public filter(predicate: (item: T) => boolean): T[] {
        return this.items.filter(predicate);
    }

    public find(id: number): T | undefined;
    public find(predicate: (item: T) => boolean): T | undefined;
    public find(idOrPredicate: number | ((item: T) => boolean)): T | undefined {
        if (typeof idOrPredicate === "number") {
            return this.items.find((item) => item.id === idOrPredicate);
        }
        return this.items.find(idOrPredicate);
    }
}