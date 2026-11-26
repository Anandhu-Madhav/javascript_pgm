//public
/*class Student{
    constructor(name){
        this.name=name;
    }
    display(){
        console.log("student name:",this.name);

    }
}

let stud = new Student("Annu");
stud.display();
*/


//private
/*class Bankaccount{
#balance = 5000;
displayBalanace(){
    console.log("balance",this.#balance);

}
}

let bal = new Bankaccount();
bal.displayBalanace();
*/

class Login{
    #checkpassword(){
        console.log("password is private");

    }

    loginUser(){
        this.#checkpassword();
        console.log("login Success");

    }
}
let obj7 = new Login();
obj7.loginUser()