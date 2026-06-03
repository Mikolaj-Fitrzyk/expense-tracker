package com.expensetracker.repository;

import com.expensetracker.repository.model.ImportTemplate;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TemplateRepository extends JpaRepository<ImportTemplate, Integer> {

    List<ImportTemplate> findByUserId(Integer userId);
}
