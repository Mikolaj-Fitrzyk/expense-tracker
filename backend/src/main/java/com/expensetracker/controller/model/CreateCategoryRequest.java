package com.expensetracker.controller.model;

import com.expensetracker.repository.model.CategoryType;

public record CreateCategoryRequest(
        Integer groupId,
        String name,
        CategoryType type
) {}
