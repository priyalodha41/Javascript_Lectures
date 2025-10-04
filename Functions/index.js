// 1.TNRN
// 2.TSRN
// 3.TSRS
// 4.TNRS


// 1.TNRN
function say_hello(){
    console.log("Hello India, How are u??");
}

say_hello();


// 2.TSRN

function add(x,y){

    console.log(x+y);
}
add(3,5);

//// 3.TSRS

function fact(num){
    
    if(num<=1){
        return 1;
    }
    else{
        return num*fact(num-1);
    }
}
console.log(fact(5));


// 4.TNRS

function PI_value(){

    return Math.PI;
}

console.log(PI_value());

// let a;
// let b;

// console.log(a+b); undefined + undefined =NaN- Not a Number



// variable as a function

let addition= function(x,y){
    return x+y;
}

// addition(34,90);


//higher order function

function maths(a,b,xyz){

    console.log(a+b+xyz(10,9));
}

maths(10,20,addition); 
// in here the add function is taken as a reference to xyz



//IIFE-Immediately invoked function expression


(function(x,y){
    console.log("hello IIFE....");
})();

(function(x,y){
    console.log(x+y);
})(3,8);



function math(a,b,op){

    function add(a,b){
        return a+b;
    }
    function sub(a,b){
        return a-b;
    }
    
    function multi(a,b){
        return a*b;
    }
    
    function divi(a,b){
        return a/b;
    }
    
    

    switch(op){
        case "+":
            console.log(add(a,b));
            break;

        case "-":
            console.log(sub(a,b));
            break;    

         case "*":
            console.log(multi(a,b));
            break;

        case "/":
            console.log(divi(a,b));
            break;    
   

    }

}
math(13,9,"+");
math(13,9,"-");
math(13,9,"*");
math(13,9,"/");