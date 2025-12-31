// Write a recursive function to calculate  
function pwr(num, p) {
    if (p < 1) return 1;
    return num * pwr(num, p - 1);
}

n = 6;
p = 3
console.log(pwr(n, p));