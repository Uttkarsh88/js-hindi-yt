const name = "uttkarash"
const repoCount = 5

// console.log(name + repoCount)

// console.log(`Hello my name is ${name} and my repo count is ${repoCount}`)

const gameName = new String("Uttkarash-7")

// console.log(gameName[0])

// console.log(gameName.__proto__) // String.prototype

// console.log(gameName.length)

// console.log(gameName.toUpperCase(gameName)) // UTTKARASH
// console.log(gameName.toLowerCase(gameName)) // uttkarash

// console.log(gameName.charAt(5))

// console.log(gameName.indexOf("k")) // 4

// console.log(gameName.endsWith("ash")) // true
// console.log(gameName.includes("kar")) // true

const newString = gameName.substring(0,5) // gives a substring between given indexes
// console.log(newString) 

const anotherString = gameName.slice(0,-5)
// console.log(anotherString)

const newStringOne = "   Happy    "
// console.log(newStringOne)
// console.log(newStringOne.trimStart())

const url = "https://uttkarash.com/uttkarash%20site"

console.log(url.replace("%20" , "-")) // replaces %20 with -

// console.log(url.includes("gurveer")) // checks if the strings has the given substring or not gives true or false as an output

let words = "My name is Uttkarash"

console.log(words.split(' ')) // returns words from the string after splitting space
console.log(words.split('')) // returns characters of the string

let string1 = "gurveer "
let string2 = "singh"
console.log(string1.concat(string2)) // concatenates string2 in string1