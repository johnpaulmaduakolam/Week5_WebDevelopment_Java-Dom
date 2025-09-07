
/* Variable Declaration */

let username = "Johnpaul";
console.log(username);


let isRaining = true;
console.log(isRaining);

const pi = 3.142;
console.log(pi);

/* Conditional Statements */

/* Exercise 1 */

let age = 18;

if (age >= 18) {
    console.log("You are eligible to write power learning assessment test");
} else if (age < 18) {
    let diff = 18 - age;
    console.log(`You age is low. You have to wait for ${diff} years more. Thanks!`);
} else {
    console.log("Try again later");
}


/* Exercise 2 */

let score = 70;

if (score >= 70 && score <= 100) {
    console.log("You are qualified to choose your preferred specialization");
} else if (score >= 60 && score < 70) {
    console.log("You can still choose your prefered specialization, but go to your quiz to complete it to enjoy the full package.");
} else {
    console.log("You name will be drop from the current cohort. Thanks!");
}


/* Functions part 2 */

/* Exercise 1 */

function greet(fistName) {
    return `Hi, ${fistName}! welcome to power learning acedemy.`;
}
/* Calling the function */
console.log(greet("Johnpaul"));


/* Exercise 2 */

/* Function add */

function add(a, b, c) {
    return a + b + c;
}

let result = add(2, 8, 4);
console.log(result);


/* Loops part 3 */

/* For loop */

let fruits = ["Apple", "Orange","Mango", "Pineapple"];
for(let i = 0; i < fruits.length; i++){
    console.log(`Fruit ${i}: ${fruits[i]}`);
}


/* While loop */

let index = 0;
while(index < fruits.length){
    console.log(`Fruit ${index}: ${fruits[index]}`);
    index++;
}

