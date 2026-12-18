// Show an alert with an external script

// alert("I'm JavaScript!");

// Variables

// let admin, name;
// name = "John";
// admin = name;
// alert(admin);

// Data Types

// let name = "Ilya";

// alert(`hello ${1}`); // hello 1
// alert(`hello ${"name"}`); //hello name
// alert(`hello ${name}`); //hello Ilya

// Interaction

// let name = prompt("Enter your name", "Eg: Karthiga");
// alert(`The entered name is ${name}`);

// basic operators

// postfix and prefix forms

// let a = 1,
//   b = 1;

// let c = ++a; // 2
// let d = b++; // 1

// alert(a);
// alert(b);
// alert(c);
// alert(d);

// assignment result

// let a = 2;

// let x = 1 + (a *= 2);

// alert(a);
// alert(x);

// type conversions

// "" + 1 + 0; // 10
// "" - 1 + 0; // -1
// true + false; // 1
// 6 / "3"; // 2
// "2" * "3"; // 6
// 4 + 5 + "px"; // 9px
// "$" + 4 + 5; // $45
// "4" - 2; // 2
// "4px" - 2; // Nan
// "  -9  " + 5; // -9 5
// "  -9  " - 5; // -14
// null + 1; // 1
// undefined + 1; // Nan
// " \t \n" - 2; // -2

// comparisons

// 5 > 4; // true
// "apple" > "pineapple"; // false
// "2" > "12"; // false
// undefined == null; // true
// undefined === null; // false
// null == "\n0\n"; // false
// null === +"\n0\n"; // false

// conditional branching

// if (a string with zero)

// if ("0") {
//   alert("Hello");
// }

// the name of js

// let name = prompt("What is the official name of js?", "");

// if (name == "ECMAScript") {
//   alert("Right");
// } else {
//   alert("You don't know? “ECMAScript”!");
// }

// show the sign

// let num = prompt("Enter a number", "");
// num > 0 ? alert(1) : num < 0 ? alert(-1) : alert(0);

// rewrite if into ?

// let result = a + b < 4 ? "Below" : "Over";

// rewrite 'if..else' into '?'

// let message =
//   login == "Employee"
//     ? "Hello"
//     : login == "Director"
//       ? "Greetings"
//       : login == ""
//         ? "No login"
//         : "";

// Logical operators

// Check the range between

// if (age >= 14 && age <= 90) {
// }

// Check the range outside

// if (!(age >= 14 && age <= 90)) {
// }

// if (age < 14 || age > 90) {
// }

// Check the login

// let username = prompt("Enter Username", "");
// let password;

// if (username === "Admin") {
//   password = prompt("Enter Password", "");
//   if (password === "TheMaster") {
//     alert("Welcome!");
//   } else if (password === null || password === "") {
//     alert("Cancelled");
//   } else {
//     alert("Wrong Password");
//   }
// } else if (username === null || username === "") {
//   alert("Cancelled");
// } else {
//   alert("I don't know you.");
// }

// loops

// Output even numbers in the loop

// for (let i = 2; i <= 10; i += 2) {
//   alert(i);
// }

// Replace "for" with "while"

// for (let i = 0; i < 3; i++) {
//   alert(`number ${i}!`);
// }

// let i = 0;

// while (i < 3) {
//   alert(`number ${i}!`);
//   i++;
// }

// Repeat until the input is correct

// let num;

// do {
//   num = +prompt("Enter a number", 0);
// } while (num <= 100 && num);

// Output prime numbers

// let isprime = true;
// let n = prompt("Enter a number", 0);

// for (let i = 2; i <= n; i++) {
//   for (let j = 2; j < i; j++) {
//     if (i % j === 0) {
//       isprime = false;
//       break;
//     }
//   }
//   if (isprime) alert(i);
//   isprime = true;
// }

// Find whether a given number is prime or not.

// let n = +prompt("Enter a number to check if it is a prime or not", 0);
// let isprime = true;

