class AtmMachine{
    withdraw(amount){
this.#verifyaccount();
console.log(amount);
    }
    #verifyaccount(){
        console.log("Account is verified..."); //private method

    }
}

let acc = new AtmMachine();
acc.withdraw(3000);
