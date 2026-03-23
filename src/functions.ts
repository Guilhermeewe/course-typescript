
type SumFunction = (a: number, b: number) => number
type PrintFunction = (message: string) => void


const sum: SumFunction = (a, b) => a + b

const print: PrintFunction = (message) => {
    console.log(message)
}