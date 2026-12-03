//Approach 1
function countVowels(str){
    let count = 0;
    str = str.toLowerCase();
    for(const char of str){
        if(char === 'a' || char === 'e' || char === 'i' 
        || char === 'o' || char === 'u'){
        count++;
        }
    }
    return count;
}
let string = "Abdullah";
let result = countVowels(string);
let temperaLiteral = `Vowels in the str: `
console.log(temperaLiteral,countVowels("AquickBrownfoxjumpsover the lazy dog"));

//Approach 2
const arrowCountVowels = (str) => {
    let count = 0;
    str = str.toLowerCase();
    for(let i=0;i<str.length;i++){
        if(str.charAt(i) === 'a' || str.charAt(i) === 'e' || str.charAt(i) === 'i' 
        || str.charAt(i) === 'o' || str.charAt(i) === 'u'){
        count++;
        }
    }
    return count;
}
