/*
Question 7: Generics

Write a generic function that returns the first item of an array.

Requirements:
- Function name: firstItem
- It should work with number[], string[], and arrays of objects
- If the array is empty, return undefined
- Use a generic type parameter

Examples:
firstItem([1, 2, 3]) should return 1
firstItem(["a", "b"]) should return "a"
*/

function firstItem(items: unknown[]): unknown {
  // Replace unknown with a generic type and write your code here
  return items[0];
}

console.log(firstItem([1, 2, 3]));
console.log(firstItem(["a", "b"]));
