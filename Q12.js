// Write a program to find the missing number in an array of numbers from 1 to n.
let arr = [1, 2, 3, 4, 7, 8, 18, 0 , 35]; // [0, 1, 2, 3, 4, 7, 8, 18]
arr.sort(function (a, b) {
    return a - b;
});
let max = arr[arr.length - 1];
for (let i = 0; i < arr.length; i++) {
    if ((arr[i] - arr[i + 1]) !== -1) {
        console.log(`${arr[i]} is start`);
        for (let j = arr[i] + 1; j < arr[i + 1]; j++) {
            console.log(j);
        }
        console.log(`${arr[i + 1]} is end`);
    }
}