package com.expensetracker.service;

import com.expensetracker.controller.exceptions.CreateEntityException;
import com.expensetracker.controller.exceptions.NotFoundException;
import com.expensetracker.repository.CategoryRepository;
import com.expensetracker.repository.model.CategoryType;
import com.expensetracker.repository.model.TransactionCategory;
import com.expensetracker.repository.model.UserAccount;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.jetbrains.annotations.NotNull;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Transactional
public class CategoryService {

    @PersistenceContext
    private EntityManager entityManager;

    private final GroupService groupService;
    private final CategoryRepository categoryRepository;

    public CategoryService(GroupService groupService, CategoryRepository categoryRepository) {
        this.groupService = groupService;
        this.categoryRepository = categoryRepository;
    }

    public TransactionCategory findById(@NotNull Integer id) {
        return categoryRepository.findById(id).orElseThrow(() -> new NotFoundException(id));
    }

    public List<TransactionCategory> findByUserId(@NotNull UserAccount user) {
        return categoryRepository.findByUserId(user.getId());
    }

    public TransactionCategory create(@NotNull UserAccount user, @NotNull Integer groupId, @NotNull String name, @NotNull CategoryType type) {
        try {
            var category = TransactionCategory.newForSaving(user, groupId, name, type);
            var saved = categoryRepository.save(category);
            entityManager.flush();
            entityManager.clear();

            return saved;
        } catch (DataIntegrityViolationException ex) {
            throw new CreateEntityException("A category with this label and group already exists for this user", ex);
        } catch (NotFoundException ex) {
            throw new CreateEntityException("Type does not exist", ex);
        }
    }

    public TransactionCategory update(@NotNull Integer id, @NotNull String updatedName) {
        var category =  categoryRepository.findById(id).orElseThrow(() -> new NotFoundException(id));
        category.setName(updatedName);

        return categoryRepository.save(category);
    }
}
