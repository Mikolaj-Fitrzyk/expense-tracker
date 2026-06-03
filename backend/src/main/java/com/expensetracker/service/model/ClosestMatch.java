package com.expensetracker.service.model;

import com.expensetracker.repository.model.TransactionMatch;

public record ClosestMatch (TransactionMatch match, Integer confidence) {}
