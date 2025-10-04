let person={

    name:"priya",
    age:20,
    marks:{
        science:90,
        ss:99,
        hindi:78,

        showMarks: function(){
            console.log(this.hindi);
            console.log(this.science);
            console.log(this.ss);
        },
    },
    isDeveloper:true,

    // it will give me a proper answer because function keyword will search in inside the object which is person
    // Print: function(){
    //     console.log(this.age);
    //     console.log(this.isDeveloper);
    //     console.log(this.name);
    //     console.log(this.marks);
    // }
    // it will answer undefined becuase it will globally and globally there is no such age,name etc is declared
    // Print: ()=>{
    //     console.log(this.age);
    //     console.log(this.isDeveloper);
    //     console.log(this.name);
    //     console.log(this.marks);
    // }

}

// person.Print();
person.marks.showMarks();