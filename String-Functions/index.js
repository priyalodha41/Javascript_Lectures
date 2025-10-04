//String methods

let str = "naman";

console.log(str);
console.log(str.toLowerCase());
console.log(str.toUpperCase());
console.log(str.charAt(2));// index is given
console.log(str.charAt()); // prints the first character if not mention
console.log(str.length); // length is a property
console.log(str.concat(" Hello India")); // to concat with the string
console.log(str + " Hello How are u ? "); // to concat the string with plus sign
console.log(str.charCodeAt(4)); // it gives Ascii code in return
console.log(str.endsWith("a")); // it gives a boolean value whether the string ends with that letter or no
console.log(str.indexOf("P")); // it gives the index of that particular character
console.log(str.split("").join());

let str1="priyalodha@gmail.com";
console.log(str1.split("@"))
console.log(str1.split("@").join("-"));
console.log(str.split("").join("-"));

console.log(str.split("").reverse());

//Palindrome number checking

let strcheck=str.split("").reverse().join("");

console.log(strcheck);

if(str == strcheck){
    console.log("It is a palindrome String");
}
else{
    console.log("It is not a palindrome String");

}


console.log(str.split("").slice(2,4)) //returns the element which u have to delete