// if (n <= 1) {
//   alert(`${n} is not a prime number`);
// } else {
//   for (i = 2; i <= n ** 0.5; i++) {
//     if (n % i === 0) {
//       isprime = false;
//       break;
//     }
//   }
//   if (isprime) {
//     alert(`${n} is a prime number`);
//   } else {
//     alert(`${n} is not a prime number`);
//   }
// }

// Count how many prime numbers exist between 1 and 100.

// let count = 0,
//   isprime = true;
// for (let i = 2; i <= 100; i++) {
//   for (let j = 2; j <= i ** 0.5; j++) {
//     if (i % j === 0) {
//       isprime = false;
//       break;
//     }
//   }
//   if (isprime) {
//     count += 1;
//   }
//   isprime = true;
// }
// alert(count);

// Rewrite the switch into an if

// switch (browser) {
//   case "Edge":
//     alert("You've got the Edge!");
//     break;

//   case "Chrome":
//   case "Firefox":
//   case "Safari":
//   case "Opera":
//     alert("Okay we support these browsers too");
//     break;

//   default:
//     alert("We hope that this page looks ok!");
// }

// if (browser == "Edge") {
//   alert("You've got the Edge!");
// } else if (
//   browser == "Chrome" ||
//   browser == "Firefox" ||
//   browser == "safari" ||
//   browser == "Opera"
// ) {
//   alert("Okay we support these browsers too");
// } else {
//   alert("We hope that this page looks ok!");
// }

// Rewrite if into switch

// let a = +prompt('a?', '');

// if (a == 0) {
//   alert(0);
// }
// if (a == 1) {
//   alert(1);
// }

// if (a == 2 || a == 3) {
//   alert("2,3");
// }

// let a = +prompt("a?", "");

// switch (a) {
//   case 0:
//     alert(0);
//     break;

//   case 1:
//     alert(1);
//     break;

//   case 2:
//   case 3:
//     alert("2,3");
//     break;
// }

// Rewrite the function using "?" and "||"

// function checkAge(age) {
//   if (age > 18) {
//     return true;
//   } else {
//     return confirm("Did parents allow you?");
//   }
// }

// function checkAge(age) {
//   return age > 18 ? true : confirm("Did parents allow you?");
// }

// checkAge(19);

// function checkAge(age) {
//   return age > 18 || confirm("Did parents allow you?");
// }

// checkAge(1);

// Function min(a,b)

// function min(a, b) {
//   if (a < b) return a;
//   return b;
// }

// let a = +prompt("Enter the number a", 0);
// let b = +prompt("Enter the number b", 0);

// let result = min(a, b);
// alert(result);

// function pow(x,n)

// function pow(x, n) {
//   return x ** n;
// }

// let x = +prompt("x?", 0);
// let n = +prompt("n?", 0);

// let result = pow(x, n);
// alert(result);

// Rewrite with arrow functions

// function ask(question, yes, no) {
//   if (confirm(question)) yes();
//   else no();
// }

// // ask(
// //   "Do you agree?",
// //   function() { alert("You agreed."); },
// //   function() { alert("You canceled the execution."); }
// // );

// ask(
//   "Do you agree?",
//   () => alert("You agreed."),
//   () => alert("You canceled the execution."),
// );

// Basic function practice
// Focus: Variables, data types, operators, parameters, return values.

// Addition of Two Numbers

// function add(a, b) {
//   return a + b;
// }

// let a = +prompt("Enter the first number", 0);
// let b = +prompt("Enter the second number", 0);

// let result = add(a, b);

// alert(result);

// Simple Interest

// function getSimpleInterest(p, n, r) {
//   return (p * n * r) / 100;
// }

// let p = +prompt("Enter a principal amount", 0);
// let r = +prompt("Enter interest amount in percentage", 0);
// let n = +prompt("Enter the number of years", 0);

