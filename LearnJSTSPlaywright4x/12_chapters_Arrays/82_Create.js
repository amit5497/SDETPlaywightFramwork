let browser = ["chrome", "firfox", "safari"];
console.log(browser[0]);

let scores = new Array(3); // create empty array with Length 3 
scores[0] = 100;
scores[1] = 200;
scores[2] = 300;
scores[3] = 400; // arrays grow when assigning beyond their current length
scores[4] = 500;
console.log(scores);

let numbers = new Array(100, 200, 300, 400);

let test = Array.of(10, 20, 30, 40, 50);
console.log(test.length);

// Array.from()
let chars = Array.from("hello");
// ["h", "e", "l", "l", "o"]

console.log(chars);