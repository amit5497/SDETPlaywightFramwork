// Function as Expression
function greet(name){
    return `Hello, ${name}!`;
}


// Anonymous Fn - Fn without name.
const greet2 = function(name){
    return `Hello, ${name}!`;
}

console.log(greet("Amit"));
console.log(greet2("Kumar"));

// Arrow Function - ES6
const greet3 = (name) => `Hello, ${name}!`;

console.log(greet3("Amit Kumar"));
