package com.whiteboard.deal.service;

import com.whiteboard.deal.dto.CreditDto;
import com.whiteboard.deal.dto.LoanOfferDto;
import com.whiteboard.deal.dto.LoanStatementRequestDto;
import com.whiteboard.deal.dto.PassportDto;
import com.whiteboard.deal.dto.ScoringDataDto;
import com.whiteboard.deal.dto.StatementStatusHistoryDto;
import com.whiteboard.deal.entity.Client;
import com.whiteboard.deal.entity.Credit;
import com.whiteboard.deal.entity.Statement;
import com.whiteboard.deal.enums.ApplicationStatus;
import com.whiteboard.deal.enums.ChangeType;
import com.whiteboard.deal.exception.StatementNotFoundException;
import com.whiteboard.deal.repository.ClientRepository;
import com.whiteboard.deal.repository.CreditRepository;
import com.whiteboard.deal.repository.StatementRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class DealService {

    private final ClientRepository clientRepository;
    private final StatementRepository statementRepository;
    private final CreditRepository creditRepository;
    private final CalculatorClient calculatorClient;

    @Transactional
    public List<LoanOfferDto> createStatement(LoanStatementRequestDto request) {
        log.info("Начало создания заявки для клиента {} {}", request.getLastName(), request.getFirstName());

        Client client = Client.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .middleName(request.getMiddleName())
                .birthDate(request.getBirthdate())
                .email(request.getEmail())
                .passport(PassportDto.builder()
                        .series(request.getPassportSeries())
                        .number(request.getPassportNumber())
                        .build())
                .build();
        client = clientRepository.save(client);
        log.info("Клиент сохранён с id={}", client.getClientId());

        List<StatementStatusHistoryDto> history = new ArrayList<>();
        history.add(StatementStatusHistoryDto.builder()
                .status(ApplicationStatus.PREAPPROVAL)
                .time(LocalDateTime.now())
                .changeType(ChangeType.AUTOMATIC)
                .build());

        Statement statement = Statement.builder()
                .client(client)
                .status(ApplicationStatus.PREAPPROVAL)
                .creationDate(LocalDateTime.now())
                .statusHistory(history)
                .build();
        statement = statementRepository.save(statement);
        log.info("Заявка создана с id={}, статус={}", statement.getStatementId(), statement.getStatus());

        List<LoanOfferDto> offers = calculatorClient.getOffers(request);
        if (offers == null) {
            log.warn("Микросервис Calculator вернул пустой список предложений для заявки id={}",
                    statement.getStatementId());
            offers = new ArrayList<>();
        }
        for (LoanOfferDto offer : offers) {
            offer.setStatementId(statement.getStatementId());
        }

        log.info("Возвращено {} предложений для заявки id={}", offers.size(), statement.getStatementId());
        return offers;
    }

    @Transactional
    public void selectOffer(LoanOfferDto offer) {
        log.info("Выбор предложения для заявки id={}", offer.getStatementId());

        Statement statement = statementRepository.findById(offer.getStatementId())
                .orElseThrow(() -> new StatementNotFoundException("Заявка не найдена: " + offer.getStatementId()));

        List<StatementStatusHistoryDto> history = statement.getStatusHistory() != null
                ? new ArrayList<>(statement.getStatusHistory())
                : new ArrayList<>();

        statement.setStatus(ApplicationStatus.APPROVED);
        history.add(StatementStatusHistoryDto.builder()
                .status(ApplicationStatus.APPROVED)
                .time(LocalDateTime.now())
                .changeType(ChangeType.MANUAL)
                .build());
        statement.setAppliedOffer(offer);
        statement.setStatusHistory(history);
        statementRepository.save(statement);
        log.info("Заявка id={} обновлена: статус={}, выбранное предложение сохранено",
                statement.getStatementId(), statement.getStatus());

        ScoringDataDto scoringData = buildScoringData(statement.getClient(), offer);
        log.info("Сформирован ScoringDataDto для заявки id={}", statement.getStatementId());

        CreditDto creditDto = calculatorClient.calculateCredit(scoringData);
        if (creditDto == null) {
            throw new IllegalStateException("Микросервис Calculator вернул пустой CreditDto");
        }

        Credit credit = Credit.builder()
                .amount(creditDto.getAmount())
                .term(creditDto.getTerm())
                .monthlyPayment(creditDto.getMonthlyPayment())
                .rate(creditDto.getRate())
                .psk(creditDto.getPsk())
                .paymentSchedule(creditDto.getPaymentSchedule())
                .insuranceEnabled(creditDto.getIsInsuranceEnabled())
                .salaryClient(creditDto.getIsSalaryClient())
                .build();
        credit = creditRepository.save(credit);
        log.info("Кредит сохранён с id={}", credit.getCreditId());

        statement.setCredit(credit);
        statement.setStatus(ApplicationStatus.CC_APPROVED);
        history.add(StatementStatusHistoryDto.builder()
                .status(ApplicationStatus.CC_APPROVED)
                .time(LocalDateTime.now())
                .changeType(ChangeType.AUTOMATIC)
                .build());
        statement.setStatusHistory(history);
        statementRepository.save(statement);
        log.info("Заявка id={} переведена в статус={}, привязан creditId={}",
                statement.getStatementId(), statement.getStatus(), credit.getCreditId());
    }

    private ScoringDataDto buildScoringData(Client client, LoanOfferDto offer) {
        return ScoringDataDto.builder()
                .amount(offer.getRequestedAmount())
                .term(offer.getTerm())
                .firstName(client.getFirstName())
                .lastName(client.getLastName())
                .middleName(client.getMiddleName())
                .birthdate(client.getBirthDate())
                .passportSeries(client.getPassport().getSeries())
                .passportNumber(client.getPassport().getNumber())
                .isInsuranceEnabled(offer.getIsInsuranceEnabled())
                .isSalaryClient(offer.getIsSalaryClient())
                .build();
    }
}
