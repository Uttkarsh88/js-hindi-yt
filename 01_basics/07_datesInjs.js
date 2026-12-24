// DATES

let myDate = new Date()
// console.log(myDate)
// console.log(myDate.toString())
// console.log(myDate.toDateString())
// console.log(myDate.toLocaleString())

// console.log(typeof myDate) //object

// let myCreatedDate = new Date(2026 , 11 , 24 )
// let myCreatedDate = new Date(2026 , 11 , 24 , 20 , 12 , 30 )
// let myCreatedDate = new Date("2026-12-24")
let myCreatedDate = new Date("12-24-2026")

// console.log(myCreatedDate.toLocaleString())

let myTimeStamp = Date.now()

// console.log(myTimeStamp)
// console.log(myCreatedDate.getTime())

// console.log(Math.floor(Date.now()/1000))

let newDate = new Date()
// console.log(newDate)
// console.log(newDate.getMonth()+1)
// console.log(newDate.getDate())

// console.log(`the Day is ${newDate.toDateString()} `)

let now = new Date();

// let hours = now.getHours();
// let minutes = now.getMinutes();
// let seconds = now.getSeconds();
// let milliseconds = now.getMilliseconds();

// console.log(hours , minutes , seconds , milliseconds)

let Indiantime = now.toLocaleString("default", {
    timeZone :"Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "medium",
    hour12: true
})

console.log(Indiantime)  // gives the time in IST (Indian Standard Time)


















