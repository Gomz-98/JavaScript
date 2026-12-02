//To create a map use set//

let fruit=new Map()

    fruit.set(10,300)
    fruit.set(20,555)
    fruit.set(30,789)
    fruit.set(10,654)
    fruit.set(40,589)
    fruit.set(50,324)

    console.log(fruit)

    //To check size of the map//
    console.log(fruit.size)

    //To check whether the particular element present or not//
    console.log(fruit.has(588))
    console.log(fruit.has(20))

    //To get a value//
    console.log(fruit.get(30))

    //To delete a particular key combo//
    fruit.delete(50)
    console.log(fruit)

    //To remove the entire map//
    fruit.clear()
    console.log(fruit)

     






