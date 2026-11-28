class Payment{
    makePayment(){
throw new Error("something wroeng, implement make payment");
    }
}
class Gpay extends Payment{
    makePayment(){
console.log("gpay payment sussceefull");
    }
}
class Phonepe extends Payment{
makePayment(){
    console.log("Phonepe payment sussceefull");
}

}
let pay = new Gpay();
pay.makePayment();

let pay2 = new Phonepe();
pay2.makePayment();
