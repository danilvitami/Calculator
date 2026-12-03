package com.whiteboard.deal.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.whiteboard.deal.dto.LoanOfferDto;
import com.whiteboard.deal.dto.LoanStatementRequestDto;
import com.whiteboard.deal.exception.StatementNotFoundException;
import com.whiteboard.deal.service.DealService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(DealController.class)
class DealControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private DealService dealService;

    @Test
    void createStatement_shouldReturn200AndOffers() throws Exception {
        UUID statementId = UUID.randomUUID();
        LoanStatementRequestDto request = buildRequest();

        LoanOfferDto offer = buildOffer(statementId);

        when(dealService.createStatement(any(LoanStatementRequestDto.class)))
                .thenReturn(List.of(offer));

        mockMvc.perform(post("/deal/statement")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].statementId").value(statementId.toString()))
                .andExpect(jsonPath("$[0].rate").value(11));
    }

    @Test
    void createStatement_shouldReturn400WhenRequestIsInvalid() throws Exception {
        LoanStatementRequestDto request = buildRequest();
        request.setAmount(BigDecimal.valueOf(10000));

        mockMvc.perform(post("/deal/statement")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void selectOffer_shouldReturn200() throws Exception {
        LoanOfferDto offer = buildOffer(UUID.randomUUID());

        mockMvc.perform(post("/deal/offer/select")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(offer)))
                .andExpect(status().isOk());
    }

    @Test
    void selectOffer_shouldReturn400WhenStatementIdIsMissing() throws Exception {
        LoanOfferDto offer = buildOffer(UUID.randomUUID());
        offer.setStatementId(null);

        mockMvc.perform(post("/deal/offer/select")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(offer)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void selectOffer_shouldReturn404WhenNotFound() throws Exception {
        LoanOfferDto offer = buildOffer(UUID.randomUUID());

        doThrow(new StatementNotFoundException("Not found"))
                .when(dealService).selectOffer(any(LoanOfferDto.class));

        mockMvc.perform(post("/deal/offer/select")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(offer)))
                .andExpect(status().isNotFound());
    }

    private LoanStatementRequestDto buildRequest() {
        return LoanStatementRequestDto.builder()
                .amount(BigDecimal.valueOf(100000))
                .term(12)
                .firstName("Ivan")
                .lastName("Ivanov")
                .middleName("Ivanovich")
                .email("ivan@example.com")
                .birthdate(LocalDate.of(1995, 5, 15))
                .passportSeries("1234")
                .passportNumber("567890")
                .build();
    }

    private LoanOfferDto buildOffer(UUID statementId) {
        return LoanOfferDto.builder()
                .statementId(statementId)
                .requestedAmount(BigDecimal.valueOf(100000))
                .totalAmount(BigDecimal.valueOf(105000))
                .term(12)
                .monthlyPayment(BigDecimal.valueOf(9000))
                .rate(BigDecimal.valueOf(11))
                .isInsuranceEnabled(true)
                .isSalaryClient(true)
                .build();
    }
}
