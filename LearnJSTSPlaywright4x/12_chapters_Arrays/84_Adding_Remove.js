let arr = [1,2,3];
console.log(arr); // Output: [1, 2, 3]

// Add 4 to the end of the array with push().
arr.push(4);
console.log(arr); // Output: [1, 2, 3, 4]

// Remove the last element with pop().
arr.pop();
console.log(arr); // Output: [1, 2, 3]

// Add 5 and 6 to the end of the array.
arr.push(5, 6);
console.log(arr); // Output: [1, 2, 3, 5, 6]

// Add 0 to the beginning of the array with unshift().
arr.unshift(0);
console.log(arr); // Output: [0, 1, 2, 3, 5, 6]

// Remove the first element with shift().
arr.shift();
console.log(arr); // Output: [1, 2, 3, 5, 6]

// Remove 1 element starting at index 2 (the value 3).
arr.splice(2,1);
console.log(arr); // Output: [1, 2, 5, 6]

// Insert 99 at index 2 without removing any elements.
arr.splice(2, 0, 99);
// arr.splice(2, 1, 99);
console.log(arr); // Output: [1, 2, 99, 5, 6]

// Starting at index 1, remove 2 elements and insert 10 and 20.
arr.splice(1, 2, 10, 20);
console.log(arr); // Output: [1, 10, 20, 5, 6]