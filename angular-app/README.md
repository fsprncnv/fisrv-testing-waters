# My Angular Playground

This is a small Angular application designed as a test playground for interviews. The application simulates interactions with a dummy payment gateway service.

## Project Structure

```
angular-playground
├── src
│   ├── app
│   │   ├── app.component.ts       # Main component of the application
│   │   ├── app.component.html      # HTML template for the main component
│   │   ├── app.component.css       # Styles for the main component
│   │   ├── app.module.ts           # Root module of the application
│   │   ├── payment.service.ts       # Service for handling payment requests
│   │   └── models
│   │       └── payment-response.ts  # Interface for payment response structure
│   ├── assets                       # Folder for static assets
│   └── index.html                  # Main HTML file
├── angular.json                    # Angular CLI configuration
├── package.json                    # npm configuration
├── tsconfig.json                   # TypeScript configuration
└── README.md                       # Project documentation
```

## Setup Instructions

1. **Clone the repository:**

   ```
   git clone <repository-url>
   cd angular-playground
   ```

2. **Install dependencies:**

   ```
   npm install
   ```

3. **Run the application:**

   ```
   ng serve
   ```

4. **Open your browser:**
   Navigate to `http://localhost:4200` to view the application.

## Features

- Simulates payment processing through a dummy payment gateway.
- Displays payment responses in the user interface.
- Provides a simple and clean structure for easy understanding and modification.

## Usage

Click the "Process Payment" button to initiate a payment request. The application will display the response from the payment service.
