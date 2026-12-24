const score = 400
// console.log(score)

const balance = new Number(100)
// console.log(balance)

// console.log(balance.toString().length)
// console.log(balance.toFixed(2)) 

const otherNumber= 54.8989

// console.log(otherNumber.toPrecision(3))

const Commas = 1000000
// console.log(Commas.toLocaleString('en-IN'))

//<----------------------------------------Maths---------------------------------------->

// console.log(Math)
// console.log(Math.abs(-4)) //absolute value
// console.log(Math.round(4.5)) 
// console.log(Math.ceil(4.2)) 
// console.log(Math.floor(4.9)) 
// console.log(Math.sqrt(25))
// console.log(Math.SQRT2) 
// console.log(Math.sin(90)) 
// console.log(Math.sin(90 * Math.PI / 180));
// console.log(Math.sin(30 * Math.PI / 180));
// console.log(Math.sin(0 * Math.PI / 180));


// console.log(Math.cos(90 * Math.PI / 180));
// console.log(Math.cos(0 * Math.PI / 180));
// console.log(Math.cos(30 * Math.PI / 180));

// console.log(Math.min()); //Infinity
// console.log(Math.max()); //-Infinity
// console.log(Math.min(4 , 5 , 9 , 2));
// console.log(Math.max(4 , 5 , 9 , 2));

// console.log(Math.random()); /* gives value between 0 and 1 */
// console.log((Math.random()*10) + 1);
// console.log(Math.floor(Math.random()*10) + 1);
// console.log(Math.ceil(Math.random()*10) + 1);

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min ) 

// (max - min) gives the range and + 1 is added to avoid the zero value and 
// then min is added to the entire statement to get the Minimum value 
// Math.floor() is used to get the floor value 
// Math.random() gives the random value between 0 and 1








