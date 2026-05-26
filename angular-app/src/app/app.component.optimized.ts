import { PaymentService } from "./payment.service";

interface DisplayPayment {
  id: string;
  status: string;
  amount: number;
  label: string;
  messageType: string;
  color: string;
  original: any;
}

const STATUS_LABELS: Record<string, string> = {
  success: "Payment Succeeded",
  failure: "Payment Failed",
};

const AMOUNT_LABELS = [
  { threshold: 1000, label: "Enterprise" },
  { threshold: 100, label: "Business" },
  { threshold: 0.01, label: "Standard" },
];

const MESSAGE_CATEGORY = {
  positive: "Positive",
  negative: "Negative",
  neutral: "Neutral",
  empty: "No message",
};

const STATUS_COLORS: Record<string, string> = {
  "Payment Succeeded": "green",
  "Payment Failed": "red",
  "Payment Status Unknown": "gray",
};

export class AppComponent {
  paymentResponse: DisplayPayment | null = null;
  secondPaymentResponse: DisplayPayment | null = null;

  constructor(private paymentService: PaymentService) {}

  initiatePayment() {
    this.paymentService.processPayment().subscribe({
      next: (response: any) => {
        this.paymentResponse = this.mapResponse(response);
      },
      error: (err: any) => {
        console.error("Payment error:", err);
      },
    });
  }

  submitAnotherPayment() {
    this.paymentService.processPayment().subscribe({
      next: (response: any) => {
        this.secondPaymentResponse = this.mapResponse(response);
      },
      error: (err: any) => {
        console.error("Second payment error:", err);
      },
    });
  }

  private mapResponse(response: any): DisplayPayment {
    const status = STATUS_LABELS[response.status] ?? "Payment Status Unknown";
    const label =
      AMOUNT_LABELS.find((item) => response.amount >= item.threshold)?.label ??
      "Free";
    const messageType = response.message?.includes("success")
      ? MESSAGE_CATEGORY.positive
      : response.message?.includes("fail")
        ? MESSAGE_CATEGORY.negative
        : response.message
          ? MESSAGE_CATEGORY.neutral
          : MESSAGE_CATEGORY.empty;
    const color = STATUS_COLORS[status] ?? "black";

    return {
      id: response.transactionId,
      status,
      amount: response.amount,
      label,
      messageType,
      color,
      original: response,
    };
  }
}
