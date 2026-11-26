
//single inheritence
/*class Father{
    house(){
        console.log("Father is my hero");

        
    }
}
class Son extends Father{
    car(){
        console.log("car!!");
    }
}
let obj=new Son();
obj.house();
obj.car();*/

//Mylti level inheritence

/*class Grandfather{
    house(){
        console.log("gradfather class");
    }
}

class Father extends Grandfather{
    car()
    {
        console.log("father class");
    }
}

class Son extends Father{
    bike(){
        console.log("son class");
    }
}

let obj1= new Son();
obj1.house();
obj1.car();
obj1.bike();*/

//hierarchial inheritence

/*class Animal{
    eat(){
        console.log("eat munch");

    }
}
class Cat extends Animal{
    food(){
        console.log("cat eat munch");
    }
}

class Dog extends Animal{
    display(){
        console.log("dog class");
    }
}
let obj2 = new Dog();
obj2.display();
obj2.eat();
let obj3 = new Cat();
obj3.food();
obj3.eat();
*/

class Student{
    constructor (name,age){
        this.name = name;
        this.age= age;
    }
    displaystudent()
    {
        console.log("name :",this.name);
        console.log("age :",this.age);
    }
}

class Collegesudent extends Student{
course(){
    console.log("softwaerw testing");

}
}

let obj4 = new Collegesudent("Annu",57);
obj4.displaystudent();
obj4.course();


