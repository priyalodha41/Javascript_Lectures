//Closure function

function outer(){
    let x=10; // lexical scope 

    return function(){
        console.log("hello World!!!!");
        console.log(x);
    }
}

const inner=outer()

inner();


//Arrow function

const add= (a,b) =>{
    console.log(a+b);
}

add(10,7);


const Odd_Even= n=>n%2==0 ? "Even":"Odd";
const Number=()=>20;
const Num= (n)=>n%2==0 ? "Even":"Odd";

console.log(Odd_Even(6));
console.log(Number());
console.log(Num(10));