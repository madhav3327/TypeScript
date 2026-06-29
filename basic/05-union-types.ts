/*
Question 5: Union Types

Write a function that accepts either a string or a number.

Requirements:
- If input is a string, return its uppercase version
- If input is a number, return the number doubled
- Use a union type for the parameter
- The return type should be string | number

Examples:
processInput("hello") should return "HELLO"
processInput(10) should return 20
*/

function processInput(input: string | number): string | number {
  // Write your code here
  return input;
}

console.log(processInput("hello"));
console.log(processInput(10));
