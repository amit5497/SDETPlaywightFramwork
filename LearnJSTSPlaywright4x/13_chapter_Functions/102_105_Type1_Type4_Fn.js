// Type 1 - No param / argument, No Return -> final retunr undefined.
function openBrowser1() {
    console.log("Open Browser Type 1");
}

openBrowser1();
let msg = openBrowser1(); // undefined there is not return.
console.log("Type 1 " + msg);

// Type 2 Functions // So no argument/parameter but return type. 
function openBrowser2() {
    return "Open Browser Type 2";
}
openBrowser2();
let msg1 = openBrowser2(); // return value is stored in msg1 variable.
console.log("Type 2 " + msg1);

// Type 3 Functions // argument/parameter but No return type. 
function openBrowser3(browserName) {
    console.log("Open Browser Type 3: " + browserName);
}
openBrowser3("Chrome");

// Type 4 Functions // argument/parameter and return type.  
function openBrowser4(browserName) {
    return "Open Browser Type 4: " + browserName;
}

let msg3 = openBrowser4("Chrome"); // return value is stored in msg3 variable.
console.log("Type 4 " + msg3);

