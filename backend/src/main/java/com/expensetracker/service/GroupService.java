package com.expensetracker.service;

import com.expensetracker.repository.GroupRepository;
import com.expensetracker.repository.model.TransactionGroup;
import com.expensetracker.repository.model.UserAccount;
import com.expensetracker.controller.exceptions.CreateEntityException;
import com.expensetracker.controller.exceptions.NotFoundException;
import org.jetbrains.annotations.NotNull;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GroupService {

    private final GroupRepository groupRepository;

    public GroupService(GroupRepository groupRepository) {
        this.groupRepository = groupRepository;
    }

    public TransactionGroup findById(@NotNull Integer id) {
        return groupRepository.findById(id).orElseThrow(() -> new NotFoundException(id));
    }

    public List<TransactionGroup> findByUserId(@NotNull UserAccount user) {
        return groupRepository.findByUserId(user.getId());
    }

    public TransactionGroup create(@NotNull UserAccount user, @NotNull String name) {
        try {
            var group = new TransactionGroup();
            group.setUser(user);
            group.setName(name);

            return groupRepository.save(group);
        } catch (DataIntegrityViolationException ex) {
            throw new CreateEntityException("A group with this name and type already exists for this user", ex);
        }
    }

    public TransactionGroup update(@NotNull Integer id, @NotNull String updatedName) {
        var group = groupRepository.findById(id).orElseThrow(() -> new NotFoundException(id));
        group.setName(updatedName);

        return groupRepository.save(group);
    }
}
