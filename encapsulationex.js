class Bankaccount{
    #balance = 3000;

    deposit(amount){
if(amount>0){
    this.#balance += amount;
    console.log("Amount deposited...",amount);
}
    }
    getbalance(){
        console.log("Current Balance",this.#balance);
    }
}
let bank = new Bankaccount();
bank.deposit(2000);
bank.getbalance();
