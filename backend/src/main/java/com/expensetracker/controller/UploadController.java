package com.expensetracker.controller;

import com.expensetracker.controller.model.SubmitRequest;
import com.expensetracker.controller.model.TransactionResponse;
import com.expensetracker.controller.model.UploadRequest;
import com.expensetracker.repository.model.Transaction;
import com.expensetracker.service.TransactionService;
import com.expensetracker.service.UploadService;
import com.expensetracker.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class UploadController extends BaseController {

    private static final Logger logger = LoggerFactory.getLogger(UploadController.class);

    private final TransactionService transactionService;
    private final UploadService uploadService;
    private final UserService userService;

    public UploadController(TransactionService transactionService, UploadService uploadService, UserService userService) {
        this.transactionService = transactionService;
        this.uploadService = uploadService;
        this.userService = userService;
    }

    @PostMapping("/upload")
    public ResponseEntity uploadFile(@ModelAttribute UploadRequest request) {
        if (request.templateId() == null) {
            return ResponseMapper.badRequest("\"templateId\" is required");
        }

        if (request.file().isEmpty()) {
            return ResponseMapper.badRequest("File is required");
        }

        if (!request.file().getOriginalFilename().endsWith(".csv")) {
            System.out.println(request.file().getName());
            return ResponseMapper.badRequest("File must be a csv");
        }

        //TODO user should be sourced from login tokens
        var user = userService.getFirstUser();

        return ResponseMapper.ok(uploadService.handleFileUpload(user, request));
    }

    @PostMapping("/submit")
    public ResponseEntity submitTransactions(@RequestBody SubmitRequest request) {
        if (request.categorised() == null || request.categorised().isEmpty()) {
            logger.info("Empty request categorised");
            return ResponseMapper.ok();
        }

        //TODO user should be sourced from login tokens
        var user = userService.getFirstUser();
        var submittedReferences = uploadService.handleSubmit(user.getId(), request);

        var submitted = transactionService.findAllById(submittedReferences.stream().map(Transaction::getId).toList());
        var response = submitted.stream()
                .map(TransactionResponse::new)
                .toList();

        return ResponseMapper.ok(response);
    }
}
