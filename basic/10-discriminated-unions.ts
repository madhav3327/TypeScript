/*
Question 10: Discriminated Unions

Model payment results using TypeScript's discriminated unions.

Requirements:
- Define a PaymentResult type with two possible shapes:
  1. Success: { status: "success"; transactionId: string; amount: number }
  2. Failure: { status: "failure"; errorCode: string; message: string }
- handlePaymentResult should:
  - return "Payment <transactionId> completed for $<amount>" for success
  - return "Payment failed: <errorCode> - <message>" for failure
- Use narrowing based on the status field
*/

// Define your PaymentResult type here

function handlePaymentResult(result: unknown): string {
  // Replace unknown with your PaymentResult type and write your code here
  return "";
}

console.log(
  handlePaymentResult({
    status: "success",
    transactionId: "TXN123",
    amount: 250,
  })
);
