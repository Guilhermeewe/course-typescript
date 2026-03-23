import { Person } from './classes'

const person1 = new Person("1", "maicon", 1)

let welcomeMessage: any = "welcome"

welcomeMessage = 2

// Listas
const personAndAge: (number | string)[] = [1, 2, "luis"]

const testeArray: Array<number> = [1, 2, 3]

// Lista de Tuplas
let people: [number, string][] = [
    [1, "string"],
    [2, "string"]
]

// Intersection Types 
const productId: string | number = 2;

// Enums 

enum ProcutCategory {
    tshirts = 'Camiseta',
    shoes = 'Sapatos',
}

const shoeCategory = ProcutCategory.shoes;

console.log(person1.getName() + ", " + person1.getAge())