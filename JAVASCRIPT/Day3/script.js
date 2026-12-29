// Logical Operator ::
// let a=10;
// let b=5;
// let c=15;
// console.log(a>b && c<a);
// console.log(a>b || a<b);
// console.log(!(a<b));

// Bitwise Operator ::
// Decimal to Binary   ->   Machine Language - 0s and 1s

// Decimal  ->   Binary
//    5     ->   0 and 1

// 5   5%2    2    1
//     2%2    1    0
//     1%2    0    1   =  1 0 1

// Binary  ->   0101

// 3   3%2    1    1
//     1%2    0    1   =  1 1

// Binary  ->   0001

// Binary   ->   Decimal

//     8 4 2 1
//     0 0 1 1
//     0 0 2 1   +   3

// let a = 5
// let b = 3

// AND:
// Both bits must be 1
// 0 1 0 1         8 4 2 1
// 0 0 0 1         0 0 0 1
// -------         0 0 0 1    =   1
// 0 0 0 1
// console.log(a&b)

// OR:
// At least one bit must be 1
// 0 1 0 1        8 4 2 1
// 0 0 1 1        0 1 1 1
// -------        0 4 2 1     =    7
// 0 1 1 1  =  1
// console.log(a|b)

// XOR:
// Bits must be different
// console.log(a ^ b)

// NOT:
// Reverses all bits
// console.log(~a)

// Left Shift:
// Shifts bits left
// console.log(a<<b)

// Right Shift:
// Shifts bits right
// console.log(a>>b)


// Ternary Operator ::
// let age=18
// let vote = age>=18?"Allowed":"Not Allowed";
// console.log(vote)


// Type Operator ::
// Used to identify or manipulate types of variables.

// TypeOf:
// console.log(typeof "Helloo")
// let  a = 5
// console.log(typeof a)
// console.log(typeof true)
// let b;
// console.log(typeof b)
// let c = null
// console.log(c)

// InstanceOf:
// console.log([] instanceof Array)
// console.log({} instanceof Object)
// console.log(function() {} instanceof Function)

// Commom Array Methods::

// 1. push:
// let a = [20,30,40]
// let b = a.push(10)
// console.log(b);
// console.log(a);

// 2. pop:
// let a = [10,20,30,40]
// let b = a.pop(40)
// console.log(b);
// console.log(a);

// 3. shift:
// let a = [50,10,20,30,40]
// let b = a.shift(50)
// console.log(b);
// console.log(a);

// 4. unshift:
// let a = [20,30,40]
// let b = a.unshift(10)
// console.log(b);
// console.log(a);

// 5. concat:
// let a = [10,20,30,40]
// let b = [50,60,70]
// let c = a.concat(b)
// console.log(c);

// 6. slice:
// let a = [10,20,30,40]
// let b = a.slice(1,3)
// console.log(b)

// 7. splice:
// let a = [10,20,30,40]
// let b = a.splice(1,1)
// console.log(b);
// console.log(a);

// 8. indexOf:
// let a = [10,20,30,40]
// let b = a.indexOf(20)
// console.log(b);

// 9. includes:
// let a = [10,20,30,40]
// let b = a.includes(30)
// console.log(b);

// 10. join:
// let a = [10,20,30,40]
// let b = a.join("-")
// console.log(b);

// 11. reverse:
// let a = [10,20,30,40]
// let b = a.reverse()
// console.log(b);

// 12. sort:
// let a = [30,10,20,40]
// let b = a.sort()
// console.log(b);


// Search in Arrays::
// 1. indexOf
// 2. find
// 3. findIndex

// 1. indexOf
// let a = [10,20,30,40]
// let b = a.indexOf(20)
// console.log(b);

// 2. find
// let a = [10,20,30,40]
// let b = a.find(x => x > 20)
// console.log(b);

// 3. findIndex
// let a = [10,20,30,40]
// let b = a.findIndex(x => x > 15)
// console.log(b);


// Sorting in Arrays::

// 1. sort()
// let a = [30,40,10,20]
// let b = a.sort((a,b)=>a-b)
// console.log(b);


// Iteration in Arrays ::
// 1. forEach()
// 2. map()
// 3. filter()

// 1. forEach()
// let a = [10,20,30,40]
// let b = a.forEach((x)=> console.log(x)
// )

// 2. map()
// let a= [1,2,3]
// let b= a.map((x)=>x*2)
// console.log(b);

// 3. filter()
// let a = [10, 20, 30, 40];
// let b = a.filter(num => num > 20);
// console.log(b);


// Object ::
// let a = {
//         name: "saran",
//         age: 22,
//         email: "saran@gmail.com"
// }
// console.log(a.name)
// console.log(a.age)
// console.log(a.email)


// Array ::
// let b=["a","b","c",10,20,30]
// console.log(b[0])
// console.log(b[1])
// console.log(b[2])
// console.log(b[3])
// console.log(b[4])
// console.log(b[5])