package com.whiteboard.deal.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ScoringDataDto {
    private BigDecimal amount;
    private Integer term;
    private String firstName;
    private String lastName;
    private String middleName;
    private LocalDate birthdate;
    private String passportSeries;
    private String passportNumber;

    @JsonProperty("isInsuranceEnabled")
    private Boolean isInsuranceEnabled;

    @JsonProperty("isSalaryClient")
    private Boolean isSalaryClient;
}
