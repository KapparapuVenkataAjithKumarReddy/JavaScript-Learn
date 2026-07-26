// let age = "33abc" // nan
// // let age = 33 //number
// // let age = "33" // number
// let newAge = Number(age)

// // console.log(typeof newAge)
// // console.log(newAge)

// let isBoolen = "asd"
// let newB = Boolean(isBoolen)
// // console.log(typeof newB);
// // console.log(newB)

// /**operations */

// let value = 3;
// let negValue = -value;
// console.log(negValue);

// let str1 = "Hi"
// let str2 = "bye"
// let str3 = str1 + str2
// console.log(str3)

// let GC = 100
// ++GC
// console.log(GC);

//STACK
let Name = "ajith"
let Name2 = Name
Name2 = "Kumar"
console.log(Name);
console.log(Name2);

//heap
let userOne = {
    name : "aji" ,
    email : "a@gmail.com"
}

let userTwo = userOne
userTwo.email = "b@gmail.com"

console.log(userOne);
console.log(userTwo);






