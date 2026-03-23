"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Person = void 0;
class Animal {
    move() {
        console.log("Moving....");
    }
}
class Dog extends Animal {
    makeSound() {
        console.log("Woof");
    }
}
class Person {
    id;
    name;
    age;
    constructor(id, name, age) {
        this.id = id;
        this.name = name;
        this.age = age;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    getAge() {
        return this.age;
    }
    setName(name) {
        this.name = name;
    }
    setId(id) {
        this.id = id;
    }
    setAge(age) {
        this.age = age;
    }
}
exports.Person = Person;
