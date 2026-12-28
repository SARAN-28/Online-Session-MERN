// Variable Declaration and Value Assigned:
//  1.var a=10;     Function-Scoped
//  2.let b=10;     Block-Scoped
//  3.const c=10;   Block-Scoped and Read only

// 1. var:
// - Redeclaration allowed
// - Reassignment allowed
// - Function scoped (ignores { } blocks)
// - Old style, avoid in modern code

// Varaiable name can be reused or redeclared and reassignment allowed and Function Scoped
// var c=10
// var c=20;    // redeclared, no error
// console.log(c);

// 2. let:
// - Redeclaration NOT allowed (in the same scope)
// - Reassignment allowed
// - Block scoped (stays inside { })
// - Use when the value will change

// Variable name can't be reused or redeclared but reassignment allowed and Block Scoped
// let a=10
// let b=20;
// console.log(a+b);

// 3. const:
// - Redeclaration NOT allowed
// - Reassignment NOT allowed (read only)
// - Block scoped
// - Must be given a value when declared
// - Use by default for values that should not change

// Variable name can't be reused or redeclared not reassignment allowed and Bloak Scoped read only
// const d=10;
// const e=20;
// console.log(d+e);


// 1.var:
// function demo(){
//     var a=10;
//     if(true){
//         var a=20
//         console.log(a);
//     }
//     console.log(a);
// }
// demo();

// 2.let:
// function demo(){
//     let a=10;
//     if(true){
//         let a=20
//         console.log(a);
//     }
//     console.log(a);
// }
// demo();

// 3.const:
// function demo(){
//     const a=10;
//     if(true){
//         const a=20
//         console.log(a);
//     }
//     console.log(a);
// }
// demo();


// What is a Data Type?
// A data type tells JavaScript what kind of value a variable holds.
// JavaScript is dynamically typed: you do not declare the type, JS finds it.
// let x = 10;     x is a number
// x = "Hello";    now x is a string (allowed)

// Primitive Datatypes:
// 1.String ("Hello")
// 2.Number (1,2.0)
// 3.Boolean (true,false)
// 4.Undefined (Variable declared but not assigned)
// 5.Null (No declared and assigned)

// Non Primitive Datatypes:
// 1.Object (key:value pairs)
// 2.Array (Ordered list of values)
// 3.Function (Reusable block of code)


// Operators

// 1. Arithmetic Operator:
// let a = 10
// let b = 20
// console.log(a+b)
// console.log(a-b)
// console.log(a*b)
// console.log(a/b)
// console.log(a%b)
// console.log(a++)
// console.log(++a)
// console.log(a--)
// console.log(--a)

// Assignment Operators:
// let a = 10
// let b = 20
// console.log(b+=a)
// console.log(b-=a)
// console.log(b*=a)
// console.log(b/=a)
// console.log(b%=a)

// Comparison Operator:
// let a = 10;
// let b = 10;
// console.log(a==b)
// console.log(a===b)
// console.log(a!=b)
// console.log(a!==b)
// console.log(a>b)
// console.log(a<b)
// console.log(a>=b)
// console.log(a<=b)