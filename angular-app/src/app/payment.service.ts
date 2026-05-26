import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface PaymentResponse {
  status: "success" | "failure";
  transactionId: string;
  amount: number;
  message: string;
}

@Injectable({
  providedIn: "root",
})
export class PaymentService {
  private apiUrl = "http://localhost:8080/api/payment";

  constructor(private http: HttpClient) {}

  processPayment(): Observable<PaymentResponse> {
    return this.http.post<PaymentResponse>(`${this.apiUrl}/process`, {});
  }
}
