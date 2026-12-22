"use strict"; // treat all JS code as newer version
//alert(3 + 3) // we can use alert only in browser not in node.js

let name = "Uttkarash"
let age = 21
let isLoggedin = true
let state

//(RANGE) number => 2 to the power of 53
// bigint => 2 to the power of 53 and above
//string => "Uttkarash" or 'Uttkarash' or `Uttkarash`
//boolean => true or false
//null => standalone value (that represents nothing)
//undefined => a variable that has been declared but not assigned a value
//symbol => unique value (that is often used as an identifier for object properties)

//object => { key : value } (that is used to store multiple values in a single variable)

console.log(typeof name)
console.log(typeof age)
console.log(typeof isLoggedin)
console.log(typeof state) // undefined

console.log(typeof null) // object (this is a bug in JS)
