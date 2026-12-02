
const subject=require("readline")
const marks=subject.createInterface({
    input:process.stdin,
    output:process.stdout
});
marks.question("English Subject:", function(English){
    marks.question("Tamil Subject:", function(Tamil){
        marks.question("Maths Subject:", function(Maths){
            marks.question("Science Subject:", function(Science){
                marks.question("Social Subject:", function(Social){
                    console.log("English Mark:" +English);
                    console.log("Tamil Mark" +Tamil);
                    console.log("Maths Mark" +Maths);
                    console.log("Science Mark" +Science);
                    console.log("Social Mark" +Social);

                    marks.close();

                });

            });
        });
     });
});




    
    


