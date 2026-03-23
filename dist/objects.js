"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user = {
    id: "1",
    name: "Jhon Doe",
    email: "jhondoe@gmail.com",
    password: [1, 2, 3, 4],
    authorId: "1",
    authorBooksCount: 2,
    posts: [{
            id: "1",
            name: "Post 1"
        },
    ],
    sayHello: () => {
        return "module";
    }
};
const sum = async (a, b) => {
    return a + b;
};
console.log(user.sayHello());
