// Exercise #1: Strict and Same

// Start commenting here
console.log(Object.is(10, 20)); // ไม่จริง  
console.log(Object.is(0, -0)); // จริง
console.log(Object.is(NaN, 100)); // ไม่จริง
console.log(Object.is("one", "two")); // ไม่จริง
console.log(Object.is({ name: "John", age: 30 }, { name: "John", age: 30 })); // จริง 
console.log(Object.is(null, undefined)); // ไม่จริง

console.log(10 === 20); // ไม่จริง
console.log(10 === "10") // ไม่จริง 
console.log(3.14 !== 3.14); // ไม่จริง 
console.log("TechUp" !== "TechUp"); // ไม่จริง 
console.log(NaN === NaN); // ไม่จริง 
console.log(0 !== -0); // ไม่จริง 

let objectA = { course: "Web Developer", price: 300000 };
let objectB = { course: "Web Developer", price: 300000 };
console.log(objectA === objectB); // ไม่จริง 

// ทั้งหมดนี้เป็น false // 