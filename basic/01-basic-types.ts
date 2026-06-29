/*
Question 1: Basic Types

You already know variables from Java/Python. In TypeScript, add explicit types
to the variables below and make the function return a formatted sentence.

Requirements:
- name must be a string
- age must be a number
- isStudent must be a boolean
- introduce should return: "My name is Madhav, I am 21 years old, student: true"
- Change the sample values if you want, but keep the types correct.
*/

const nameValue = "Madhav";
const ageValue = 21;
const isStudentValue = true;
let output : string = '';

function introduce(name: string, age: number, isStudent: boolean): string {
  output = `My name is ${nameValue}, I am ${ageValue} years old, student: ${isStudentValue}`;
  return output;
  
}

console.log(introduce(nameValue, ageValue, isStudentValue));
