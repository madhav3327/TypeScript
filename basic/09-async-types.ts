/*
Question 9: Async Types

Write an async function that simulates fetching a user by id.

Requirements:
- Define a UserProfile type with id: number and name: string
- fetchUser should accept id: number
- fetchUser should return Promise<UserProfile>
- You can return fake data after a short delay using setTimeout and Promise

Example:
await fetchUser(1) should resolve to { id: 1, name: "User 1" }
*/

// Define your UserProfile type here

async function fetchUser(id: number): Promise<unknown> {
  // Replace unknown with your UserProfile type and write your code here
  return { id, name: `User ${id}` };
}

fetchUser(1).then(console.log);
