// Write a program to find the maximum subarray sum (Kadane’s Algorithm – basic version).
let arr = [[1, 2], [3, 3], [4, 5 , 10], 3, [5, 8 ,101]];
let sum = 0;
let max = 0;
for(let i =0;i < arr.length; i++)
{
    sum = 0;
    if(Array.isArray(arr))
    {
        for(let j = 0; j < arr[i].length; j++)
        {
            sum += arr[i][j];
        }
        if(sum > max)
        {
            max = sum;
        }
    }
}
console.log(max)