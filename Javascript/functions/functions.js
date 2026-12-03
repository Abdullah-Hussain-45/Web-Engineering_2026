//Named function
function greet(){
    console.log("Asalam Alaikum");
}

// Arrow function
// Arrow function is a part of modern javascript
const sum = (num1,num2) => {
    return num1 + num2;
} 

const sub = (num1,num2) => {
    return num1 - num2;
}

const mul = (num1,num2) => {
    return num1*num2;

}
const div = (num1,num2) => {
    if(num2 == 0){
        console.log("Division by zero is not allowed.");
        return;
    }
    return num1 / num2
}

let result = sum(5,0);

console.log("Sum: ",result);
result = div(5,0);
console.log("Division: ",result);