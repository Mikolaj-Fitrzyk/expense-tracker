package com.expensetracker.repository.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.OffsetDateTime;

@Entity
@Table(name = "transaction")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "transaction_date", nullable = false)
    private LocalDate transactionDate;

    @Column(nullable = false)
    private BigDecimal value;

    @Column(nullable = false)
    private String currency;

    @Column(nullable = false)
    private String description;

    @Column(name = "match_key", nullable = false)
    private String matchKey;

    @Column(name = "bank_account", nullable = false)
    private String bankAccount;

    @Column(name = "created_at", insertable = false, updatable = false)
    private OffsetDateTime createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private OffsetDateTime updatedAt;

    // Relationships
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private UserAccount user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "template_id", nullable = false)
    private ImportTemplate template;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "match_id", nullable = false)
    private TransactionMatch match;

    public static Transaction newForSaving(LocalDate transactionDate, BigDecimal value, String currency,
                                           String description, String matchKey, String bankAccount,
                                           Integer userId, Integer templateId, Integer matchId) {
        var transaction = new Transaction();
        transaction.user = UserAccount.createReference(userId);
        transaction.template = ImportTemplate.createReference(templateId);
        transaction.match = TransactionMatch.createReference(matchId);
        transaction.transactionDate = transactionDate;
        transaction.value = value;
        transaction.currency = currency;
        transaction.description = description;
        transaction.matchKey = matchKey;
        transaction.bankAccount = bankAccount;

        return transaction;
    }
}