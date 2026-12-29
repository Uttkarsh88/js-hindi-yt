//singleton
// Object.create

//object literalsd
const mySym = Symbol("key1") // type of symbol is a funtion
const JsUser = {
    name : "Uttkarash",
    "full name" : "Uttkarash G",
    [mySym] : "mykey1" , // this is a symbol key
    age : 21,
    location : "Punjab",
    email : "uttkarash567@gmail.com",
    isLoggedIn : false,
    lastLoginDays : ["Mondays" , "Saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"])

// console.log(JsUser["full name"]) //you can't access full name using .(dot) method so we use square brackets method to access the element

// console.log(JsUser[mySym])


JsUser.email = "uttkarash676@gmail.com" //updates the existing email in the mention object
// console.log(JsUser["email"])

// Object.freeze(JsUser) //Prevents the modification of existing property attributes and values
JsUser.email = "happy889@gmail.com"
// console.log(JsUser)

JsUser.greeting = function(){
    console.log("Hello Js User")
}

JsUser.greetingTwo = function(){
    console.log(`Hello Js User , ${this.name}`) //In JavaScript, we use backticks (`) and ${} for string interpolation.
}

console.log(JsUser.greeting())
console.log(JsUser.greetingTwo())






