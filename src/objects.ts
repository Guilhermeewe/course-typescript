type Post = {
    id: string;
    name: string;
}

interface Author {
    authorId?: string
    authorBooksCount: number
}

interface User extends Author {
    id: string;
    name: string;
    email: string;
    password?: number[];
    posts: Post[],
    sayHello: () => string
}

const user: User = {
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
        return "module"
    }
}

const sum = async (a: number, b: number): Promise<number> => {
    return a + b
}

console.log(user.sayHello())

// Union Types
type UserAuthor = User & Author

//Intersection Types
type UserOrAuthor = User | Author 