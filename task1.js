// A number is odd or Even

let number = 7;
if (number %2==0){
    console.log("Even")
}else{
    console.log("Odd");
}

//Swap two numbers
let a = 10;
let b =13;

let temp =a;
a=b;
b=temp;
console.log(a,b);

//Calculate the square of numbers

let value =10;
console.log(value ** 2);

//Convert "250" into a number and add 50
let num = "250";
let result = Number(value)+50;
console.log(result);

// Pass or Fail
let mark = 35;
if(mark>=35)
{
console.log("PASS");
}else
{
console.log("FAIL");
}

//Mini DSA Challenge

let p =25;
let q = 80;
let r = 45;
if (p>q && p>r){
    console.log("Largest number is : " +p);
}
else if(q>p && q>r){
    console.log("Largest number is : " +q);
}
else{
    console.log("Largest number is :" +r);
}