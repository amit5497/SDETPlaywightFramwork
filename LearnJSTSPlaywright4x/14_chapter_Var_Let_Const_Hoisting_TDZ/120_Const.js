const b = 20; // Global Scope
console.log(b); //  20

function printHello(){
        console.log("Hello TheTestingAcademy!");
        const b = 30; // Local Scope
        console.log(b); // 30
        if(true){
            const b = 5;
            console.log(b); // 5
        }
        console.log("const ->",b);   // 30
}
console.log("const outside function ->",b);
printHello();