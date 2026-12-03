// Activity A:
const course = "Web Eng"
// course = "other" // will give error
let count = 0;
count ++;
count ++;
console.log(count); // 2
console.log(0 == false) // true
console.log(0 === false) // false
console.log([] == false) // true

// Activity B:
// 1. Extract first letter of each word in uppercase
function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase())
    .join('');
}

// 2. Check palindrome ignoring case and non-alphanumeric characters/spaces
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  const reversed = cleaned.split('').reverse().join('');
  return cleaned === reversed;
}

// 3. Count non-empty words separated by whitespace
function countWords(str) {
  const words = str.trim().split(/\s+/);
  return str.trim() === '' ? 0 : words.length;
}

// Tests
console.log(getInitials("Ayesha Khan"));      // "AK"
console.log(isPalindrome("Race car"));        // true
console.log(countWords("the quick brown fox")); // 4



// Activity C:
// 1. Convert numerical score to letter grade
function letterGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}

// 2. Display n or fallback if n is null/undefined
function displayCount(n) {
  return n ?? "No count available";
}

// Tests
console.log(letterGrade(95)); // "A"
console.log(letterGrade(72)); // "C"

console.log(displayCount(0));    // 0 (does not trigger fallback because 0 is not null/undefined)
console.log(displayCount(null)); // "No count available" (triggers fallback)
console.log(displayCount(42));   // 42

// Activity D:
const students = [
  { name: "Ali",   score: 92, active: true  },
  { name: "Sara",  score: 78, active: true  },
  { name: "Bilal", score: 45, active: false },
];

// 1. Calculate class average using reduce
const totalScore = students.reduce((sum, student) => sum + student.score, 0);
const averageScore = totalScore / students.length;

// Get names of students above average using filter + map
const aboveAverageNames = students
  .filter(student => student.score > averageScore)
  .map(student => student.name);

console.log("Class Average:", averageScore);
console.log("Students above average:", aboveAverageNames);

// 2. Check conditions using some and every
const hasScoreAbove90 = students.some(s => s.score > 90);
const allScoresAbove40 = students.every(s => s.score > 40);

console.log("Has student with score > 90:", hasScoreAbove90);
console.log("All students have score > 40:", allScoresAbove40);

// 3. Sort a shallow copy from high to low without mutating the original
const sortedStudents = [...students].sort((a, b) => b.score - a.score);

console.log("Sorted copy (High -> Low):", sortedStudents);
console.log("Original students array (unmutated):", students);

// Activity E:
const products = [
  { id: 1, title: "Keyboard", price: 4500, category: "peripherals", inStock: true },
  { id: 2, title: "Mouse",    price: 1800, category: "peripherals", inStock: false },
  { id: 3, title: "USB Hub",  price: 1200, category: "cables",      inStock: true },
];

// 1. In-stock product titles via filter + map
const inStockTitles = products
  .filter(product => product.inStock)
  .map(product => product.title);

console.log("In-stock titles:", inStockTitles);
// Output: ["Keyboard", "USB Hub"]

// 2. Total price of all products via reduce
const totalPrice = products.reduce((sum, product) => sum + product.price, 0);

console.log("Total price:", totalPrice);
// Output: 7500

// 3. groupBy helper function using reduce
function groupBy(array, key) {
  return array.reduce((accumulator, item) => {
    const groupKey = item[key];
    
    // Initialize key array if it doesn't exist yet
    if (!accumulator[groupKey]) {
      accumulator[groupKey] = [];
    }
    
    accumulator[groupKey].push(item);
    return accumulator;
  }, {});
}

// Group products by category
const groupedByCategory = groupBy(products, "category");

console.log("Grouped by category:", groupedByCategory);


// Activity F
// calculator.js

function calculateBill({ amount, tipPercent = 15, people = 1 }) {
  if (typeof amount !== "number" || amount <= 0) {
    throw new Error("Amount must be a positive number");
  }
  if (people < 1) {
    throw new Error("There must be at least one person");
  }

  const tip = amount * (tipPercent / 100);
  const total = amount + tip;

  return {
    tip: Number(tip.toFixed(2)),
    total: Number(total.toFixed(2)),
    perPerson: Number((total / people).toFixed(2)),
  };
}

// 1. Happy-path call
const successResult = calculateBill({ amount: 2400, tipPercent: 10, people: 3 });
console.log("Success Result:", successResult);

// 2. Failing call #1: Bad amount
try {
  calculateBill({ amount: -50, tipPercent: 15, people: 2 });
} catch (error) {
  console.error("Error 1:", error.message);
}

// 3. Failing call #2: People is 0
try {
  calculateBill({ amount: 1000, tipPercent: 10, people: 0 });
} catch (error) {
  console.error("Error 2:", error.message);
}