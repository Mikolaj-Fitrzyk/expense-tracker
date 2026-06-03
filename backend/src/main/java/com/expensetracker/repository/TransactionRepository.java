package com.expensetracker.repository;

import com.expensetracker.repository.model.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface TransactionRepository extends JpaRepository<Transaction, Integer> {

    List<Transaction> findByUserId(Integer userId);

    Optional<Transaction> findByMatchKey(String matchKey);

    List<Transaction> findByUserIdAndTransactionDateBetweenOrderByTransactionDateAsc(
            Integer userId,
            LocalDate startDate,
            LocalDate endDate
    );

    List<Transaction> findByUserIdAndTransactionDateBetweenOrderByTransactionDateDesc(
            Integer userId,
            LocalDate startDate,
            LocalDate endDate
    );
}