let nums = [1,8,13,5,9,12];

//By using two traversals 
let max = nums[0];
for(let num of nums){
    if(max < num){
        max = num;
    }
}



let secondLargest = nums[0];

for(let num of nums){
    if(secondLargest < num && num!==max){
        secondLargest = num;
    }
}
console.log("First Approach Using: 'Two Pass Search' ");
console.log("Largest Element: ",max);
console.log("Second Largest Element: ",secondLargest);

//2. Approach By using One Pass Search
max = -1;
secondLargest = - 1;
for(let num of nums){
    if(max < num){
        secondLargest = max;
        max = num;
    }else if(max > num && secondLargest < num){
        secondLargest = num;
    }
}
console.log("Second Approach Using:'One Pass Search'")
console.log("Largest Element: ",max);
console.log("Second Largest Element: ",secondLargest);

