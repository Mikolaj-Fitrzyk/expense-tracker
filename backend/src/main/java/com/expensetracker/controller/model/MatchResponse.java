package com.expensetracker.controller.model;

import com.expensetracker.repository.model.TransactionMatch;

public record MatchResponse(
        Integer id,
        CategoryResponse category,
        String words,
        Integer confidence
) {
    // Exact match
    public MatchResponse(TransactionMatch match) {
        this(
                match.getId(),
                new CategoryResponse(match.getCategory()),
                match.getWords(),
                100
        );
    }
    // Closest match
    public MatchResponse(TransactionMatch match, int confidence) {
        this(
                match.getId(),
                new CategoryResponse(match.getCategory()),
                match.getWords(),
                confidence
        );
    }
}