// let result = getSimpleInterest(p, n, r);
// alert(result);

// Area of a Triangle

// function area(base, height) {
//   return (base * height) / 2;
// }

// let b = +prompt("Enter the base value of a triangle", 0);
// let h = +prompt("Enter the height value of a triangle", 0);

// let result = area(b, h);
// alert(result);

// Swap two numbers

// function swap(num1, num2) {
//   let temp = num1;
//   num1 = num2;
//   num2 = temp;
//   alert(num1 + "and" + num2);
// }

// let n1 = +prompt("Enter the first number", 0);
// let n2 = +prompt("Enter the second number", 0);

// swap(n1, n2);

// Conditional statements inside functions
// Even or Odd

// let even = function (num) {
//   if (num === null || num.trim() === "") {
//     alert("Enter a valid number");
//     return;
//   }
//   let number = +num;
//   if (isNaN(number)) {
//     alert("Enter a valid number");
//     return;
//   }
//   if (number % 2 === 0) alert(`${number} is an even number`);
//   else alert(`${number} is an odd number`);
// };

// let number = prompt("Enter a number",0);
// even(number);

// Positive, Negative or Zero

// let positive = function (num) {
//   if (num === null || num.trim() === "") {
//     alert("Enter a valid number");
//     return;
//   }
//   let temp = +num;
//   if (isNaN(temp)) {
//     alert("Enter a valid number");
//     return;
//   }
//   if (temp > 0) {
//     alert(`${temp} is positive`);
//   } else if (temp < 0) {
//     alert(`${temp} is negative`);
//   } else {
//     alert(`${temp} is zero`);
//   }
// };

// let number = prompt("Enter a number", 0);
// positive(number);

// Largest of Three Numbers

// let Largest = function (num1, num2, num3) {
//   if (
//     num1 === null ||
//     num2 === null ||
//     num3 === null ||
//     num1.trim() === "" ||
//     num2.trim() === "" ||
//     num3.trim() === ""
//   ) {
//     alert("Enter the valid numbers");
//     return;
//   }
//   let temp1 = +num1;
//   let temp2 = +num2;
//   let temp3 = +num3;

//   if (isNaN(temp1) || isNaN(temp2) || isNaN(temp3)) {
//     alert("Enter the valid numbers");
//     return;
//   }
//   if (temp1 >= temp2 && temp1 >= temp3) {
//     alert(`${num1} is the largest number`);
//   } else if (temp2 >= temp1 && temp2 >= temp3) {
//     alert(`${num2} is the largest number`);
//   } else {
//     alert(`${num3} is the largest number`);
//   }
// };

// let number1 = prompt("Enter the first number");
// let number2 = prompt("Enter the second number");
// let number3 = prompt("Enter the third number");

// Largest(number1, number2, number3);

// Voting Eligibility

// let Voting = function (age) {
//   if (age === null || age.trim() === "") {
//     alert("Enter a valid age");
//     return;
//   }
//   let temp = +age;
//   if (isNaN(temp)) {
//     alert("Enter a valid age");
//     return;
//   }
//   if (temp >= 18) {
//     alert(`${age} is eligible for voting`);
//   } else {
//     alert(`${age} is not eligible for voting`);
//   }
// };

// let input = prompt("Ener an age", 0);
// Voting(input);

// Login Validation

// let login = function (uname, pass) {
//   if (
//     uname === null ||
//     pass === null ||
//     uname.trim() === "" ||
//     pass.trim() === ""
//   ) {
//     alert("Enter Username & Password");
//     return;
//   }
//   let userName = "Root";
//   let password = "root";
//   if (uname === userName && pass === password) {
//     alert("Login success");
//   } else {
//     alert("Login Failed");
//   }
// };

// let userName = prompt("Enter the username", "xxx");
// let password = prompt("Enter the password", "xxx");

// login(userName, password);

// Function with loops
// Multiplication Table

