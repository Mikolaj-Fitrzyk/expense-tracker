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
import lombok.Data;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@Entity
@Table(name = "import_template")
public class ImportTemplate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;

    @Column(name = "date_column")
    private int dateColumn;

    @Column(name = "description_column")
    private int descriptionColumn;

    @Column(name = "bank_account_column")
    private int bankAccountColumn;

    @Column(name = "amount_column")
    private Integer amountColumn;

    @Column(name = "credit_column")
    private Integer creditColumn;

    @Column(name = "debit_column")
    private Integer debitColumn;

    @Column(name = "has_single_amount_column")
    private Boolean hasSingleAmountColumn;

    @Column(name = "date_format")
    private String dateFormat;

    @JdbcTypeCode(SqlTypes.ARRAY)
    @Column(name = "exclude_patterns", columnDefinition = "text[]")
    private List<String> excludePatterns = new ArrayList<>();;

    @Column(name = "created_at", insertable = false)
    private OffsetDateTime createdAt;

    @Column(name = "updated_at", insertable = false)
    private OffsetDateTime updatedAt;

    // Relationships
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private UserAccount user;

    public static ImportTemplate createReference(Integer id) {
        var reference = new ImportTemplate();
        reference.setId(id);
        return reference;
    }
}
