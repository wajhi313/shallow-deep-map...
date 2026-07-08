console.log("js running -->");

// let person = {
//     name: "Ali",
//     age: 22
// }

// let shallowPerson = { ...person };
// shallowPerson.name = "Ahmed";

// console.log(person.name);
// console.log(shallowPerson.name);

// task2

// let persons = {
//     name: "Ali",
//     address: {
//         city: "Karachi"
//     }
// };

// let shalloPerson = { ...persons };
// shalloPerson.address.city = "Lahore";
// console.log(persons.address.city);
// console.log(shalloPerson.address.city);


// Task 3

// let student = {
//     name: "Ali",
//     marks: {
//         math: 80,
//         english: 70
//     },
//     hobbies: ["Cricket", "Coding"]
// };

// let shallowCopy = {...student};

// shallowCopy.name = "Wajhi";
// shallowCopy.marks.math = "95";
// shallowCopy.hobbies.push("Football");

// console.log(student.name);
// console.log(shallowCopy.name);

// console.log(student.marks.math);
// console.log(shallowCopy.marks.math);

// console.log(student.hobbies);
// console.log(shallowCopy.hobbies);


// Deep
// task1

// let person = {
//     name: "Ali",
//     age: 22
// };

// let copyPerson = structuredClone(person);
// copyPerson.name = "Wajhi"
// console.log(copyPerson.name);
// console.log(person.name);

// TAsk 2

// let person = {
//     name: "Ali",
//     address: {
//         city: "Karachi"
//     }
// };

// let naqliPerson = structuredClone(person);

// naqliPerson.address = "Lahore";

// console.log(person);
// console.log(naqliPerson);

// Task 3

// let student = {
//     name: "Ali",
//     marks: {
//         math: 80,
//         english: 70
//     },
//     hobbies: ["Cricket", "Coding"]
// };

// let fakeStu = structuredClone(student);

// fakeStu.name = "Ahmed";
// fakeStu.marks.math = 100;
// fakeStu.hobbies.push("Football");

// console.log(student.name);
// console.log(fakeStu.name);

// console.log(student.marks.math);
// console.log(fakeStu.marks.math);

// console.log(student.hobbies);
// console.log(fakeStu.hobbies);



// let student = {
//   name: "Ali",
//   age: 20,
//   city: "Lahore"
// };  

// console.log(Object.keys(student) );


// let car = {
//   brand: "Honda",
//   model: "Civic",
//   year: 2022
// }; 

// console.log(Object.values(car));



// let mobile = {
//   company: "Samsung",
//   color: "Black"
// }; 
// console.log(Object.entries(mobile));


// let person = {
//   name: "Wajhi",
//   age: 22
// };
// console.log(Object.assign(person));


// let user = {
//   name: "Ali",
//   age: 20
// };

// let fake = Object.seal(user)

// user.age = 21;
// console.log(fake);
// user.city = "Karachi"
// console.log(fake);
 

// let employee = {
//   name: "Ahmed",
//   salary: 50000
// };

// Object.freeze(employee);

// employee.salary = 60000

// console.log(employee);

// employee.city = "Lahore";

// console.log(employee.city);


// let map = new Map();

// map.set("name", "Ali");
// map.set("age", 22);

// console.log(map);

// console.log(map.has("name"));

// map.delete("age");

// console.log(map);

// map.clear();

// console.log(map);

// // set

// let set = new Set();

// set.add("Ali");
// set.add("Ahmed");
// set.delete("Ali")

// console.log(set);

// set.clear();

// console.log(set);