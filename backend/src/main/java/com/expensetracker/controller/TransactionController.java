package com.expensetracker.controller;

import com.expensetracker.controller.model.TransactionResponse;
import com.expensetracker.repository.model.Transaction;
import com.expensetracker.service.TransactionService;
import com.expensetracker.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
public class TransactionController extends BaseController {

    private static final Logger logger = LoggerFactory.getLogger(TransactionController.class);

    private final TransactionService transactionService;
    private final UserService userService;

    public TransactionController(TransactionService transactionService, UserService userService) {
        this.transactionService = transactionService;
        this.userService = userService;
    }

    @GetMapping("/transactions")
    public ResponseEntity getTransactions(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {

        //TODO user should be sourced from login tokens
        var user = userService.getFirstUser();

        // Validate that either both date parameters are provided or neither is provided
        if ((from == null && to != null) || (from != null && to == null)) {
            return ResponseEntity.badRequest().body("Both startDate and endDate must be provided together");
        }

        logger.info("[{}] Query from: {} to: {}", user.getId(), from, to);

        List<Transaction> transactions;
        if (from != null) {
            // Validate that startDate is not after endDate
            if (from.isAfter(to)) {
                return ResponseEntity.badRequest().body("startDate cannot be after endDate");
            }
            logger.info("[{}] Fetching transactions for dates from: {} to: {}", user.getId(), from, to);
            transactions = transactionService.findByDateRange(user, from, to);
        } else {
            logger.info("[{}] Fetching all trnsactions", user.getId());
            transactions = transactionService.findByUserId(user);
        }

        logger.info("[{}] Found {} transactions", user.getId(), transactions.size());

        var response = transactions
                .stream()
                .map(TransactionResponse::new)
                .toList();

        return ResponseMapper.ok(response);
    }

    @GetMapping("/transactions/{id}")
    public ResponseEntity getTransaction(@PathVariable Integer id) {
        //TODO do some user validation here
        var transaction = transactionService.findById(id);
        var response = new TransactionResponse(transaction);
        return ResponseMapper.ok(response);
    }
}

