/*
Question 2: Arrays and Tuples

Create a function that receives an array of marks and returns a tuple:
[average, highestMark]

Requirements:
- marks should be typed as an array of numbers
- the return type should be a tuple: [number, number]
- if the array is empty, return [0, 0]

Example:
getStats([80, 90, 100]) should return [90, 100]
*/

function getStats(marks: number[]): [number, number] {
  // Write your code here
  if (marks.length===0)
  return [0, 0];
  let total: number =0;

  for(const mark of marks){
     total = total + mark;
  }
  let maxi= Math.max(...marks);
  return [total/marks.length, maxi];
}

console.log(getStats([80, 90, 100]));
