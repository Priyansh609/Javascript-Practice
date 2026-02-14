/*
const increaseBtn = document.getElementById("btnincrease");
const decreaseBtn = document.getElementById("btndecrease");
const resetBtn = document.getElementById("btnreset");
const label = document.getElementById("mylabel");

let count = 0;

increaseBtn.onclick = function(){
    count++;
    mylabel.textContent = count;
}

decreaseBtn.onclick = function(){
    count--;
    mylabel.textContent = count;
}

resetBtn.onclick = function(){
    count =0;
    mylabel.textContent = count;
}
const rollbtn = document.getElementById("rollbtn");
const dice = document.getElementById("dice");
 let min = 1;
 let max =6;
 let randomNum;
 rollbtn.onclick = function(){
    randomNum = Math.floor(Math.random()*max)+min
    document.getElementById("dice").textContent = randomNum;
 }
 const submitBtn = document.getElementById("submitBtn");
 const ageInput = document.getElementById("ageInput");
 const result = document.getElementById("result");
 let age ;
 submitBtn.onclick = function(){
    age = document.getElementById("ageInput").value;
    age = Number(age);
    if(age >= 18){
        result.textContent = "you are an adult"
    } else {
        result.textContent = "you are a minor"
    }
 }

 const submitBtn2 = document.getElementById("submitBtn2");
 const subscribeCheck = document.getElementById("subscribeCheck");
 const cardCheck = document.getElementById("cardCheck");
 const visa = document.getElementById("visa");
 const mastercard = document.getElementById("mastercard");
 const amex = document.getElementById("amex");
 
 submitBtn2.onclick = function(){
    if(subscribeCheck.checked){
        subscribeCheck.textContent = "You are subscribed";
    } else {
        subscribeCheck.textContent = "You are not subscribed";
    }
    if(cardCheck.checked){
        cardCheck.textContent = "You have a card";
    } else {
        cardCheck.textContent = "You don't have a card";
    }
 }

 const fullname = "Priyansh patel"
 let firstname = fullname.slice(0,fullname.indexOf(" "))
 let lastname = fullname.slice(fullname.indexOf(" "))
 console.log(firstname)
 console.log(lastname)

 let user = window.prompt("Enter your username")
 user = user.trim().charAt(0).toUpperCase() + user.trim().slice(1).toLowerCase();
 console.log(user)

 let loggedin = false;
 let username ;
 let password ;
 while(!loggedin){
    username = window.prompt("Enter your username")
    password = window.prompt("Enter your password")
    if(username == "myuser" && password =="mypass"){
        loggedin = true;
        console.log("login successful")
    }else{
        console.log("login failed")
    }
 }

let maximum = 100;
let minimum = 1;
let ans = Math.floor(Math.random()*(maximum-minimum+1)+minimum);
let guess;
let attempts = 0;
let running = true;
while(running){
    guess = window.prompt("enter the number");
    guess = Number(guess);
    attempts++;
    if(guess == ans){
        console.log("correct")
        console.log("attempts: "+attempts)
        running = false;
    }else if(guess < ans){
        console.log("too low")
    }else{
        console.log("too high")
    }
}

const textbox = document.getElementById("textbox");
const submitBtn = document.getElementById("submitBtn");
const result = document.getElementById("result");
const toC = document.getElementById("toC");
const toF = document.getElementById("toF");
function convert() {
    temp = textbox.value;
    temp = Number(temp);
    if (toC.checked) {
        result.textContent = (temp - 32) * 5 / 9 + "°C";
    } else if (toF.checked) {
        result.textContent = (temp * 9 / 5) + 32 + "°F";
    } else {
        result.textContent = "Select a unit"
    }
}

function sum(...numbers){
    let result = 0;
    for (let number of numbers){
        result += number;
    }
    return result;
}
let add = sum(1,2,3,4,5);
console.log(add);

function rollDice() {
    const numofDice = document.getElementById("numofDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    const values = [];
    const Images = [];
    for (i = 0; i < numofDice; i++) {
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
    }
    console.log(values);
    diceResult.textContent = values.join(", ");
}
function genpass(length, includeLowercase, includeUppercase, includeNumbers, includeSymbols) {
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./=-';
    let allowedchars = '';
    let password = '';

    allowedchars += includeLowercase ? lowercase : '';
    allowedchars += includeUppercase ? uppercase : '';
    allowedchars += includeNumbers ? numbers : '';
    allowedchars += includeSymbols ? symbols : '';
    for (i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedchars.length)
        password += allowedchars[randomIndex];
    }

    return password;
}


const passwordlength = 12;
const includeLowercase = false;
const includeUppercase = true;
const includeNumbers = true;
const includeSymbols = true;

let generatedpassword = genpass(passwordlength, includeLowercase, includeUppercase, includeNumbers, includeSymbols);
console.log(generatedpassword);

let numbers = [1, 2, 3, 4];
numbers.forEach(sum);
numbers.forEach(display);
function sum(element, array, index) {
    array[index] = element + 1;

}
function display(element) {
    console.log(element);
}

const person = {
    name: "Priyansh",
    age: 20,
    isMonster: true,
    hello: function () { console.log(`hi i am ${this.name}`) }
}
person.hello();

const cards = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
shuffle(cards);
console.log(cards);
function shuffle(array) {
    for (i = cards.length - 1; i > 0; i--) {
        const random = Math.floor(Math.random() * (i + 1));
        [array[i], array[random]] = [array[random], array[i]];

    }
}
const timerDisplay = document.getElementById("display");
let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;

function start() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timer = setInterval(update, 10);
        isRunning = true;

    }
}
function update() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    let hours = Math.floor(elapsedTime / 3600000);
    let minutes = Math.floor((elapsedTime % 3600000) / 60000);
    let seconds = Math.floor((elapsedTime % 60000) / 1000);
    let milliseconds = elapsedTime % 1000;
    timerDisplay.textContent = `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

function stop() {
    if (isRunning) {
        clearInterval(timer);
        elapsedTime = Date.now() - startTime;
        isRunning = false;
    }
}

function reset() {
    clearInterval(timer);
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
    timerDisplay.textContent = "0:0:0.0";
}
   
import { pi, getCircumference } from "./mathutil.js";
const circumference = getCircumference(10);
console.log(circumference);

const display = document.getElementById("display");

function append(input) {
    display.value += input;
}
function clearDisplay() {
    display.value = "";
}
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

window.append = append;
window.clearDisplay = clearDisplay;
window.calculate = calculate;

const fruits = document.getElementById("fruits");
const vegetables = document.getElementById("vegetables");
const fruitList = fruits.firstElementChild;
fruitList.style.backgroundColor = "yellow";

console.log(fruitList);
 */
const box1 = document.getElementById("box1");
const myBtn = document.getElementById("mybtn");

myBtn.addEventListener("click", event => {
    box1.style.backgroundColor = "red";
    box1.textContent = "ouch!!";
});

myBtn.addEventListener("mouseover", event => {
    box1.style.backgroundColor = "yellow";
    box1.textContent = "ouch!!";
});