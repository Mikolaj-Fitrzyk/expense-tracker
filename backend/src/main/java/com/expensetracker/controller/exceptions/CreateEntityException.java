package com.expensetracker.controller.exceptions;

public class CreateEntityException extends RuntimeException {

    public CreateEntityException(Exception cause) {
        super(cause.getMessage(), cause);
    }

    public CreateEntityException(String message, Exception cause) {
        super(message, cause);
    }
}
