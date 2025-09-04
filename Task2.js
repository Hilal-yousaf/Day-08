// Activity 3: Spread and Rest Operators

// Task 5: Use the spread operator to create a new array that includes all elements of an existing array plus additional elements, and log the new array to the console.

const myArr = [1,2,3] ;

const newArr = [...myArr ,4,5,6] ;

console.log(newArr);

console.log("");


// Task 6: Use the rest operator in a function to accept an arbitrary number of arguments, sum them, and return the result.

function sum (...number) {
    return number.reduce((acc,num) => acc + num)   

}; 

console.log('Sum of 1, 2, 3:', sum(1, 2, 3));
console.log('Sum of 10, 20, 30, 40:', sum(10, 20, 30, 40));


console.log("");

// Activity 4: Default Parameters
// Task 7: Write a function that takes two parameters and returns their product, with the second parameter having a default value of 1. Log the result of calling this function with and without the second parameter.

function returnProduct (a,b=4) {
    return  a*b
} ;

console.log(returnProduct(3)); 