// Searching & Checking

let url = "https://staging.vwo.com/api/login?retry=true";
// includes()
console.log(url.includes("vwo"));


// startsWith / endsWith
console.log(url.startsWith("https"));
console.log(url.endsWith("true"));
console.log(url.endsWith("com"));


// indexOf / lastIndexOf
console.log(url.indexOf("a"));
console.log(url.lastIndexOf("a"));
console.log(url.indexOf("nothere"));

// ASCII -> A -> 65