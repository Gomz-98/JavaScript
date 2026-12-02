
class Country{
    statesDetails(){
        console.log("All States are Located")
    }
}
class Tamilnadu extends Country{
    languageSpoken(){
        console.log("Tamil Language")
    }
}
class Kerala extends Tamilnadu{
     knownFor(){
         console.log("Malayalam Language")
    }
}
class Andhrapradesh extends Kerala{

    comfortableWith(){
        console.log("Telugu Language")
    }
}
let report=new Andhrapradesh()
report.statesDetails()
report.languageSpoken()
report.knownFor()
report.comfortableWith()


class College{
    collegeInformation(){
        console.log("CollegeName:DRBCCC", "CollegeCode:DR0587", "CollegeRank:7")
    }

}
class Student extends College{
    studentData(){
        console.log('StudentName:M.Gomathi', 'StudentDept:B Com', 'StudentId:56')
    }
}
class Hostel extends Student{
    hostelDetails(){
        console.log("Hostelname:VSP PG Hostel")
    }
}
class Department extends Hostel{
    departmentRecord(){
        console.log("DepartmentName:Commerce Department")
    }
}

let analysis= new Department
analysis.collegeInformation()
analysis.studentData()
analysis.hostelDetails()
analysis.departmentRecord()

class Computer{
    computerModel(){
        console.log("Model Name:HP")
    }
}
class Desktop extends Computer{
    desktopSize(){
        console.log("The size of the desktop is 13-17inches")
    }
}
let data= new Desktop
data.computerModel()
data.desktopSize()

class Language{
    languagesLearnt(){
        console.log("Tamil", "English", "Hindi")
    }
}
class States extends Language{
    stateNames(){
        console.log("South India", "North India")
    }
}
let statistics= new States
statistics.languagesLearnt()
statistics.stateNames()




















