/*class Person{
    constructor(name){
        this.name = name;

    }
}

class Employee extends Person{
    constructor(name,salary){
        super(name);
        this.salary = salary;
    
    }
    display(){
        console.log("name :",this.name);
        console.log("salary:",this.salary);
    }
}
 let empl = new Employee("Annu",45000);
 empl.display();
*/

class Animal{
    sound()
    {
        console.log("voice");
    }
}
class Dog extends Animal
{
    bark()
    {
        super.sound();
        console.log("dog sound");
    }
}
let anime = new Dog();
anime.bark();
