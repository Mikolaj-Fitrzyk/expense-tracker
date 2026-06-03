package com.expensetracker.repository.model;

public enum CategoryType {
    // Money inflow
    INCOME,
    // Money outflow
    EXPENSE,
    // Neutral and ignored by tracker, e.g. an internal transfer
    IGNORED
}
