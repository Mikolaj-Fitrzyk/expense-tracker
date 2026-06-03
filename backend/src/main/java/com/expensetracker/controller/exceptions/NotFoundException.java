package com.expensetracker.controller.exceptions;

public class NotFoundException extends RuntimeException {

    public NotFoundException() {
        super("Entity not found");
    }

    public NotFoundException(Integer id) {
        super(String.format("Entity with id: [%d] not found", id));
    }
}
