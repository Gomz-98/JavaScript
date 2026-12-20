// Online JavaScript compiler (editor)
// Write and run JavaScript online using this JS editor.

//Functions are used to perform set of operations or task
//Function can executed when it is called 
//Function is reusable block{} of code 
//if a variables passes through a fuction is known as paramater (a,b)


const prompt=require("prompt-sync")({sigint:true});
let mypin =  9090;
let mybalance = 10000;


let pin = Number(prompt("Enter your pin: "));
check(mypin,pin);

function check(a,b){
 try{
    if (a!=b) {
      throw new Error("Wrong PIN");
    }

    let type=0;
    let count=0;

    while(count<=3){
    type = prompt("Enter 1 for Debit and 2 for Credit: ");

    if(type==1){
      let withdrawalamount=Number(prompt("Enter the amount to be withdrawn: "));
      debit(mybalance,withdrawalamount);
      break;
    }
    else if(type==2){
      let depositamount=Number(prompt("Enter the amount to be deposited: "));
      credit(mybalance,depositamount);
      break;
    }
    else{
      console.log("Try again")
      count++;
    }
  }
  }
   catch (error) {
    console.log(error.message);
  }
}

function debit(mybalance, withdrawalamount) {
  try {
    if (withdrawalamount > mybalance) {
      throw new Error("Insufficient balance");
    } 
    else {
      let Remainingbalance = mybalance - withdrawalamount;
      console.log("Debited Successfully");
      console.log("Remaining balance is: " + Remainingbalance);
    }
  } 
  catch (error) {
    console.log(error.message);
  }
}

function credit(mybalance, depositamount) {
  try {
    if (isNaN(depositamount) || depositamount <= 0) {
  throw new Error("Enter a valid deposit amount");
}
  
    let Remainingbalance = mybalance + depositamount;
    console.log("Credited Successfully");
    console.log("Remaining balance is: " + Remainingbalance);
  } 
  catch (error) {
    console.log(error.message);
  }
}