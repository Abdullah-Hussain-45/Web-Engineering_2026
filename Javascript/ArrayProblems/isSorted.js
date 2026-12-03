let nums = [1,2,3,5,6,7];
let isSorted = true;
for(let i=0;i<nums.length-1;i++){
    if(nums[i] > nums[i+1]){
        isSorted = false;
        break;
    }
    
}

if(isSorted){
    console.log("Sorted.");
}else{
    console.log("Not Sorted.");
}