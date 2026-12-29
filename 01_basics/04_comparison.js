// console.log(2 > 1)
// console.log(2 >= 1)
// console.log(2 < 1)
// console.log(2 == 1)
// console.log(2 != 1)

// *********NOTE: always use === and !== instead of == and != because == and != because this will convert the type of variable and then compare it. This can lead to unexpected results.so avoid these kind of comparison and always strick check ********* 


// console.log("2" > 1) -> true because "2" is converted to number 2 and then compared with 1
// console.log("02" > 1) -> true same as above
// console.log("02" > "1") -> false because both are string 

// console.log(null > 0)  -> false
// console.log(null == 0) -> false
// console.log(null >= 0) -> true
// console.log(null == undefined)  --> true , null is only equal to undefined and nothing else

                                 //--> False in every case 
// console.log(undefined > 0) 
// console.log(undefined == 0)
// console.log(undefined >= 0)       
// console.log(undefined == "object")
// console.log(undefined == "undefined")

// strict equality operator (===) checks for both value and type --> 
// console .log(1 === 1) // true
// console .log(1 === "1") // false
// console .log(1 !== "1") // true

