
class SBIBank{
    deposit(){
        console.log("Deposit-5%")
    }


    savings(){
        console.log('Savings-2%')
    }
}
class RBIBank extends SBIBank{
    savings(){
        console.log('Savings-3%')
    }
}

let modification= new RBIBank()
modification.savings()
modification.deposit();

