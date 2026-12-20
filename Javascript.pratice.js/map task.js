let m=new Map();
m.set("Name","Gomathi");
m.set("Password","Gomz_98");
m.set("Mail","gom98@gmail.com");
m.set("Username","Goms1998");
m.set("Username","Gomz1998");

console.log(m);
console.log(m.has("Mail"));
console.log(m.get("Name"));

m.delete("Username");
console.log(m);

for(let[a,b]of m){
    console.log(a)
}
m.clear();
console.log(m);

let marks=new Map();
marks.set("Tamil","55");
marks.set("English","67");
marks.set("Maths","85");
marks.set("Science","96");
marks.set("Social","81");


for(let [x,y]of marks){
    if(y>=75){
        console.log(y)
    }
}
