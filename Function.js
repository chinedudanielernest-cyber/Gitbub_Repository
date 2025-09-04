
// This is how to create a function.

 function function1() {

  console.log('Hello World'); // This is called the function body.
  console.log('You are welcome');
};

function1();  // This is how to call the function. 



//  This is an arrow function 

const  myFunction = (a, b) => {
  return a * b;
}
const result  = myFunction(10,10)
console.log(result) // The result should be 100, because 10 * 10 is 100.



 function greet(name, age)  {
  return `Hello my name is ${name} and i am  ${age} years old.`;
 }
const answer = greet('Daniel', '17')
console.log(answer)

