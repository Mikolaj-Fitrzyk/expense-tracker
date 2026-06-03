package com.expensetracker.controller.model;

import java.util.List;

public record UploadResponse (
    List<TransactionResponse> matched,
    List<TransactionResponse> notMatched
) {}
