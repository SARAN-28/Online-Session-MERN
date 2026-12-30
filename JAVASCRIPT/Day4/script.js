// Conditional Statement (Decision Making Statement):
// 1. if statement              — Executes code when a condition is true.
// 2. if-else statement         — Chooses between two blocks.
// 3. if-else if-else ladder    — Checks multiple conditions in sequence.
// 4. Nested if statement       — An if statement inside another if statement.
// 5. switch statement          — Selects a block based on matching values.

// 1. if statement:
// Meaning: Executes the code only when the condition is true.

// let age = 20;

// if (age >= 18) {
//     console.log("Eligible to vote");
// }

// 2. if-else statement:
// Meaning: Executes one block if the condition is true; otherwise, executes the else block.

// let number = 7;

// if (number % 2 == 0) {
//     console.log("Even number");
// } else {
//     console.log("Odd number");
// }

// 3. if-else if-else ladder:
// Meaning: Used to check multiple conditions one by one. When a condition is true, its block executes.

// let mark = 75;

// if (mark >= 90) {
//     console.log("Grade A");
// }
// else if (mark >= 70) {
//     console.log("Grade B");
// }
// else if (mark >= 50) {
//     console.log("Grade C");
// }
// else {
//     console.log("Fail");
// }

// 4. Nested if statement:
// Meaning: An if statement written inside another if statement.

// let age = 20;
// let hasID = true;

// if (age >= 18) {
//     if (hasID == true) {
//         console.log("You can enter");
//     }else{
//         console.log("Bring your ID")
//     }
// }else{
//         console.log("Not Eligible to vote")
// }

// 5. switch statement:
// Meaning: Selects a block of code based on the matching value of an expression.

// let day = 2;

// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     default:
//         console.log("Invalid day");
// }



// Looping

// 1. for-loop
// 2. while-loop
// 2. do-while

// 1. for-loop:
// Syntax
// for (initialization; condition; increment) {
//   // code to run
// }

// for (let i = 1; i <= 5; i++) {
//   console.log(i);
// }

// let numbers = [10, 20, 30, 40, 50];
// let sum = 0;
// for (let i = 0; i < numbers.length; i++) {
//   sum += numbers[i];
// }
// console.log("Total sum:", sum);

// 2. While-loop:
// Syntax
// while (condition) {
//   // code to run
// }

// let count = 1;
// while (count <= 5) {
//   console.log("Count:", count);
//   count++;
// }

// 3. do-while:
// Syntax
// do {
//   // code to run
// } while (condition);

// let num = 1;
// do {
//   console.log("Num:", num);
//   num++;
// } while (num <= 5);


// Function:

// Syntax:
// let a="Hello"
// function demo(){
//     console.log(a)
// }
// demo()

// function fun(c,d){
//     return c+d
// }
// function work1(){
//     let a=10
//     let b=20
//     console.log(fun(a,b))
// }
// work1()
// function work2(){
//     let a=50
//     let b=90
//     console.log(fun(a,b))
// }
// work2()
// function work3(){
//     let a=230
//     let b=140
//     console.log(fun(a,b))
// }
// work3()

// function greet(name){
//     return "Welcome " + name
// }
// console.log(greet("Saran"))
// greet()

// function greet(nam="Saran"){
//     return "Welcome " + nam
// }
// console.log(greet())
// greet()


// Arrow Function:

// const greet=()=>{
//     console.log("Saran")
// }
// greet()
        // or
// const greet=()=>console.log("Saran")
// greet()

// const greet=(nam="Saran")=>{
//     console.log("Welcome",nam)
// }
// greet()
        //or
// const greet=(nam="Sarannnn")=>{
//     console.log("Welcome",nam)
// }
// greet("Saran") // overright


// Closure Function:

// function counter(){
//     let count=0;
//     return function(){
//         count++
//         return count
//     }
// }
// const increment=counter()
// console.log(increment())
// console.log(increment())
// console.log(increment())


// CallBack function ::
// Passed a argument to another function and executed inside that function.
// - One function is created.
// - We pass another function as an argument.

// Eg:
// function hello(callback) {
//     console.log("Hello");

//     callback();
// }

// function welcome() {
//     console.log("Welcome to JavaScript");
// }
// hello(welcome);


// Rest Parameter ::
// Pass multiple arguments to a function and collect them into a single array.

// Syntax:
// function functionName(...parameter) {
//     // Code
// }

// Eg:
// function hello(...e) {
//     console.log(e);
// }
// hello(10, 20, 30, 40, 50);


//Strings Methods:

// let a="Hello"
// let b="World"
// let c="Hello Goog Morning"

// console.log(a.charAt(1))
// Returns character at specified index

// console.log(a.concat(b))
// Combines two strings

// console.log(a.includes("e"))
// Checks whether value exists

// console.log(a.indexOf("e"))
// Returns index position

// console.log(a.toLowerCase())
// Converts to lowercase

// console.log(a.toUpperCase())
// Converts to uppercase

// console.log(a.trim())
// Removes starting and ending spaces

// console.log(c.split(","))
// Splits string into an array

// console.log(c.slice(2,9))
// Extracts part of a string

// console.log(c.replace("Morning","Evening"))
// Replaces specified text


// ` Til Symbol use:
// let a="Saran"
// console.log(`Welcome you ${a} Hello`)


// Object Properties:

// let person={name:"saran",age:22,address:"namakkal",phone:1234567890}
// console.log(person)
// console.log(person.name)
// console.log(person.address)

// Object Method:

// let person={name:"Saran",
// greet: function(){
//     return "Hello " + this.name
// }
// }
// console.log(person.greet())

//Object iteration:

// 1.for...in:
// let person={name:"Saran",age:22}
// for(let key in person){
//     console.log(key,person[key])
// }

// 2.Object.keys():
// let person={name:"Saran",age:22}
// console.log(Object.keys(person))

// 3.Object.values():
// let person={name:"Saran",age:22}
// console.log(Object.values(person))