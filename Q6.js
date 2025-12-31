// Write a function that returns the nth Fibonacci number.
function Fibonacci(n) {
    let a = 0;
    let b = 1;
    while (a <= n) {
        let c = a + b;
        a = b;
        b = c;
    }
    return b;
}
let n = parseInt(prompt("Enter the number : "));
Fibonacci(n);