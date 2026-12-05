package com.whiteboard.deal.service;

import com.whiteboard.deal.dto.CreditDto;
import com.whiteboard.deal.dto.LoanOfferDto;
import com.whiteboard.deal.dto.LoanStatementRequestDto;
import com.whiteboard.deal.dto.ScoringDataDto;
import com.whiteboard.deal.dto.StatementStatusHistoryDto;
import com.whiteboard.deal.entity.Client;
import com.whiteboard.deal.entity.Credit;
import com.whiteboard.deal.entity.Passport;
import com.whiteboard.deal.entity.Statement;
import com.whiteboard.deal.enums.ApplicationStatus;
import com.whiteboard.deal.enums.ChangeType;
import com.whiteboard.deal.exception.StatementNotFoundException;
import com.whiteboard.deal.repository.ClientRepository;
import com.whiteboard.deal.repository.CreditRepository;
import com.whiteboard.deal.repository.StatementRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DealServiceTest {

    @Mock
    private ClientRepository clientRepository;

    @Mock
    private StatementRepository statementRepository;

    @Mock
    private CreditRepository creditRepository;

    @Mock
    private CalculatorClient calculatorClient;

    @InjectMocks
    private DealService dealService;

    private LoanStatementRequestDto requestDto;
    private UUID statementId;
    private UUID clientId;
    private Client savedClient;
    private Statement savedStatement;

    @BeforeEach
    void setUp() {
        statementId = UUID.randomUUID();
        clientId = UUID.randomUUID();

        requestDto = LoanStatementRequestDto.builder()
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

        savedClient = Client.builder()
                .clientId(clientId)
                .firstName("Ivan")
                .lastName("Ivanov")
                .middleName("Ivanovich")
                .birthDate(LocalDate.of(1995, 5, 15))
                .email("ivan@example.com")
                .passport(new Passport("1234", "567890"))
                .build();

        savedStatement = Statement.builder()
                .statementId(statementId)
                .client(savedClient)
                .status(ApplicationStatus.PREAPPROVAL)
                .creationDate(LocalDateTime.now())
                .statusHistory(new ArrayList<>(List.of(
                        StatementStatusHistoryDto.builder()
                                .status(ApplicationStatus.PREAPPROVAL)
                                .time(LocalDateTime.now().minusMinutes(5))
                                .changeType(ChangeType.AUTOMATIC)
                                .build())))
                .build();
    }

    @Test
    void createStatement_shouldSaveClientAndStatementAndReturnOffersWithStatementId() {
        when(clientRepository.save(any(Client.class))).thenReturn(savedClient);
        when(statementRepository.save(any(Statement.class))).thenReturn(savedStatement);

        List<LoanOfferDto> mockOffers = List.of(buildOffer(UUID.randomUUID()));
        when(calculatorClient.getOffers(requestDto)).thenReturn(mockOffers);

        List<LoanOfferDto> result = dealService.createStatement(requestDto);

        assertEquals(1, result.size());
        assertEquals(statementId, result.get(0).getStatementId());

        ArgumentCaptor<Client> clientCaptor = ArgumentCaptor.forClass(Client.class);
        verify(clientRepository).save(clientCaptor.capture());
        assertEquals("Ivan", clientCaptor.getValue().getFirstName());

        ArgumentCaptor<Statement> statementCaptor = ArgumentCaptor.forClass(Statement.class);
        verify(statementRepository).save(statementCaptor.capture());
        assertEquals(ApplicationStatus.PREAPPROVAL, statementCaptor.getValue().getStatus());
        assertEquals(1, statementCaptor.getValue().getStatusHistory().size());
        assertNotNull(statementCaptor.getValue().getStatusHistory().get(0).getTime());

        verify(calculatorClient, times(1)).getOffers(requestDto);
    }

    @Test
    void createStatement_shouldReturnEmptyListWhenCalculatorReturnsNull() {
        when(clientRepository.save(any(Client.class))).thenReturn(savedClient);
        when(statementRepository.save(any(Statement.class))).thenReturn(savedStatement);
        when(calculatorClient.getOffers(requestDto)).thenReturn(null);

        List<LoanOfferDto> result = dealService.createStatement(requestDto);

        assertNotNull(result);
        assertEquals(0, result.size());
    }

    @Test
    void selectOffer_shouldSaveCreditAndSetStatusCcApproved() {
        LoanOfferDto selectedOffer = buildOffer(statementId);
        CreditDto creditDto = CreditDto.builder()
                .amount(BigDecimal.valueOf(100000))
                .term(12)
                .monthlyPayment(BigDecimal.valueOf(9000))
                .rate(BigDecimal.valueOf(11))
                .psk(BigDecimal.valueOf(12))
                .isInsuranceEnabled(true)
                .isSalaryClient(true)
                .build();
        Credit savedCredit = Credit.builder()
                .creditId(UUID.randomUUID())
                .amount(creditDto.getAmount())
                .term(creditDto.getTerm())
                .build();

        when(statementRepository.findById(statementId)).thenReturn(Optional.of(savedStatement));
        when(calculatorClient.calculateCredit(any(ScoringDataDto.class))).thenReturn(creditDto);
        when(creditRepository.save(any(Credit.class))).thenReturn(savedCredit);

        dealService.selectOffer(selectedOffer);

        assertEquals(ApplicationStatus.CC_APPROVED, savedStatement.getStatus());
        assertEquals(selectedOffer, savedStatement.getAppliedOffer());
        assertEquals(savedCredit, savedStatement.getCredit());
        verify(creditRepository).save(any(Credit.class));
        verify(statementRepository, times(2)).save(any(Statement.class));
    }

    @Test
    void selectOffer_shouldThrowWhenStatementNotFound() {
        LoanOfferDto selectedOffer = buildOffer(statementId);

        when(statementRepository.findById(statementId)).thenReturn(Optional.empty());

        assertThrows(StatementNotFoundException.class, () -> dealService.selectOffer(selectedOffer));
        verify(calculatorClient, never()).calculateCredit(any(ScoringDataDto.class));
    }

    @Test
    void selectOffer_shouldThrowWhenCalculatorReturnsNullCredit() {
        LoanOfferDto selectedOffer = buildOffer(statementId);

        when(statementRepository.findById(statementId)).thenReturn(Optional.of(savedStatement));
        when(calculatorClient.calculateCredit(any(ScoringDataDto.class))).thenReturn(null);

        assertThrows(IllegalStateException.class, () -> dealService.selectOffer(selectedOffer));
        verify(creditRepository, never()).save(any(Credit.class));
    }

    private LoanOfferDto buildOffer(UUID offerStatementId) {
        return LoanOfferDto.builder()
                .statementId(offerStatementId)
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
