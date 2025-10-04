// let arr=[12,18,14,10,16,12]

//map(),filter(),foreach() - Higher order function
//1. if u want to use it u have to manipulate all the elements of array
//2. It does not mutates the array
//3. returns the array

// arr.map((data,index,originalarray)=>{
//     console.log(data,index,originalarray);
// })

// let value=arr.map((data)=>{

//     //undefined will come in rest 
//     // if(data%2==0){
//     //     return data**2;
//     // }
// })

// console.log(value);


//filter()
//1.Does not mutates the array
//2.u have to return a boolean value only
//3. it does not require to manipulate all the elements
//4. if the condition is not matched it return an empty array



// let val=arr.filter((data)=>{

//     return data%2!=0;
// })

// //implicit return
// let val=arr.filter(data=>data%2!=0)

// console.log(val);

//3.forEach()

// it does not return


// let val=document.getElementById("demo");
// arr.forEach((data,idx,ogarr) =>{

//     demo.innerHTML+=`<h2>Data : <span class="green">${data}</span>,  
//     Index: <span class="biege">${idx}</span>, Array: <span class="yellow">${ogarr}</span></h2>`;

// })


let arr=[139,132,99,16,27,0]



//indexOf gives the index of that particular element 
//it gives only first occurrence of that value
// console.log(arr.indexOf(16));

//it gives only first occurrence of that value and it works on the condition
// let value=arr.findIndex(val => val%2==0);
// console.log(value);

// str="John";

// includes- will return the boolean value
//it checks that element is there or not
//it works both on array and string
// console.log(str.includes("P"));
// console.log(arr.includes(13));


//in every()- it works like && which means that every condition should be true
// let val=arr.every(data =>{ 
    //     return data%2==0;
    // })
    // console.log(val);
    
//in some()- it works like || which means that atleast one condition should be true
//     let val=arr.some(data =>{ 
//     return data%2==0;
// })
// console.log(val);


// it gives the value at that particular index
// console.log(arr.at(2));


// it gives the first occurrence and it gives the value
// let value=arr.find((val) => val%2!=0);
// console.log(value);


// console.log(arr.sort((x,y)=> x-y)) // ascending order
// console.log(arr.sort((x,y)=> y-x)) // descending order


let arr1=[112,78,99,[22,88,99],[23,99,74,[23,99,100]]];


//flatMap- returns an array
let value=arr1.flat().flatMap((val)=>{
    return val*2;
});

console.log(value);

//firstly we have to convert  the 2D array in 1D by using flat and 
// then we can use flatMap on it
// it does not work on 1D array