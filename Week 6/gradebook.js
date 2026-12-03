// const students = [
//   { name: "Abdullah", score: 88 },
//   { name: "Babar", score: 92 },
//   { name: "Mubashir", score: 55 },
//   { name: "Danish", score: 74 },
//   { name: "Eshwar", score: 60 },
//   { name: "Khalique", score: 45 }
// ];


// const sorted = students.slice().sort((a, b) => b.score - a.score);


// const average = students.reduce((sum, s) => sum + s.score, 0) / students.length;
// const highest = sorted[0];
// const lowest = sorted[sorted.length - 1];
// const passRate = (students.filter(s => s.score >= 60).length / students.length) * 100;
// const namesHighToLow = sorted.map(s => s.name);


// console.log(`Class Average: ${average.toFixed(2)}`);
// console.log(`Highest Scorer: ${highest.name} (${highest.score})`);
// console.log(`Lowest Scorer: ${lowest.name} (${lowest.score})`);
// console.log(`Pass Rate: ${passRate.toFixed(2)}%`);
// console.log("Sorted Names:", namesHighToLow.join(", "));
console.log([] == false);                               // true
console.log([1, 2, 3] + [4]);                          // "1,2,34"
console.log(typeof null);                              // "object"
console.log(0.1 + 0.2 === 0.3);                        // false
console.log([10, 9, 1].sort());                        // [1, 9, 10]
console.log(["a", "b"].map(x => x.toUpperCase()).join("-")); // "A-B"