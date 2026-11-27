let a = {
 name : "Amit"
};

let a1 = { status : "Passed"};

console.log(a.name);
console.log(a1["status"]);

// keys are case sensitive.
let a22 = { status: "pass", Status: "fail" };
console.log(a22["status"]);
console.log(a22["Status"]);

