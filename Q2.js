// Write a program using loops to print all prime numbers between 1 and 100.
for (let i = 3; i <= 100; i++) {
    let flag = 0;
    for (let j = 2; j < i; j++) {
        if (i % j === 0) {
            flag = 1;
        }
    }
    if (flag == 0) {
        console.log(i);
    }
}