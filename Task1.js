// Activity 1: Template Literals

// Task 1: Use template literals to create a string that includes variables for a person's name and age, and log the string to the console.


const name = 'Hilal';
const age = 20;
const introduction = `Hello, my name is ${name} and I am ${age} years old.`;
console.log(introduction);


// Task 2: Create a multi-line string using template literals and log it to the console.


const multiLineString = `
This is a string
that spans multiple
lines using template literals.
`;
console.log(multiLineString)

console.log("");

// Activity 2: Destructuring

// Task 3: Use array destructuring to extract the first and second elements from an array of numbers and log them to the console.

const number = [2,4,6,8,10];

const [first , second] = number ;

console.log(`First : ${first}  Second ${second}`);

console.log("");


// Task 4: Use object destructuring to extract the title and author from a book object and log them to the console.

const person = {
    
    auther : "Hilal",
    title : "Try Try again .",
    year : 2025
    
}

const {auther,title} = person

console.log(`Author : ${auther} . Title : ${title}`);

