package com.expensetracker.controller.model;

import com.expensetracker.repository.model.Transaction;
import jakarta.annotation.Nullable;

import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionResponse(
        @Nullable Integer id,
        Integer templateId,
        Integer userId,
        LocalDate date,
        BigDecimal value,
        String currency,
        String description,
        String matchKey,
        String bankAccount,
        @Nullable MatchResponse match
) {
    public TransactionResponse(Transaction transaction) {
        this(
                transaction.getId(),
                transaction.getTemplate().getId(),
                transaction.getUser().getId(),
                transaction.getTransactionDate(),
                transaction.getValue(),
                transaction.getCurrency(),
                transaction.getDescription(),
                transaction.getMatchKey(),
                transaction.getBankAccount(),
                new MatchResponse(transaction.getMatch())
        );
    }
}
