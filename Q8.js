// Write a function that returns the frequency of each character in a string.

function frequency(str) {
    let frequency = [];
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        count = 0;
        for (let j = 0; j < str.length; j++) {
            if (str[i] === str[j]) {
                console.log(`${str[i]} is matched`);
                count++;
            }
        }
        frequency.push(count);
    }
    return frequency;
}
let str = prompt("Enter the string:"); //Shihoraom
console.log(frequency(str));