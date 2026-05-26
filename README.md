# Angular & Quarkus Payment App

This workspace contains two applications:

- **angular-app**: Angular frontend that makes payment requests
- **quarkus-payment-api**: Quarkus backend service that processes payments

## Prerequisites

- Node.js 14+ with npm
- Java 11+
- Maven 3.6+

## Running the Applications

### 1. Start the Quarkus Backend Service

```bash
cd quarkus-payment-api
mvn clean quarkus:dev
```

The service will start on `http://localhost:8080`
API endpoint: `http://localhost:8080/api/payment/process`

### 2. Start the Angular Frontend

In a new terminal:

```bash
cd angular-app
npm install
npm start
```

The app will start on `http://localhost:4200`

## How It Works

1. The Angular app has a payment form that calls the `PaymentService`
2. When a payment is initiated, the service makes a POST request to the Quarkus backend
3. The Quarkus service returns dummy payment data with random transaction IDs and amounts
4. CORS is enabled on the backend to allow requests from the Angular frontend

## Architecture

```
User (Browser)
     ↓
Angular App (localhost:4200)
     ↓
[HTTP POST /api/payment/process]
     ↓
Quarkus Payment Service (localhost:8080)
     ↓
Returns PaymentResponse {
  status: "success" | "failure"
  transactionId: "TXN-xxx"
  amount: 50.99
  message: "Payment completed successfully"
}
```
