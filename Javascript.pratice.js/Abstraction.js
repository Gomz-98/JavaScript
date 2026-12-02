
class Mobile{

    #checknetwork(){
        console.log("Checking Network Speed")
    }

    makecall(){
        
        this.#checknetwork()
        console.log("call connected")
    }
}
let m=new Mobile()
m.makecall()

class Bank{

    #validateAccount(){
        console.log('Account is Active')
    }

    deposit(){
        this.#validateAccount()
        console.log("Funds deposited")
    }
}

let report=new Bank()
report.deposit()

class Washingmachine{

    #checkwaterlevel(){
        console.log("water level is high")
    }

    startwash(){
        this.#checkwaterlevel()
        console.log("'Start mode presented")
    }
}
let data=new Washingmachine()
data.startwash()