package com.expensetracker.service;

import com.expensetracker.controller.exceptions.ValidationException;
import com.expensetracker.controller.model.*;
import com.expensetracker.repository.model.ImportTemplate;
import com.expensetracker.repository.model.Transaction;
import com.expensetracker.repository.model.TransactionMatch;
import com.expensetracker.repository.model.UserAccount;
import com.expensetracker.util.DateParser;
import com.opencsv.CSVReader;
import org.jetbrains.annotations.NotNull;
import org.springframework.stereotype.Service;

import java.io.InputStreamReader;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class UploadService {

    private final TemplateService templateService;
    private final TransactionService transactionService;
    private final MatchService matchService;

    public UploadService(TemplateService templateService, TransactionService transactionService, MatchService matchService) {
        this.templateService = templateService;
        this.transactionService = transactionService;
        this.matchService = matchService;
    }

    public UploadResponse handleFileUpload(@NotNull UserAccount user, @NotNull UploadRequest request) {
        try (CSVReader csvReader = new CSVReader(new InputStreamReader(request.file().getInputStream()))) {
            // Read and process the CSV file
            csvReader.readNext(); //skips header row
            List<String[]> rawData = csvReader.readAll();
            var template = templateService.findById(request.templateId());
            var matchedTransactions = new ArrayList<TransactionResponse>();
            var notMatchedTransactions = new ArrayList<TransactionResponse>();

            for (var record : rawData) {
                var matchKey = parseMatchKey(record, template, user);
                MatchResponse potentialMatch = null;
                var exactMatch = transactionService.findExactMatch(matchKey);
                if (exactMatch.isPresent()) {
                    var match = exactMatch.get().getMatch();
                    potentialMatch = new MatchResponse(match);
                } else {
                    var closestMatch = matchService.findClosestMatchFor(user, matchKey);
                    if (closestMatch.isPresent()) {
                        var match = closestMatch.get().match();
                        potentialMatch = new MatchResponse(match, closestMatch.get().confidence());
                    }
                }
                var description = parseDescription(record, template);
                var amount = parseAmount(record, template);

                var transactionResponse = new TransactionResponse(
                        null,
                        template.getId(),
                        user.getId(),
                        DateParser.parse(record[template.getDateColumn() - 1], template.getDateFormat()),
                        amount,
                        "AUD", //TODO config this somewhere
                        description,
                        description, //TODO this should be description - global exclusion, need to implement those
                        record[template.getBankAccountColumn() - 1],
                        potentialMatch
                );
                System.out.println(transactionResponse);
                if (potentialMatch != null) {
                    matchedTransactions.add(transactionResponse);
                } else {
                    notMatchedTransactions.add(transactionResponse);
                }
            }

            return new UploadResponse(matchedTransactions, notMatchedTransactions);
        } catch (Exception e) {
            System.out.println(e.getMessage());
            throw new ValidationException("bad");
        }
    }

    public List<Transaction> handleSubmit(Integer userId, @NotNull SubmitRequest request) {
        var transactionsToSave = new ArrayList<Transaction>();
        for (var submitted : request.categorised()) {
            var categoryId =  submitted.match().category().id();
            var words = submitted.match().words();
            var match = matchService.getOrCreate(userId, categoryId, words);
            var newTransaction = Transaction.newForSaving(
                    submitted.date(),
                    submitted.value(),
                    submitted.currency(),
                    submitted.description(),
                    submitted.description(),
                    submitted.bankAccount(),
                    submitted.userId(),
                    submitted.templateId(),
                    match.getId());
            transactionsToSave.add(newTransaction);
        }

        return transactionService.createMany(transactionsToSave);
    }

    private BigDecimal parseAmount(String[] data, ImportTemplate template) {
        var amount = "";
        if (template.getHasSingleAmountColumn()) {
            amount = data[template.getAmountColumn() - 1];
        } else {
            if (!data[template.getCreditColumn() - 1].isBlank()) {
                amount = data[template.getCreditColumn() - 1];
            } else {
                amount = data[template.getDebitColumn() - 1];
            }
        }

        return new BigDecimal(amount);
    }

    private String parseDescription(String[] data, ImportTemplate template) {
        return data[template.getDescriptionColumn() - 1]
                .trim()
                .replaceAll("\\s+", " ")
                .toUpperCase();
    }

    private String parseMatchKey(String[] data, ImportTemplate template, UserAccount user) {
        return parseDescription(data, template);
    }
}
