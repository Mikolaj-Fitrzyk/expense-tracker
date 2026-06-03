package com.expensetracker.controller.model;

import org.springframework.web.multipart.MultipartFile;

public record UploadRequest(
        Integer templateId,
        MultipartFile file
) {}
