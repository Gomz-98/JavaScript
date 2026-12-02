
let mypin =  9090;
let mybalance = 10000;


let pin = Number(prompt("Enter your pin: "));

check(mypin,pin);


function check(a,b){
  if(a==b){

    let type = prompt("Enter 1 for Debit and 2 for Credit: ");
    if(type==1){
      debit()
    }
    else if(type==2){
      credit()
    }
    else{
      console.log("wrong type try again...")
    }
    
  }
  else{
    console.log("wrong pin")
  }
}