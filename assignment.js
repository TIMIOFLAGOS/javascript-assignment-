let assignment = "this is my javascript assignment";
let Greeting = assignment.toUpperCase();
console.log(Greeting);

let numberString = "42 ";
let parsedNumber = parseInt(numberString);
console.log(parsedNumber);

let fruits = ["apple"];
fruits.push("orange");
console.log(fruits);

let remove = fruits.pop();
console.log(remove);
console.log(fruits);

let greeting = "Hello";
console.log(greeting);

let age = 62;
console.log(age);

let isStudent = true;
console.log(isStudent);

console.log(typeof greeting);
console.log(typeof age);
console.log(typeof isStudent);

let x = 5;
let y = 10;
let sum = x + y;
console.log(sum);

let q = -20;
let w = 11;
let sub = q + w;
console.log(sub);

let u = 9;
let i = 6;
let multiply = u * i;
console.log(multiply);

let m = 5;
let v = 10;
let divide = m / v;
console.log(divide);

let a = 9;
let b = 4;
let c = a >= b;
console.log(c);

let isName = true;
let isSurname = false;

let confirm = isName && isSurname;

console.log(confirm);

let heightinMeters = 50;

let Centimeters = heightinMeters * 100;

console.log(Centimeters);

let t = "my house number is";
let p = 34;
let address = t + " " + p;
console.log(address);

const birthYear = 2005;

let currentYear = 2025;

let realage = currentYear - birthYear;

console.log("Your age is: " + realage);

let firstName = "adebayo";
let lastName = "Daniel";
let fullName = firstName + " " + lastName;
console.log(fullName);

let greetingMessage = "Hello " + fullName + " how are you today?";

console.log(greetingMessage);

let score1 = 85;
let score2 = 90;
let score3 = 78;
let averageScore = (score1 + score2 + score3) / 3;
console.log("Your average score is: " + averageScore);

let totalminutes = 150;
let hours = Math.floor(totalminutes / 60);
let minutes = totalminutes % 60;
console.log("Time: " + hours + " hours and " + minutes + " minutes");

let itemPrice = 700;
taxrate = 0.15;
let totalPrice = itemPrice + itemPrice * taxrate;
console.log(totalPrice);

let color = "red";
let food = "rice";
let sentence = "my favourite color is " + color + " and you love " + food;
console.log(sentence);

weightinKg = 70;
heightinMeters = 1.75;
let bmi = weightinKg / (heightinMeters * heightinMeters);
console.log("Your BMI is: " + bmi);

celsius = 25;
let fahrenheit = (celsius * 9) / 5 + 32;
console.log(fahrenheit);
