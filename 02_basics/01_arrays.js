// Array

const myArr = [0 ,1 ,2 ,3 ,4 ,5]
const myHeroes = ["spiderman" , "batman"]

// console.log(myArr[0])
// console.log(myHeroes[1])

const myArr2 = new Array(1,2,3,4)

// console.log(myArr[1])

// Array methods --->

// myArr.push(6) // adds the element to the ending index of the array
// myArr.push(7)
// myArr.pop() // removes the element from the ending index of the array

// myArr.unshift(1)
// myArr.shift()

// console.log("does it include?" ,myArr.includes((9)))
// console.log("Index :" , myArr.indexOf((3)))

// const newArray = myArr.join() // converts into string 

// console.log(myArr)
// console.log(newArray)


// Slice and Splice --> 

// console.log("A : " , myArr)

const myn1 = myArr.slice(1,3)   //SLICE = Copy a portion. ,, Does not modify the original array.
// console.log("Slice:" ,myn1)
// console.log("B : " , myArr)


const myn2 = myArr.splice(1,3) //SPLICE = Change the original array. ,, Modifies original array and Returns removed elements. // ***second argument in splice is delete count 
// console.log("C " , myArr)
// console.log("Splice:" ,myn2)

/*slice()	                                splice()
Does not modify original array.   	Modifies original array.
Used to extract elements.	        Used to add, remove or replace elements.
Returns a new array.	            Returns removed elements.
Has two main parameters.	        Has two or more possible parameters.
End index is excluded.          	Delete count specifies how many elements to remove.*/


// let numbers = [10, 20, 30, 40, 50];

// let result1 = numbers.slice(1, 4);

// console.log(result1);
// console.log(numbers);

// let result2 = numbers.splice(1, 4);

// console.log(result2);
// console.log(numbers);

// let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

// let a = fruits.slice(1, 4);

// let b = fruits.splice(2, 1);

// console.log(a);
// console.log(b);
// console.log(fruits);












