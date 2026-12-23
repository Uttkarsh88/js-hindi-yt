//Primitive data types in JavaScript are:
//1. Number
//2. String
//3. Boolean
//4. Null
//5. Undefined
//6. Symbol 
//7. BigInt

//****Primitive data types store a single value***

//Example of primitive data types in JavaScript:
// let name = "John";
// let age = 21;
// let isStudent = true;
// let marks;
// let salary = null;
// let bigNumber = 12345678901234567890n;
// let id = Symbol("id");


//Non-primitive data types in JavaScript are:
//1. Object
//2. Array
//3. Function

//***Non-primitive data types are used to store collections of values or more complex data.***

//Example of non-primitive data types in JavaScript:
// let student = {
//     name: "John",
//     age: 21,
//     course: "CSE"
// };
// let fruits = ["Apple", "Mango", "Banana"];
// function greet() {
// console.log("Hello!");
// }

//Note: In JavaScript, primitive data types are immutable, meaning their values cannot be changed once they are created. Non-primitive data types, on the other hand, are mutable and can be modified after creation.


// JavaScript is a dynamically typed programming language.

// This means you don't need to specify the data type of a variable when declaring it. JavaScript determines the type automatically at runtime.


const score =  100
const scoreValue = 100.3
const isLoggedIn = true
const userName = "John"
const outsideTemp = null
let userEmail // undefined

// const id = Symbol('1234')
// const anotherId = Symbol('1234')

// console.log(id === anotherId) // false because symbol is unique and cannot be equal to another symbol even if they have the same description

// console.log(typeof id) // 

const bigNumber = 1234567890123454567890n 
// console.log(typeof bigNumber) // bigint
// console.log(bigNumber) 


const hero = ["Superman", "Batman", "Wonder Woman"] // array

let Myself ={ // object
    name : "uttkarash",
    age  : 21,
}

const myFunction = function (){
    console.log("Hello World")
}

// console.log(hero)
// console.log(Myself)
// console.log(myFunction)

// console.log(typeof hero) // object  
// console.log(typeof Myself) // object
// console.log(typeof myFunction) // function object

// ****Link to read typeof operator: https://tc39.es/ecma262/#sec-typeof-operator

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// Types of Memory in JavaScript:

// 1. Stack Memory:  Stack(Primitives)


// Stack memory is used to store primitive data types and function calls. It is a region of memory that follows the Last In First Out (LIFO) principle. When a function is called, its local variables and parameters are stored in the stack memory. Once the function execution is complete, the memory is released.

// 2. Heap Memory:  heap(Non-Primitives)

// Heap memory is used to store non-primitive data types such as objects and arrays. It is a region of memory that allows dynamic memory allocation. When an object or array is created, it is stored in the heap memory, and a reference to that memory location is stored in the stack memory. The heap memory is managed by the JavaScript engine's garbage collector, which automatically frees up memory that is no longer in use.

let myName = "Uttkarash777"; // stored in stack memory

let anotherName = myName; // anotherName is also stored in stack memory and holds the same value as myName

// console.log(anotherName);

anotherName = "happy"; // changing the value of anotherName does not affect myName

// console.log(myName); 
// console.log(anotherName);

let userOne = { 
    email: "user1@gmail.com",
    age: 21 };  // stored in heap memory

let userTwo = userOne; // userTwo is a reference to the same object in heap memory

userTwo.email = "user2@gmail.com"; // changing the email property of userTwo also affects userOne because they both reference the same object in heap memory
userTwo.age = 22; 

console.log(userOne); 
console.log(userTwo);