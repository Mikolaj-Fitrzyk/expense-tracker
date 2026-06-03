package com.expensetracker.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

public class ResponseMapper {

    public static ResponseEntity<Void> ok() {
        return new ResponseEntity<>(HttpStatus.OK);
    }

    public static <T> ResponseEntity<T> ok(T content) {
        return new ResponseEntity<>(content, HttpStatus.OK);
    }

    public static ResponseEntity<String> badRequest(String message) {
        System.out.println(message);
        return new ResponseEntity<>(message, HttpStatus.BAD_REQUEST);
    }
}
