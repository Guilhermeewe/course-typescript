"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const classes_1 = require("./classes");
const person1 = new classes_1.Person("1", "maicon", 1);
let welcomeMessage = "welcome";
welcomeMessage = 2;
// Listas
const personAndAge = [1, 2, "luis"];
const testeArray = [1, 2, 3];
// Lista de Tuplas
let people = [
    [1, "string"],
    [2, "string"]
];
// Intersection Types 
const productId = 2;
// Enums 
var ProcutCategory;
(function (ProcutCategory) {
    ProcutCategory["tshirts"] = "Camiseta";
    ProcutCategory["shoes"] = "Sapatos";
})(ProcutCategory || (ProcutCategory = {}));
const shoeCategory = ProcutCategory.shoes;
console.log(person1.getName() + ", " + person1.getAge());
