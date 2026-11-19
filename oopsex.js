class Student {
    constructor(name,age,course){
        this.name = name;
        this.age = age;
        this.course = course;

    }
   
    display()
    {
        console.log("name " +this.name);
        console.log("name " +this.age);
        console.log("name " +this.course);

    }
}

//craeting object

let student1 = new Student ("Annu",32);
let student2 = new Student("Madhav",33);
let student3 = new Student("Mad",33,"MCA");
student1.display();
student2.display();
student3.display();



