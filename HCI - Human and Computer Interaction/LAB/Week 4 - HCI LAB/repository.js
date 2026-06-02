// console.log("Hello world!")

// //Variable
// var x = 1;
// let y = 2;
// const z = 3;

// if(true){
//     var x = "Hehe"
//     let y = 5
//     // const cannot be change
// }

// console.log(x);
// console.log("Y is " + y + "!");
// console.log(`Z is ${z}!`)

// //Selection
// let score = 90;
// if(score >= 90){
//     console.log("Grade A")
// }else if(score >= 80){
//     console.log("Grade B")
// }else {
//     console.log("Grade C")
// }

//Array
// const cars = [
//     "Honda",
//     "Mazda"
// ]

// cars.push("Toyota")
// cars.push("BMW", "BYD")
// cars.pop()                  // Remove the last index
// cars.splice(2, 1)        // Remove index
// console.log(cars)

//Repetition
// for(let i=0; i<cars.length; i++){
//     console.log(`(${i}) ${cars[i]}`)
// }

// for(let car of cars){
//     console.log(car)
// }

// For each repetition
// cars.forEach(function(car, index){
//     console.log(`${index} ${car}`)
// })

// For each + arrow func
// cars.forEach((car, index) => console.log(`${index} ${car}`))

//Function 1
// function multiply (a, b){
//     return a*b
// }

//Function 2
// const multiply = function(a, b){
//     return a*b
// }

//Arror Function
// const multiple = (a, b) => {
//     return a*b
// }

//Arrow Func but only single line
// const multiple = (a, b) => a*b

// // Arrow func, but only single parameter
// const double = a => 2*a

// // Arror func, but don't have any parameter
// const sayHello = () => console.log("Heloo!")

// console.log(multiple(2, 3))
// console.log(double(200))
// sayHello()

//Built-in Function
// const currentDate = Date()
// console.log(currentDate)

// let string = "Welcome to the Javascript"
// console.log(string.length)
// console.log(string.indexOf("J"))
// console.log(string.substring(11, 22))
// console.log(string.includes("to"))

// console.log(isNaN(string))
// console.log(isNaN(4))

// console.log(Math.pow(5, 2))
// console.log(Math.round(4, 7))
// console.log(Math.sqrt(16))