// Write a program using loops to check whether a number is an Armstrong number.
// Example: 153 → 1³ + 5³ + 3³ = 153

let n = parseInt(prompt("Enter the number :")); //153
let temp = n;
let sum = 0;
while(n > 0)
{
    let rem = n % 10;
    sum += (rem**3);
    n = Math.floor(n/10);
}
console.log(sum);
if(sum == temp)
{
    console.log(`${temp} is Armstrong number.`);
}
else{console.log(`${temp} is not Armstrong number.`);}