// let mul_Table = (num) => {
//   if (num === null || num.trim() === "") {
//     alert("Enter a valid number");
//     return;
//   }
//   let temp = +num;
//   if (isNaN(temp)) {
//     alert("Enter a valid number");
//     return;
//   }
//   for (let i = 1; i <= 10; i++) {
//     alert(i * temp);
//   }
// };

// let input = prompt("Enter a number", 0);
// mul_Table(input);

// Sum of Natural Numbers

// let naturalNum = (num) => {
//   if (num === null || num.trim() === "") {
//     return;
//   }
//   let temp = +num;
//   if (!isFinite(temp) || temp % 1 !== 0 || num < 0) {
//     return;
//   }
//   let sum = 0;
//   for (let i = 1; i <= temp; i++) {
//     sum += i;
//   }
//   return sum;
// };

// let input = prompt("Enter a number", 0);
// let result = naturalNum(input);
// if (result === undefined) {
//   alert("Enter a valid number");
// } else alert(result);

// Factorial

// let factorial = (num) => {
//   if (num === null || num.trim() === "") {
//     return;
//   }
//   let temp = +num;
//   if (!isFinite(temp) || temp < 0 || temp % 1 !== 0) {
//     return;
//   }
//   let result = 1;
//   for (let i = temp; i >= 1; i--) {
//     result *= i;
//   }
//   return result;
// };

// let input = prompt("Enter a number", 0);
// let result = factorial(input);
// if (result === undefined) {
//   alert("Enter a valid number");
// } else alert(result);

// Reverse a Number

// let reverse = (num) => {
//   if (num === null || num.trim() === "") {
//     return;
//   }
//   let temp = +num;
//   if (!isFinite(temp) || temp % 1 !== 0) {
//     return;
//   }

//   let res = 0,
//     isnegative = false;
//   if (temp < 0) {
//     temp = -temp;
//     isnegative = true;
//   }
//   while (temp > 0) {
//     res = res * 10 + (temp % 10);
//     temp = Math.trunc(temp / 10);
//   }

//   return isnegative ? -res : res;
// };

// let input = prompt("Enter a number", 0);
// let output = reverse(input);
// if (output === undefined) {
//   alert("Enter a valid number");
// } else alert(output);

// Count Digits

// let countDigits = (num) => {
//   if (num === null || num.trim() === "") {
//     return;
//   }
//   let temp = +num;
//   if (!isFinite(temp) || temp % 1 !== 0) {
//     return;
//   }
//   let sum = 0;
//   if (temp < 0) {
//     temp = -temp;
//   }
//   do {
//     sum += 1;
//     temp = Math.trunc(temp / 10);
//   } while (temp > 0);
//   return sum;
// };

// let number = prompt("Enter a number", 0);
// let result = countDigits(number);
// result === undefined ? alert("Enter a valid number") : alert(result);

// Sum of Digits

// let sumOfDigits = (num) => {
//   if (num === null || num.trim() === "") {
//     return;
//   }
//   let temp = +num;
//   if (!isFinite(temp) || temp % 1 !== 0) {
//     return;
//   }

//   let sum = 0;
//   if (temp < 0) {
//     temp = -temp;
//   }
//   while (temp > 0) {
//     sum += temp % 10;
//     temp = Math.trunc(temp / 10);
//   }

//   return sum;
// };

// let input = prompt("Enter a number", 0);
// let output = sumOfDigits(input);
// if (output === undefined) {
//   alert("Enter a valid number");
// } else alert(output);

// Prime Number

// let primeNumber = (n) => {
//   if (n === null || n.trim() === "") {
//     return;
//   }
//   let temp = +n;
//   if (!isFinite(temp) || temp % 1 !== 0) {
//     return;
//   }
//   if (temp <= 1) {
//     return false;
//   }
//   for (let i = 2; i <= temp ** 0.5; i++) {
//     if (temp % i === 0) {
//       return false;
//     }
//   }
//   return true;
// };

