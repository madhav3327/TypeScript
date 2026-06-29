/*
Question 3: Object Types

Define a type alias named Book and use it in the function below.

Requirements:
- Book should have title: string, author: string, pages: number
- describeBook should return:
  "<title> by <author> has <pages> pages"

Example:
describeBook({ title: "Clean Code", author: "Robert Martin", pages: 464 })
*/

// Define your Book type here
type Book={
  title:string;
  author:string;
  pages:number;

}

function describeBook(book: Book): string {
  let output = `${book.title} by ${book.author} has ${book.pages} pages`;
  return output;
}

console.log(
  describeBook({ title: "Clean Code", author: "Robert Martin", pages: 464 })
);
