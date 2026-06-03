package com.expensetracker.controller;

import com.expensetracker.controller.model.CreateCategoryRequest;
import com.expensetracker.controller.model.CategoryResponse;
import com.expensetracker.controller.model.UpdateCategoryRequest;
import com.expensetracker.service.CategoryService;
import com.expensetracker.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.stream.Collectors;

@RestController
public class CategoryController extends BaseController {

    private static final Logger logger = LoggerFactory.getLogger(CategoryController.class);

    private final CategoryService categoryService;
    private final UserService userService;

    public CategoryController(CategoryService categoryService, UserService userService) {
        this.categoryService = categoryService;
        this.userService = userService;
    }

    @GetMapping("/categories")
    public ResponseEntity getCategories() {
        //TODO user should be sourced from login tokens
        var user = userService.getFirstUser();
        var categories = categoryService.findByUserId(user);
        logger.info("[{}] Found {} categories.", user.getId(), categories.size());

        var response = categories
                .stream()
                .map(CategoryResponse::new)
                .toList();

        return ResponseMapper.ok(response);
    }

    @PostMapping("/categories")
    public ResponseEntity createCategories(@RequestBody CreateCategoryRequest request) {
        if (request.groupId() == null) {
            return ResponseMapper.badRequest("Group id is required");
        }
        if (request.name() == null || request.name().isBlank()) {
            return ResponseMapper.badRequest("Category name is required");
        }
        if (request.type() == null) {
            return ResponseMapper.badRequest("Category type is required");
        }
        //TODO user should be sourced from login tokens
        var user = userService.getFirstUser();
        var created = categoryService.create(user, request.groupId(), request.name(), request.type());
        var response = new CategoryResponse(created);
        logger.info("[{}] Created new category [{}:{}]", user.getId(), created.getId(), created.getName());

        return ResponseMapper.ok(response);
    }

    @GetMapping("/categories/{id}")
    public ResponseEntity getCategory(@PathVariable Integer id) {
        //TODO do some user validation here
        var category = categoryService.findById(id);
        var response = new CategoryResponse(category);
        return ResponseMapper.ok(response);
    }

    @PatchMapping("/categories/{id}")
    public ResponseEntity updateCategory(@PathVariable Integer id, @RequestBody UpdateCategoryRequest request) {
        if (request.name() == null || request.name().isBlank()) {
            return ResponseMapper.badRequest("Category name is required");
        }
        var updated = categoryService.update(id, request.name());
        var response = new CategoryResponse(updated);

        return ResponseMapper.ok(response);
    }
}
