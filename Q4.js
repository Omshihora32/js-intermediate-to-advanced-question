// Write a program to generate the Fibonacci series up to n terms using loops.
let n = parseInt(prompt("Enter the number : "));
let a = 0;
let b = 1;
let c = 0;
while(c < n)
{
    console.log(a);
    c = a + b;
    a = b;
    b = c;
}