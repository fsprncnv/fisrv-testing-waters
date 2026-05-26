import { PaymentService } from "./payment.service";

export class AppComponent {
  paymentResponse: any;
  secondPaymentResponse: any;
  isLoading: boolean = false;

  constructor(private paymentService: PaymentService) {}

  initiatePayment() {
    this.paymentService.processPayment().subscribe({
      next: (response) => {
        let statusText = "";
        if (response.status === "success") {
          statusText = "Payment Succeeded";
        } else if (response.status === "failure") {
          statusText = "Payment Failed";
        } else {
          statusText = "Payment Status Unknown";
        }

        let amountLabel = "";
        if (response.amount > 1000) {
          amountLabel = "Enterprise";
        } else if (response.amount > 100) {
          amountLabel = "Business";
        } else if (response.amount > 0) {
          amountLabel = "Standard";
        } else {
          amountLabel = "Free";
        }

        let messageCategory = "";
        if (response.message && response.message.indexOf("success") !== -1) {
          messageCategory = "Positive";
        } else if (
          response.message &&
          response.message.indexOf("fail") !== -1
        ) {
          messageCategory = "Negative";
        } else if (response.message && response.message.length > 0) {
          messageCategory = "Neutral";
        } else {
          messageCategory = "No message";
        }

        let displayColor = "";
        if (statusText === "Payment Succeeded") {
          displayColor = "green";
        } else if (statusText === "Payment Failed") {
          displayColor = "red";
        } else if (statusText === "Payment Status Unknown") {
          displayColor = "gray";
        } else {
          displayColor = "black";
        }

        this.paymentResponse = {
          id: response.transactionId,
          status: statusText,
          amount: response.amount,
          label: amountLabel,
          messageType: messageCategory,
          color: displayColor,
          original: response,
        };
      },
      error: (err) => {
        console.error("Payment error:", err);
      },
    });
  }


  handlePaymentResponse(response: PaymentResponse) {
    let statusText = "";
        if (response.status === "success") {
          statusText = "Payment Succeeded";
        } else if (response.status === "failure") {
          statusText = "Payment Failed";
        } else {
          statusText = "Payment Status Unknown";
        }

        statusText = response.status === "success" ? "Payment Succeeded" : response.status === "failure" ? "Payment Failed" : "Payment Status Unknown";

        let amountLabel = "";
        if (response.amount > 1000) {
          amountLabel = "Enterprise";
        } else if (response.amount > 100) {
          amountLabel = "Business";
        } else if (response.amount > 0) {
          amountLabel = "Standard";
        } else {
          amountLabel = "Free";
        }

        let messageCategory = "";
        if (response?.message && response?.message?.indexOf("success") !== -1) {
          messageCategory = "Positive";
        } else if (
          response.message &&
          response.message.indexOf("fail") !== -1
        ) {
          messageCategory = "Negative";
        } else if (response.message && response.message.length > 0) {
          messageCategory = "Neutral";
        } else {
          messageCategory = "No message";
        }

        let displayColor = "";
        if (statusText === "Payment Succeeded") {
          displayColor = "green";
        } else if (statusText === "Payment Failed") {
          displayColor = "red";
        } else if (statusText === "Payment Status Unknown") {
          displayColor = "gray";
        } else {
          displayColor = "black";
        }

        this.secondPaymentResponse = {
          id: response.transactionId,
          status: statusText,
          amount: response.amount,
          label: amountLabel,
          messageType: messageCategory,
          color: displayColor,
          original: response,
        };
  }

  submitAnotherPayment() {
    this.isLoading = true;
    this.paymentService.processPayment().subscribe({
      next: (response: any) => { 
        try{
          this.isLoading = false;
          this.handlePaymentResponse(response);
        } catch(err) {
         this.isLoading = false;
        }
      }
    });
    
  }
}
