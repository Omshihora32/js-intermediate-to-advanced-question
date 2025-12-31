// Using loops, find the GCD (HCF) of two numbers.
let n1 = 48;
let n2 = 18;
let prime = [];
let common = 0;
if(n1 > n2)
{
    max = n1;
}
else{max = n2}
for(let i = 0; i < n2; i++)
{
    if(n1%i === 0 && n2%i === 0)
    {
        prime.push(i);
        common = i;
    }
}
console.log(common);