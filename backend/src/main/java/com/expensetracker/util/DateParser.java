package com.expensetracker.util;

import com.expensetracker.controller.exceptions.ValidationException;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public class DateParser {

    public static LocalDate parse(String date, String pattern) {
        validatePattern(pattern);
        var formatter = DateTimeFormatter.ofPattern(pattern);

        return LocalDate.parse(date, formatter);
    }

    public static void validatePattern(String pattern) {
        try {
            DateTimeFormatter.ofPattern(pattern);
        } catch (Exception e) {
            throw new ValidationException(String.format("[%s] is not a valid date pattern", pattern), e);
        }
    }
}
