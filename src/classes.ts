abstract class Animal {
    abstract makeSound(): void


    move(): void {
        console.log("Moving....")

    }
}

class Dog extends Animal {
    makeSound(): void {
        console.log("Woof")
    }
}

export class Person {
    private id: string
    private name: string
    private age: number

    constructor(id: string, name: string, age: number) {
        this.id = id
        this.name = name
        this.age = age
    }

    public getId(): string {
        return this.id
    }


    public getName(): string {
        return this.name
    }


    public getAge(): number {
        return this.age
    }

    public setName(name: string): void {
        this.name = name
    }

    public setId(id: string): void {
        this.id = id
    }

    public setAge(age: number): void {
        this.age = age
    }
}