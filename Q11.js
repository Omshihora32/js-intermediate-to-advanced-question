// Write a program to rotate an array to the right by k positions.
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
let k = parseInt(prompt("Enter the number : "));
let index = -1;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] === k) {
        index = i;
        break;
    }
}
if (index === -1) {
    console.log("element not found");
}
let p1 = arr.slice(0, index + 1);
let p2 = arr.slice(index + 1,);

let new_arr = p2.concat(p1);
console.log(new_arr);