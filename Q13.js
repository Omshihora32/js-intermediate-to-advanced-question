// Write a program to find the intersection of two arrays.
let a1 = [1, 2, 3, 6, 4, 5];
let a2 = [2, 3, 6];
let intersection = [];
for (let i = 0; i < a1.length; i++) {
    for (let j = 0; j < a2.length; j++) {
        if (a1[i] === a2[j]) {
            if (!intersection.includes(value)
            ) { intersection.push(a1[i]); }
        }
    }
}
console.log(intersection);