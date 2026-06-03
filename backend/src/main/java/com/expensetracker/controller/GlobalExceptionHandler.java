package com.expensetracker.controller;

import com.expensetracker.controller.exceptions.CreateEntityException;
import com.expensetracker.controller.exceptions.NotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<Object> handleNotFoundException(NotFoundException ex) {
        System.out.println(ex.getClass().getCanonicalName());
        return new ResponseEntity<>(ex.getLocalizedMessage(), HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(CreateEntityException.class)
    public ResponseEntity<Object> handleCreateEntityException(CreateEntityException ex) {
        String message = ex.getLocalizedMessage();

        Pattern pattern = Pattern.compile("Key \\(([^)]+)\\)=\\(([^)]+)\\) already exists\\.");
        Matcher matcher = pattern.matcher(message);

        String extractedMessage;
        if (matcher.find()) {
            // Extract the matched message
            extractedMessage = matcher.group(0);
        } else {
            // Fallback to original message if no match is found
            extractedMessage = "An entity with the same unique constraints already exists.";
        }

        // Return the extracted message as the response body
        return new ResponseEntity<>(extractedMessage, HttpStatus.CONFLICT);
    }
}
