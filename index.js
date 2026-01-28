// let arr1 = [1, -2, 3, 4];
// let arr2 = [8, 3, -8, 1];
//
// alert(Math.max(...arr1, ...arr2));
//
// function showName(firstName, lastName, ...titles)
// {
//     alert( firstName + ' ' + lastName );
//
//     alert( titles[0] );
//     alert( titles[1] );
//     alert( titles.length );
// }
//
// showName("Julius", "Caesar", "Consul", "Imperator");
// let arr = [1, 2, 3];
//
// let arrCopy = [...arr];
//
//
// alert(JSON.stringify(arr) === JSON.stringify(arrCopy));
//
//
// alert(arr === arrCopy);


// arr.push(4);
// alert(arr);
// alert(arrCopy);
// let obj = {a: 1, b: 2, c: 3};
//
// let objCopy = {...obj};
//
//
// alert(JSON.stringify(obj) === JSON.stringify(objCopy));
//
// alert(obj === objCopy);
//
//
// obj.d = 4;
// alert(JSON.stringify(obj));
// alert(JSON.stringify(objCopy));
// function makeCounter() {
//     let count = 0;
//
//     return function() {
//         return count++;
//     };
// }
//
// let counter = makeCounter();
// function f() {
//     let value = 123;
//
//     return function() {
//         alert(value);
//     }
// }
//
// let g = f();
// let name = "John";
//
// function sayHi(a) {
//     console.log("Hi, " + a);
// }
//
// name = "Pete";
//
// sayHi(name);
// function makeWorker() {
//     let name = "Pete";
//
//     return function () {
//         console.log(name);
//     };
//
// }
//
// let name = "John";
// let work = makeWorker();
// work();
// function Counter() {
//     let count = 0;
//
//     this.up = function() {
//         return ++count;
//     };
//     this.down = function() {
//         return --count;
//     };
// }
//
// let counter = new Counter();
//
// console.log( counter.up() );
// console.log( counter.up() );
// console.log( counter.down() );
// let phrase = "Hello";
//
// if (true) {
//     let user = "John";
//
//     function sayHi() {
//         console.log(`${phrase}, ${user}`);
//     }
// }
//
// sayHi();
// let x = 1;
//
// function func() {
//     console.log(x);
//
//     let x = 2;
// }
//
// console.log(x);
// let arr = [1, 2, 3, 4, 5, 6, 7];
//
// console.log( arr.filter(inBetween(3, 6)) );
//
// console.log( arr.filter(inarray([1, 2, 10])) );
// function makeArmy() {
//     let shooters = [];
//
//     let i = 0;
//     while (i < 10) {
//         let shooter = function() {
//             console.log( i );
//         };
//         shooters.push(shooter);
//         i++;
//     }
//
//
//     return shooters;
// }
//
// let army = makeArmy();
//
//
// army[0]();
// army[1]();
// army[2]();
// Ways to create IIFE
//
// (function() {
//     console.log("Parentheses around the function");
// })();
//
// (function() {
//     console.log("Parentheses around the whole thing");
// }());
//
// !function() {
//     console.log("Bitwise NOT operator starts the expression");
// }();
//
// +function() {
//     console.log("Unary plus starts the expression");
// }();
// function myFunction(x, y, z) {}
// const args = [0, 1, 2];
// myFunction(...args);
// const arr = [1, 2, 3];
// const arr2 = [...arr];
//
// arr2.push(4);
// const obj1 = { foo: "bar", x: 42 };
// const obj2 = { foo: "baz", y: 13 };
// const merge = (...objects) => ({ ...objects });
//
// const mergedObj1 = merge(obj1, obj2);
// const mergedObj2 = merge({}, obj1, obj2);
// const objectAssign = Object.assign(
//     {
//         set foo(val) {
//             console.log(val);
//         },
//     },
//     { foo: 1 },
// );
// // Logs "1"; objectAssign.foo is still the original setter
//
// const spread = {
//     set foo(val) {
//         console.log(val);
//     },
//     ...{ foo: 1 },
// };
// Nothing is logged; spread.foo is 1

// const obj1 = { foo: "bar", x: 42 };
//
// Object.assign(obj1, { x: 1337 });
//
// console.log(obj1); // { foo: "bar", x: 1337 }
// const isSummer = false;
// const fruits = {
//     apple: 10,
//     banana: 5,
//     ...(isSummer && { watermelon: 30 }),
// };