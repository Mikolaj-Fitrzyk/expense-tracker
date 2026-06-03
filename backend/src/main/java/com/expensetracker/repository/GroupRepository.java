package com.expensetracker.repository;

import com.expensetracker.repository.model.TransactionGroup;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface GroupRepository extends JpaRepository<TransactionGroup, Integer> {

    Optional<TransactionGroup> findByUserIdAndName(Integer userId, String name);

    List<TransactionGroup> findByUserId(Integer userId);
}
