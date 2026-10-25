const browsers = ["chrome", "firefox", "webkit"];
console.log(browsers[0]);       // chrome
console.log(browsers.at(-1));   // webkit  (negative index)
console.log(browsers.length);   // 3

console.log(browsers[-1]);    // undefined (negative index not supported)
console.log(typeof browsers); // object

console.log(typeof browsers[1]); // string

let arr = [10,20,30,40];
console.log(arr.length);

console.log(arr[3]);
console.log(arr.at(4)); // undefined (index out of bounds)

let testResults = ["pass", "fail", "pass", "skip"];
let mixed = [1, "hello", true, null];
