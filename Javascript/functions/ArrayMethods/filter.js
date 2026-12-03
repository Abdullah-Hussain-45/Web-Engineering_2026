// a method that filter out value based on some conditions
let arr = [1,2,3,4,5,6,7,8,9];

let evenArray = arr.filter((val) => {
    return val % 10 ==0;
})

let oddArray = arr.filter((val) =>{
    return val % 2 != 0;
})

console.log("Filtered even values from array: ",evenArray);
console.log("Filtered odd values from array: ",oddArray);