const returnFirstElementFromArray = <T>(array: T[]): T => {
    return array[0]
}

const firstElementNumber = returnFirstElementFromArray<(number)>([1, 2, 3])
const firstElementString = returnFirstElementFromArray<string>(['1', '2', '3'])

interface HttpResponse<T> {
    body: T;
}

interface User {
    id: 1
    name: string
    password: string
    email: string[]
}

interface Producut {
    id: string
    name: string
    serialNumber: string
}

interface Admin extends User {
    products: Producut[]
}

const returnUserHttpResponse = (): HttpResponse<Admin> => {
    return {
        body: {
            id: 1,
            name: 'jana',
            password: 'oi',
            email: ['guilherme', 'guilherme'],
            products: [{
                id: '1',
                name: 'string',
                serialNumber: '329132019'
            },]
        }
    }
}


const returnHttpResponseNumber = (): HttpResponse<number> => {
    return {
        body: 1
    }
}

const returnHttpResponseString = (): HttpResponse<string> => {
    return {
        body: '1'
    }
}