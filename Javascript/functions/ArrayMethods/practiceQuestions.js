//Task 1
studentMarks = [89,87,65,90,92,85,99,98];

let scored = studentMarks.filter((mark) => {
    return mark > 90;
});
console.log("Filtered Marks of the student gt 90: ",scored);

//Task 2
let nums1 = [0,1,2,3,4,5];
let newNums = nums1.reduce((prev,curr) => {
    return prev + curr;
});
console.log(newNums);


//Task 3
let nums2 = [1,2,3,4,5];

let factorial = nums2.reduce((prev,curr) => {
    return prev * curr;
});
console.log("Factorial: ",factorial);