// a method that returns single values from an array
let nums = [0,1,2,3,4,5,6,7,8,9];
let sum = 0;
let totalSum = nums.reduce((previous,current) => {
        if(current % 2 == 0){
            sum = previous + current;
        }
    return sum;
});


// Time Complexity - 0(n)
let largest = nums.reduce((prev,curr) => {
    if(curr > prev){
        prev = curr;
    }
    return prev;
});

//Time Complexity - O(n)
let greater = nums.reduce((prev,curr) => {
    return prev > curr ? prev : curr;
})
console.log(greater);