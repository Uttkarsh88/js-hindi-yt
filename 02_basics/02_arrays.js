const marvel_heroes = ["Spiderman" ,"Ironman" ,"Thor"]
const dc_heroes = ["Superman" , "flash" , "Spiderman"]

// marvel_heroes.push(dc_heroes)

// console.log(marvel_heroes)
// console.log(marvel_heroes[3][1])

// const all_heroes = marvel_heroes.concat(dc_heroes)
// console.log(all_heroes[3])

const all_new_heroes = [...marvel_heroes , ...dc_heroes]

// console.log(all_new_heroes)

const another_array = [1 , 2 , 3 ,[4 , 5 , 6] , 7 , [6 , 7 , [4 ,5]]]

const real_another_array = another_array.flat(Infinity)
// console.log(real_another_array)



// console.log(Array.isArray("Uttkarash")) //checks whether the argument is an array.
// console.log(Array.from("uttkarash777")) //return elements from every index of an array.
// console.log(Array.from({name : "Uttkarash"})) //returns an empty string

let score1 = 10
let score2 = 20
let score3 = 30

console.log(Array.of(score1,score2,score3))

