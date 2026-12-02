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
  if(a==b){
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
  else{
    console.log("wrong pin")
  }

}
function debit(mybalance,withdrawalamount){
  if(withdrawalamount>mybalance){
    console.log("Insufficient balance")
  }
  else{
    Remainingbalance=mybalance-withdrawalamount;
    console.log("Debited Successfully")
    console.log("Remaining balance is: "+Remainingbalance)
  }
}
function credit(mybalance,depositamount){
  Remainingbalance=mybalance+depositamount;
  console.log("Credited Successfully")
  console.log("Remaining balance is: "+Remainingbalance)
}


