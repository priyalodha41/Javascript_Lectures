let person = {
    Name :"Priya",
    AGE:25,

    Speak:function(){
        console.log("I can speak....");
    },

    marks:[13,190,88],

    Eat:function(){
        console.log("I can eat anything....");
    },
    phonenumber:9028182727,
}

// console.log(person.AGE);
// console.log(person.Name);
// console.log(person.phonenumber);
// person.Speak();
// person.Eat();

// let max=person.marks[0];

// person.marks.forEach(value => {

//     if(value>max){
//         max=value;
//     }
// })
// console.log(max);


// create

// person.dob="12/03/24"


// //read
// console.log(person);


// //update

// person.AGE=34;
// console.log(person);


//Delete - particular item

// delete person.Eat;
// console.log(person);



// to delete an entire object
// person ="";
// console.log(person);


// let keys=Object.keys(person);
// console.log(keys);


// let value=Object.values(person);
// console.log(value);

// let value=Object.entries(person);
// console.log(value);



// // Referencing

let a={
    name:"Priya",
}


// //In this all the properties of a will be transferred to b but if we change or add any property to b it will not reflect in a and after assigning if we change the property in a it will not reflect in b
// let b =Object.assign({},a);
// // let b=a;

// b.surname="Lodha";
// a.Birthdate="19/05/2005";

// //Address of both a and b is same- and it happens only in object and array
// console.log(a);
// console.log(b);



// in this freeze property of object- it doesn't allow updation,deletion,addition
// Object.freeze(a);
// a.surnmae="Lodha";
// console.log(a);

//in this updation of any property in a is done but not deletion or addition
// Object.seal(a);
// a.name="Lodha";

// console.log(a);

// Calling of a property in an object
// console.log(a["name"]);


//Dynamic calling

// let c={
//     name:"Suhani",
//     surname:"Jain",
//     Age:19,
// }

// let key="Age"

// console.log(c[key]);


