let nums = [10,1,21,2];
nums.sort((a,b) => a-b);
console.log(nums);
nums.sort((a,b) => b-a); // reverse shorting 
console.log(nums);

let fruits = ['apple','Banana',"cherry"];
fruits.sort((a, b) => a.localeCompare(b));
console.log(fruits);




// arrow Functions