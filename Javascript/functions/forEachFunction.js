let arr = [1,2,3,4,5];
let sum = 0;
let result = 0;

// Approach 2
arr.forEach((val) =>{
    result =  val * val;
    console.log(result);

} );
console.log();
// Approach 1
arr.forEach(function print(val){
    console.log(val);
});