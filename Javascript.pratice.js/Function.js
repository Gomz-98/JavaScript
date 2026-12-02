
function loginAccount(){
    console.log('Login into your Account')
}

function data(Username,Password){
    console.log('Gomathi_21','Goms@1998')
}

loginAccount()
data()

//function Without Parameters//
function studentParticulars(){
    console.log('Details are Present')
}

function studentdetails(Name,ID,Course,Institute){
    console.log('Gomathi.M', '205', 'Playwright Testing', 'Greens TEchnologies')
}

studentParticulars()
studentdetails()




function electricityBill(){
    console.log('Print Bill')
}

function calculateelectricitybill(Units,Costperunit){
    console.log(150*5)
}

electricityBill()
calculateelectricitybill()

//Create a function with parameter//

function employeeDetails(){
    console.log("Employeename:Gomathi M", "Employeesalary:Rs.25,000")
}
function employeeallowances(HRA,DA){
    console.log(HRA)
    console.log(DA)
}
employeeDetails()
employeeallowances("HRA:Rs.5000", "DA:Rs.2500")


function shoppingBill(){
    console.log('Generate Invoice')
}
function placebill(Productname,Quantity,Price){
    console.log(Productname)
    console.log(Quantity)
    console.log(Price)
}
shoppingBill()
placebill('DoveShampoo','200ml', 'Rs.250')


//Polymorphyism//
//Create a parent class Vehicle with a start() method. Create a child class Car and override the start() method.//

class Vehicle{

    price(){
        console.log("Rs.18,75,650")
    }
    discount(){
        console.log("13%")
    }
}
class Mahindracar extends Vehicle{
    discount(){
        console.log("15%")
    }
}
let car=new Mahindracar
car.price()
car.discount()

class SBI{

    UPI(){
        console.log("Rs.5000")
    }
    creditcard(){
        console.log("Rs.5625")
    }
}   
class HDFC extends SBI{

    creditcard(){
        console.log("Rs.4500")
    }
}

let payment=new HDFC
payment.UPI()
payment.creditcard()















