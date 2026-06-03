package com.expensetracker.service;

import com.expensetracker.controller.exceptions.NotFoundException;
import com.expensetracker.controller.exceptions.ValidationException;
import com.expensetracker.controller.model.Template;
import com.expensetracker.repository.TemplateRepository;
import com.expensetracker.repository.model.ImportTemplate;
import com.expensetracker.repository.model.UserAccount;
import org.jetbrains.annotations.NotNull;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;

@Service
public class TemplateService {

    private final TemplateRepository templateRepository;

    public TemplateService(TemplateRepository templateRepository) {
        this.templateRepository = templateRepository;
    }

    public ImportTemplate findById(@NotNull Integer id) {
        var oTemplate = templateRepository.findById(id);
        if (oTemplate.isEmpty()) {
            System.out.println("not found");
            throw new NotFoundException(id);
        }

        return oTemplate.get();
    }

    public List<ImportTemplate> findByUserId(@NotNull UserAccount user) {
        return templateRepository.findByUserId(user.getId());
    }

    public ImportTemplate create(@NotNull UserAccount user, @NotNull Template template) {
        validateTemplate(template);
        var newTemplate = new ImportTemplate();
        newTemplate.setUser(user);
        newTemplate.setName(template.label());
        newTemplate.setDateColumn(template.dateColumn());
        newTemplate.setDescriptionColumn(template.descriptionColumn());
        newTemplate.setBankAccountColumn(template.bankAccountColumn());
        newTemplate.setAmountColumn(template.amountColumn());
        newTemplate.setCreditColumn(template.creditColumn());
        newTemplate.setDebitColumn(template.debitColumn());
        newTemplate.setHasSingleAmountColumn(template.hasSingleAmountColumn());
        newTemplate.setDateFormat(template.dateFormat());
        newTemplate.setExcludePatterns(template.excludePatterns());

        return templateRepository.save(newTemplate);
    }

    private static void validateTemplate(@NotNull Template template) {
        Objects.requireNonNull(template, "template cannot be null");
        Objects.requireNonNull(template.label(), "template label cannot be null");
        Objects.requireNonNull(template.dateColumn(), "dateColumn cannot be null");
        Objects.requireNonNull(template.descriptionColumn(), "descriptionColumn cannot be null");
        Objects.requireNonNull(template.bankAccountColumn(), "bankAccountColumn cannot be null");
        Objects.requireNonNull(template.descriptionColumn(), "descriptionColumn cannot be null");
        Objects.requireNonNull(template.hasSingleAmountColumn(), "hasSingleAmountColumn cannot be null");
        Objects.requireNonNull(template.excludePatterns(), "excludePatterns cannot be null");
        if (template.hasSingleAmountColumn()) {
            Objects.requireNonNull(template.amountColumn(), "amountColumn cannot be null when hasSingleAmountColumn true");
            if (template.creditColumn() != null || template.debitColumn() != null) {
                throw new ValidationException("When hasSingleAmountColumn true, credit and debit columns cannot be specified");
            }
        } else {
            Objects.requireNonNull(template.debitColumn(), "debitColumn cannot be null when hasSingleAmountColumn false");
            Objects.requireNonNull(template.creditColumn(), "creditColumn cannot be null when hasSingleAmountColumn false");
            if (template.amountColumn() != null) {
                throw new ValidationException("When hasSingleAmountColumn true, amountColumn cannot be specified");
            }
        }
    }
}