// let input = prompt("Enter a number", 0);
// let output = primeNumber(input);
// if (output === undefined) {
//   alert("Enter a valid number");
// } else if (output) {
//   alert(`${input} is  a prime number`);
// } else {
//   alert(`${input} is not a prime number`);
// }

// Fibonacci Series

// let fibonacci = (limit) => {
//   if (limit === null || limit.trim() === "") {
//     alert("Enter a valid number");
//     return;
//   }
//   let temp = +limit;
//   if (!isFinite(temp) || temp % 1 !== 0 || temp < 1) {
//     alert("Enter a valid number");
//     return;
//   }
//   let i,
//     n1 = 0,
//     n2 = 1,
//     n3;

//   for (i = 1; i <= temp; i++) {
//     alert(n1);
//     n3 = n1 + n2;
//     n1 = n2;
//     n2 = n3;
//   }
// };

// let input = prompt("Enter a number", 0);
// fibonacci(input);

// Combining multiple concepts
// Calculator

// function calculator(num1, num2, op) {
//   if (
//     num1 === null ||
//     num2 === null ||
//     num1.trim() === "" ||
//     num2.trim() === ""
//   ) {
//     alert("Enter a valid number");
//     return;
//   }
//   let n1 = +num1,
//     n2 = +num2;
//   if (!isFinite(n1) || !isFinite(n2)) {
//     alert("Enter a valid number");
//     return;
//   }
//   switch (op) {
//     case "+":
//       return n1 + n2;
//     case "-":
//       return n1 - n2;
//     case "*":
//       return n1 * n2;
//     case "/":
//       if (n1 === 0 && n2 === 0) {
//         alert("0/0 is not a valid operation");
//         return;
//       } else if (n2 === 0) {
//         alert("Division by zero leads to infinity");
//         return;
//       }
//       return n1 / n2;
//     default:
//       alert("Enter a valid operator");
//       return;
//   }
// }

// let number1 = prompt("Enter first number", 0);
// let number2 = prompt("Enter second number", 0);
// let operator = prompt("Enter an operator to perform calculation (+/-/*//");
// let result = calculator(number1, number2, operator);
// if (result !== undefined) {
//   alert(result);
// }

// Days in a Month

// function calendar(month) {
//   let temp = +month;
//   switch (temp) {
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
//       alert("31 days");
//       break;
//     case 4:
//     case 6:
//     case 9:
//     case 11:
//       alert("30 days");
//       break;
//     case 2:
//       alert("Leap year: 29 days / Not a leap year: 28 days");
//       break;
//     default:
//       alert("Enter a valid number");
//       break;
//   }
// }

// let input = prompt("Enter a month number", 0);
// calendar(input);

// Default Username

// let userName = (input) => {
//   return (input ?? "").trim() || "Guest";
// };

// let name = prompt("Enter a username");
// let result = userName(name);
// alert(result);

// ATM Withdrawal

// function atm(balance, withdraw) {
//   if (
//     balance === null ||
//     withdraw === null ||
//     balance.trim() === "" ||
//     withdraw.trim() === ""
//   ) {
//     alert("Enter the valid amounts for withdraw and for balance");
//     return;
//   }
//   let temp_balance = +balance,
//     temp_withdraw = +withdraw;

//   if (
//     !isFinite(temp_balance) ||
//     !isFinite(temp_withdraw) ||
//     temp_balance < 0 ||
//     temp_withdraw <= 0
//   ) {
//     alert("Enter the valid amounts for withdraw and for balance");
//     return;
//   }

//   if (temp_balance < temp_withdraw) {
//     alert("U have no sufficient balance to withdraw the amount");
//     return;
//   } else {
//     alert("Withdrawal success");
//     return;
//   }
// }

// let balance = prompt("Enter the balance amount", 0);
// let withdraw = prompt("Enter the withdraw amount", 0);

// atm(balance, withdraw);
