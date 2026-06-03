package com.expensetracker.controller.model;

import com.expensetracker.repository.model.CategoryType;
import com.expensetracker.repository.model.TransactionCategory;

public record CategoryResponse(
        Integer id,
        String label,
        GroupResponse group,
        CategoryType type
) {
    public CategoryResponse(TransactionCategory category) {
        this(
            category.getId(),
            category.getName(),
            new GroupResponse(category.getGroup()),
            category.getType()
        );
    }
}
