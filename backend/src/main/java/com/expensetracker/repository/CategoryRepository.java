package com.expensetracker.repository;

import com.expensetracker.repository.model.TransactionCategory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CategoryRepository extends JpaRepository<TransactionCategory, Integer> {

    List<TransactionCategory> findByUserId(Integer userId);
}
