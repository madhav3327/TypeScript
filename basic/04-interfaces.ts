/*
Question 4: Interfaces

Create an interface named User and implement the function below.

Requirements:
- User should have id: number, username: string, email: string
- email should be optional
- formatUser should return:
  "#<id> <username> (<email>)"
- If email is missing, use "no email"

Example:
formatUser({ id: 1, username: "madhav" }) should return "#1 madhav (no email)"
*/

// Define your User interface here
interface User{
  id:number;
  username:string;
  email?:string;
}

function formatUser(user: User): string {
  // Replace unknown with your User interface and write your code here
  let emailfinal:string;
  if(user.email==null){
    user.email= "no email";
  }

  
  let output = `#${user.id} ${user.username} (${user.email})`;

  return output;
}

console.log(formatUser({ id: 1, username: "madhav" ,email:"saimadhav.chary@gmail.com"}));
