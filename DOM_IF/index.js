let h1=document.getElementById("hello");
let parent=document.getElementById("parent");

console.log(parent);
// it will render the html tags too
h1.innerHTML="<strong>Hello india</strong>";
// it does not render the html tags and it will put it directly as a text
h1.innerText="<strong>HI,priya</strong>";



// if want to put values or get values of the input will be
//  using keyword "value";



// while if we want values or get value of a particular tags like h1,h2,p etc 
// we will be "using innerHTML"