class Animal{
    sound(){
        console.log("Animal makes sound");
    }
}

class Dog extends Animal{
    sound(){
        console.log("Dog bark");
    }
}

let obj5 = new Dog();
obj5.sound();