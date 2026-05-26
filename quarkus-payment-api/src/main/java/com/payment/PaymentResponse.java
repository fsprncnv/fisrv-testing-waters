package com.payment;

import java.util.UUID;
import java.util.Random;

public class PaymentResponse {
    public String status;
    public String transactionId;
    public double amount;
    public String message;

    public PaymentResponse(String status, String transactionId, double amount, String message) {
        this.status = status;
        this.transactionId = transactionId;
        this.amount = amount;
        this.message = message;
    }
}
