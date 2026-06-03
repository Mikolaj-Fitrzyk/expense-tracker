package com.expensetracker.controller;

import com.expensetracker.controller.model.CreateGroupRequest;
import com.expensetracker.controller.model.GroupResponse;
import com.expensetracker.controller.model.UpdateGroupRequest;
import com.expensetracker.service.GroupService;
import com.expensetracker.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.stream.Collectors;

@RestController
public class GroupController extends BaseController {

    private final GroupService groupService;
    private final UserService userService;

    public GroupController(GroupService groupService, UserService userService) {
        this.groupService = groupService;
        this.userService = userService;
    }

    @GetMapping("/groups")
    public ResponseEntity getGroups() {
        //TODO user should be sourced from login tokens
        var user = userService.getFirstUser();
        var groups = groupService.findByUserId(user);
        var response =  groups
                .stream()
                .map(GroupResponse::new)
                .toList();

        return ResponseMapper.ok(response);
    }

    @PostMapping("/groups")
    public ResponseEntity createGroup(@RequestBody CreateGroupRequest request) {
        if (request.name() == null || request.name().isBlank()) {
            return ResponseMapper.badRequest("Group name is required");
        }
        //TODO user should be sourced from login tokens
        var user = userService.getFirstUser();
        var created = groupService.create(user, request.name());

        return ResponseMapper.ok(new GroupResponse(created));
    }

    @GetMapping("/groups/{id}")
    public ResponseEntity getGroup(@PathVariable Integer id) {
        //TODO do some user validation here
        var group = groupService.findById(id);
        var response = new GroupResponse(group);

        return ResponseMapper.ok(response);
    }

    @PatchMapping("/groups/{id}")
    public ResponseEntity updateGroup(@PathVariable Integer id, @RequestBody UpdateGroupRequest request) {
        if (request.name() == null || request.name().isBlank()) {
            return ResponseMapper.badRequest("Group name is required");
        }
        //TODO do some user validation here
        var updated = groupService.update(id, request.name());
        var response = new GroupResponse(updated);

        return ResponseMapper.ok(response);
    }
}



