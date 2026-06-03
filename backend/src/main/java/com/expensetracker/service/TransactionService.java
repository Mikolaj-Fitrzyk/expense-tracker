package com.expensetracker.service;

import com.expensetracker.controller.exceptions.NotFoundException;
import com.expensetracker.repository.TransactionRepository;
import com.expensetracker.repository.model.Transaction;
import com.expensetracker.repository.model.UserAccount;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.jetbrains.annotations.NotNull;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class TransactionService {

    @PersistenceContext
    private EntityManager entityManager;

    private final TransactionRepository transactionRepository;

    public TransactionService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    public Transaction findById(Integer id) {
        return transactionRepository.findById(id).orElseThrow(() -> new NotFoundException(id));
    }

    public List<Transaction> findAllById(List<Integer> ids) {
        return transactionRepository.findAllById(ids);
    }

    public List<Transaction> findByUserId(@NotNull UserAccount user) {
        return transactionRepository.findByUserId(user.getId());
    }

    public Optional<Transaction> findExactMatch(String matchKey) {
        return transactionRepository.findByMatchKey(matchKey);
    }

    public List<Transaction> findByDateRange(@NotNull UserAccount user, @NotNull LocalDate from, @NotNull LocalDate to) {
        return transactionRepository.findByUserIdAndTransactionDateBetweenOrderByTransactionDateDesc(user.getId(), from, to);
    }

    public List<Transaction> createMany(List<Transaction> transactions) {
        var result = transactionRepository.saveAll(transactions);
        entityManager.flush();
        entityManager.clear();

        return result;
    }

}
