// Write a function that flattens a nested array (one level deep).
// Example: [1, [2, 3], [4]] → [1, 2, 3, 4]
function flattens(arr) {
    let flattens = [];
    for (let i = 0; i < arr.length; i++) {
        flattens.push(arr[i]);
        if (Array.isArray(arr[i])) {
            for (let j = 0; j < arr[i].length; j++) {
                flattens.push(arr[i][j]);
            }

        }
    }
    for (let i = 0; i < flattens.length; i++) {
        if (Array.isArray(flattens[i])) {
            flattens.splice(i, 1);
        }
    }
    console.log(flattens);
}
let arr = [1, [2, 3], 4, [5, 6, 7], 6];
flattens(arr);