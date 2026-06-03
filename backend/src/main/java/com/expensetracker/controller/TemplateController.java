package com.expensetracker.controller;

import com.expensetracker.controller.model.Template;
import com.expensetracker.service.TemplateService;
import com.expensetracker.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TemplateController extends BaseController {

    private final TemplateService templateService;
    private final UserService userService;

    public TemplateController(TemplateService templateService, UserService userService) {
        this.templateService = templateService;
        this.userService = userService;
    }

    @GetMapping("/templates")
    public ResponseEntity getTemplates() {
        //TODO user should be sourced from login tokens
        var user = userService.getFirstUser();
        var templates = templateService.findByUserId(user);
        var response = templates
                .stream()
                .map(Template::new)
                .toList();

        return ResponseMapper.ok(response);
    }

    @PostMapping("/templates")
    public ResponseEntity createTemplate(@RequestBody Template template) {
        //TODO user should be sourced from login tokens
        var user = userService.getFirstUser();
        var created = templateService.create(user, template);
        var response = new Template(created);

        return ResponseMapper.ok(response);
    }
}
