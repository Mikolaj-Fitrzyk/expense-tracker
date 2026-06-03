package com.expensetracker.controller.model;

import com.expensetracker.repository.model.ImportTemplate;
import jakarta.annotation.Nullable;

import java.util.List;

/**
 * Used for GET, POST and UPDATE
 */
public record Template(
        @Nullable Integer id,
        String label,
        Integer dateColumn,
        Integer descriptionColumn,
        Integer bankAccountColumn,
        @Nullable Integer amountColumn,
        @Nullable Integer creditColumn,
        @Nullable Integer debitColumn,
        Boolean hasSingleAmountColumn,
        String dateFormat,
        List<String> excludePatterns
) {
    public Template(ImportTemplate template) {
        this(
            template.getId(),
            template.getName(),
            template.getDateColumn(),
            template.getDescriptionColumn(),
            template.getBankAccountColumn(),
            template.getAmountColumn(),
            template.getCreditColumn(),
            template.getDebitColumn(),
            template.getHasSingleAmountColumn(),
            template.getDateFormat(),
            template.getExcludePatterns()
        );
    }
}
