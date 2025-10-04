// class Student{


//     constructor(name,grid,phoneno){
//         this.name=name;
//         this.grid=grid;
//         this.phoneno=phoneno;
//     }

//     getthedetails(){

//         console.log(`Name of the student : ${this.name}`)
//         console.log(`Grid of the student : ${this.grid}`)
//         console.log(`Phone Number of the student : ${this.phoneno}`)
//     }

// }

// let s1= new Student("Priya", 8814, 9016598461);
// let s2= new Student("Naman", 8812, 9555666565);
// s1.getthedetails();
// s2.getthedetails();

// Object.freeze(s1);// if we put this we won't be able to add anything to s1
// s1.marks=[12,13,14,15]; // we can append the marks in s1 object like this
// console.table(s1);
// console.table(s2);



// class Car{

//     #model
//     constructor(name,color,price,model){
//         this.name=name;
//         this.price=price;
//         this.color=color;
//         this.#model=model;

//     }

//        getthedetails(){

//         console.log(`Name of the car : ${this.name}`)
//         console.log(`Price of the car : ${this.price}`)
//         console.log(`Color of the car : ${this.color}`)
//         console.log(`Model of the car : ${this.#model}`)
//     }
// }

// const c1= new Car("BMW",5000000000,"Purple",392992);
// // console.log(c1.model); as it is a private property it cannot be accessed outside the class
// console.log(c1.name);// it can be accessed outside the class it is a public property

// c1.getthedetails();
// console.log(c1);


//Inheritance-single and multilevel inheritance only


// class Animal{

//     constructor(name,age){
//         this.age=age;
//         this.name=name;
//     }

// }

// class Dog extends Animal{

//     constructor(name,age,breed){
//         super(name,age);
//         this.breed=breed;
//     }
// }


// const c1 = new Dog("Priya", 12,"Pitbull");
// console.log(c1);



//Multilevel-inheritance

class Animal{

    constructor(name){
        this.name=name;
    }

    eating(){
        console.log("Eating.........");
    }
}

class Dog extends Animal{

    constructor(name,age){
        super(name)
        this.age=age;
    }
    bark(){
        console.log("Barking..........");
    }
}
class Pug extends Dog{

    constructor(name,age,breed){
        super(name,age);
        this.breed=breed;
    }
    
    soft(){
        console.log("Softy...........");
    }
}

const p1= new Pug("sheru",7,"xyz");
console.log(p1);
p1.soft();
p1.bark();
p1.eating();


//Polymorphism

//Method Overriding requires inheritance- bascially it overrides the function draw()

// class Shape{

//     draw(){
//         console.log("Drawing of a shape");
//     }
// }

// class Circle extends Shape{
    
//     draw(){
//         console.log("Drawing of a circle");
//     }
// }

// const s1= new Circle();

// s1.draw();