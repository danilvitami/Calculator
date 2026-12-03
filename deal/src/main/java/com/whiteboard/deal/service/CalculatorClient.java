package com.whiteboard.deal.service;

import com.whiteboard.deal.dto.CreditDto;
import com.whiteboard.deal.dto.LoanOfferDto;
import com.whiteboard.deal.dto.LoanStatementRequestDto;
import com.whiteboard.deal.dto.ScoringDataDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class CalculatorClient {

    private final RestClient calculatorRestClient;

    public List<LoanOfferDto> getOffers(LoanStatementRequestDto request) {
        log.info("Отправка запроса в /calculator/offers для клиента {} {}", request.getLastName(), request.getFirstName());
        List<LoanOfferDto> offers = calculatorRestClient.post()
                .uri("/calculator/offers")
                .body(request)
                .retrieve()
                .body(new ParameterizedTypeReference<>() {});
        log.info("Получено {} предложений от /calculator/offers", offers != null ? offers.size() : 0);
        return offers;
    }

    public CreditDto calculateCredit(ScoringDataDto request) {
        log.info("Отправка запроса в /calculator/calc на сумму {} сроком {} мес.", request.getAmount(), request.getTerm());
        CreditDto credit = calculatorRestClient.post()
                .uri("/calculator/calc")
                .body(request)
                .retrieve()
                .body(CreditDto.class);
        log.info("Получен расчёт кредита от /calculator/calc: ставка={}, ПСК={}",
                credit != null ? credit.getRate() : null,
                credit != null ? credit.getPsk() : null);
        return credit;
    }
}
