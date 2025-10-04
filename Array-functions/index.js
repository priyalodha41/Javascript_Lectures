// Array-methods

let arr=[12,13,14,15,16,17,18];
// console.log(arr);

// arr.push(23,"Banana 🍌"); // adds the element at the back
// console.log(arr);

// arr.pop(); // removes the element at the back
// console.log(arr);

// arr.unshift("Cherry 🍒"); // adds the element at the start
// console.log(arr);
// arr.shift(); // removes the element at the start
// console.log(arr);


// Array methods

// let arr=[10,20,30,40,50,60];


//.splice(starting index, number of deleted count);
//splice mutates the array
// console.log(arr.splice(1,3)); // returns the deleted elements
// arr.splice(2); //removes all the elements behind the starting index

//splice(starting index, number of delete count,total number of elements u want to add additional)
// arr.splice(1,2,"Banana 🍌","Apple 🍎");
// console.log(arr);

// arr.slice(2,6)

// slice does not mutates the array
//returns the array of the sliced elements
// console.log(arr.slice(2,6));

//reversing of the array
// console.log(arr.reverse());


//bascially it converts array into string
console.log(arr.join());  

console.log(Array.isArray(arr)); // to check whether it is an array or not