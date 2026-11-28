/*class Student{
    constructor(name,age){
        this.name = name;
        this.age = age;

    }
study(){ //method 1
    console.log(this.name);
}
display(){ //method 2
    console.log(this.name);
    console.log(this.age);
}
}
let obj1 = new Student("Annu",5);
obj1.study();
obj1.display();
*/


//function : reusable block of code:
function addnumbers(a,b){
    let sum = a+b;
    console.log(sum);
}

function multiplynumbers(a,b){
    let mul = a*b;
    console.log(mul);
}
addnumbers(5,5);
multiplynumbers(2,2);