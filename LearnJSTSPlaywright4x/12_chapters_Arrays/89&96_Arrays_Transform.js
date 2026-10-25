let scores = [45, 82, 91, 60, 73];

// map creates a new array by transforming each score into a grade.
let grades = scores.map(i => i > 70 ? "Pass" : "Fail");
console.log(grades); // Output: ["Fail", "Pass", "Pass", "Fail", "Pass"]


// filter creates a new array containing scores that meet the condition.
let passing = scores.filter(s => s >= 70);
console.log(passing); // Output: [82, 91, 73]

// Map and Filters


// every vs some

// every() returns true only when every score is at least 70.
console.log([80, 90, 85].every(i => i >= 70)); // Output: true — all scores are at least 70.
console.log([80, 60, 85].every(i => i >= 70)); // Output: false — 60 is below 70.


// some() returns true when at least one score is below 70.
console.log([80, 60, 85].some(s => s < 70)); // Output: true — 60 is below 70.
console.log([80, 90, 85].some(s => s < 70)); // Output: false — no score is below 70.