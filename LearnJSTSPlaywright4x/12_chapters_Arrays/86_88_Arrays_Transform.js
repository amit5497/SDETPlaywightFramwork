let results = ["pass", "fail", "pass", "error", "fail"];

// indexOf returns the first matching index, or -1 if the value is absent.
console.log(results.indexOf("fail")); // Output: 1
console.log(results.indexOf("skip")); // Output: -1

// lastIndexOf returns the last matching index.
console.log(results.lastIndexOf("fail")); // Output: 4

// includes checks whether the array contains the value.
console.log(results.includes("error")); // Output: true

let nums = [10,25,30,45];
let result = nums.find(num => num > 20);
console.log(result); // Output: 25

// findIndex returns the index of the first matching element.
let index = nums.findIndex(n => n > 20);
console.log(index); // Output: 1

// findLast and findLastIndex search from the end of the array.
console.log(nums.findLast(n => n > 20)); // Output: 45
console.log(nums.findLastIndex(n => n > 20)); // Output: 3

let tests = ["login", "checkout", "search"];

// A classic for loop provides both the index and value.
for (let i = 0; i < tests.length; i++) {
    console.log(i, tests[i]); // Output: 0 login, then 1 checkout, then 2 search
}

// for...of is a concise way to iterate over values only.
for (let test of tests) {
    console.log(test); // Output: login, then checkout, then search
}

// forEach provides each value and its index; it does not return a new array.
tests.forEach((test, index) => {
    console.log(`${index}: ${test}`); // Output: 0: login, then 1: checkout, then 2: search
});

// entries() can be used with for...of to get each index-value pair.
for (let [i, test] of tests.entries()) {
    console.log(i, test); // Output: 0 login, then 1 checkout, then 2 search
}
