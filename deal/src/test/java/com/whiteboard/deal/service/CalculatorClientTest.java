package com.whiteboard.deal.service;

import com.whiteboard.deal.dto.CreditDto;
import com.whiteboard.deal.dto.LoanOfferDto;
import com.whiteboard.deal.dto.LoanStatementRequestDto;
import com.whiteboard.deal.dto.ScoringDataDto;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.web.client.RestClient;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CalculatorClientTest {

    @Mock
    private RestClient restClient;

    @Mock
    private RestClient.RequestBodyUriSpec requestBodyUriSpec;

    @Mock
    private RestClient.RequestBodySpec requestBodySpec;

    @Mock
    private RestClient.ResponseSpec responseSpec;

    private CalculatorClient calculatorClient;

    @BeforeEach
    void setUp() {
        calculatorClient = new CalculatorClient(restClient);
        when(restClient.post()).thenReturn(requestBodyUriSpec);
        when(requestBodyUriSpec.uri(any(String.class))).thenReturn(requestBodySpec);
        when(requestBodySpec.body(any(Object.class))).thenReturn(requestBodySpec);
        when(requestBodySpec.retrieve()).thenReturn(responseSpec);
    }

    @Test
    @SuppressWarnings("unchecked")
    void getOffers_shouldReturnOffersList() {
        LoanStatementRequestDto request = LoanStatementRequestDto.builder()
                .amount(BigDecimal.valueOf(100000))
                .term(12)
                .firstName("Ivan")
                .lastName("Ivanov")
                .email("ivan@example.com")
                .birthdate(LocalDate.of(1995, 5, 15))
                .passportSeries("1234")
                .passportNumber("567890")
                .build();

        List<LoanOfferDto> expected = List.of(
                LoanOfferDto.builder().rate(BigDecimal.valueOf(15)).build()
        );
        when(responseSpec.body(any(ParameterizedTypeReference.class))).thenReturn(expected);

        List<LoanOfferDto> actual = calculatorClient.getOffers(request);

        assertNotNull(actual);
        assertEquals(1, actual.size());
        verify(requestBodyUriSpec).uri("/calculator/offers");
    }

    @Test
    void calculateCredit_shouldReturnCreditDto() {
        ScoringDataDto request = ScoringDataDto.builder()
                .amount(BigDecimal.valueOf(100000))
                .term(12)
                .build();

        CreditDto expected = CreditDto.builder()
                .rate(BigDecimal.valueOf(12))
                .psk(BigDecimal.valueOf(12.5))
                .build();
        when(responseSpec.body(CreditDto.class)).thenReturn(expected);

        CreditDto actual = calculatorClient.calculateCredit(request);

        assertNotNull(actual);
        assertEquals(BigDecimal.valueOf(12), actual.getRate());
        verify(requestBodyUriSpec).uri("/calculator/calc");
    }
}
