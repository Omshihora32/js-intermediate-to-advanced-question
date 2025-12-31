// Write a program to move all zeros to the end of the array while maintaining order.
let a1 = [1, 0, 2, 0, 3, 0, 6, 0, 4, 5];
let zeros = [];
let non_zeros = [];
let index = -1;
for (let i = 0; i < a1.length; i++) {
    if (a1[i] === 0) {
        zeros.push(a1[i]);
    }
    else{
        non_zeros.push(a1[i]);
    }
}
let narr = non_zeros.concat(zeros);
console.log(narr);