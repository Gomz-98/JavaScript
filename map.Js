
let m=new Map()

m.set(10, 'apple')
m.set(20, 'banana')
m.set(40, 'grapes')
m.set(10, 'guava')
m.set(50, 'Pome')

console.log(m)


console.log(m.size)

m.delete(20)
console.log(m)

console.log(m.has(30))

console.log(m.get(10))

m.clear()
console.log(m)


let fruitsmap=new Map()

fruitsmap.set(10, 'apple')
fruitsmap.set(20, 'banana')
fruitsmap.set(40, 'grapes')
fruitsmap.set(10, 'guava')
fruitsmap.set(50, 'Pome')

for(let[x,y] of fruitsmap){
    console.log(x)
}

for(let[x] of fruitsmap){
    if(x>=15){
        console.log(x)
    }    
}

for(let[x,y] of fruitsmap){
    console.log(y)
}



