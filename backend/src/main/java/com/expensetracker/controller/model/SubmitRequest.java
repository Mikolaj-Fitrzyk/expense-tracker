package com.expensetracker.controller.model;

import java.util.List;

public record SubmitRequest(
    List<TransactionResponse> categorised
) {}
