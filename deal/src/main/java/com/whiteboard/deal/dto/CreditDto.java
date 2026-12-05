package com.whiteboard.deal.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CreditDto {
    private BigDecimal amount;
    private Integer term;
    private BigDecimal monthlyPayment;
    private BigDecimal rate;
    private BigDecimal psk;

    @JsonProperty("isInsuranceEnabled")
    private Boolean isInsuranceEnabled;

    @JsonProperty("isSalaryClient")
    private Boolean isSalaryClient;

    private List<PaymentScheduleElementDto> paymentSchedule;
}
