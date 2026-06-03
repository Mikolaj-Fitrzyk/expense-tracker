package com.expensetracker.repository;

import com.expensetracker.repository.model.TransactionMatch;
import com.expensetracker.service.model.MatchSummary;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface MatchRepository extends JpaRepository<TransactionMatch, Integer> {

    List<TransactionMatch> findByUserId(Integer userId);

    Optional<TransactionMatch> findByUserIdAndCategoryIdAndWords(Integer userId, Integer categoryId, String words);

    @Query("""
        SELECT new com.expensetracker.service.model.MatchSummary(m.id, m.words)
        FROM TransactionMatch m
        WHERE m.user.id = :userId
    """)
    List<MatchSummary> findSummariesByUserId(@Param("userId") Integer userId);
}
