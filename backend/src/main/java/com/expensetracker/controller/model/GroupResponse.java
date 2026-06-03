package com.expensetracker.controller.model;

import com.expensetracker.repository.model.CategoryType;
import com.expensetracker.repository.model.TransactionGroup;

public record GroupResponse(
        Integer id,
        String label
) {
    public GroupResponse(TransactionGroup group) {
        this(group.getId(), group.getName());
    }
}

