package com.payment;

import java.util.Random;
import javax.ws.rs.Consumes;
import javax.ws.rs.POST;
import javax.ws.rs.Path;
import javax.ws.rs.Produces;
import javax.ws.rs.core.MediaType;

@Path("/api/payment")
public class PaymentResource {

    @POST
    @Path("/process")
    @Produces(MediaType.APPLICATION_JSON)
    @Consumes(MediaType.APPLICATION_JSON)
    public PaymentResponse processPayment() {
        Random rand = new Random();
        String[] statuses = {"success", "failure"};
        String status = statuses[rand.nextInt(statuses.length)];
        String transactionId = "TXN-" + rand.nextInt(1000000);
        double amount = 25 + rand.nextDouble() * 75; // Random amount between 25 and 100
        String message = status.equals("success") 
            ? "Payment completed successfully." 
            : "Payment processing failed. Please try again.";

        return new PaymentResponse(status, transactionId, amount, message);
    }
}
