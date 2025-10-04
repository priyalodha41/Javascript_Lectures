// console.log("Hello World");


//it does not appear in windows log
// let f=50;
// console.log(f);
// f="Priya Lodha"
// console.log(f);






// // it appears in window object so the value is clearly visible to the hackers so they will easily hack the code
// var c=30;
// console.log(c);
// var c=80;
// console.log(c);


// const d=3.14;

// // d=8.9; assignment operator cannot be used with constant variables
// console.log(d);

// // it will directly be written on webpage but it is not used in current times
// // document.write("Hello world"); 


// // prompt("Do u smoke ?"); 

// // window.alert("This web is not safe...... Be careful");

// let b;
// console.log(b); //undefined value


// overloaded operator (+,-)


console.log(10 + +"5");
console.log(10 + +"Hello");
console.log(0 && 5); // if one of them is false then the output will be false
console.log(1 && 5); // if one of them is true then the value will come
console.log(5 && 8); // if one of them is true then the value will come

console.log("5"- 3);
console.log("5" == 5); // loose checking
console.log("5" === 5); // strict checking
console.log("5" != 5) // loose checking
console.log("5" !== 5) // strict checking

console.log(5+ parseInt("5")); // with the help of parseInt the string got converted into int
console.log(5+ parseFloat("5.9")); // with the help of parseFloat the string got converted into float

console.log(5 + ""); // so it gets converted into the string automatically

let a= 9;

console.log(a.toString(16));


let Name="Priya";

// this is called template literals or string interpolation bascially
console.log(`Name : ${Name}`); 

// Name will be considered as variable

console.log(Number("9")+ Number("3"));
