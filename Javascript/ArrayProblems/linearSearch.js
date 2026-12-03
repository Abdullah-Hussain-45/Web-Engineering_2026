let result = -1;
function foundTarget(arr,target){
    for(let num of arr){
            if(num == target){
                result = num;
                break;
            }
        return result;
    }
}

let target = 2;
let arr = [1,2,3,4,5];

console.log(foundTarget(arr,target));