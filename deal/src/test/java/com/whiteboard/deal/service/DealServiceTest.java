package com.whiteboard.deal.service;

import com.whiteboard.deal.dto.CreditDto;
import com.whiteboard.deal.dto.LoanOfferDto;
import com.whiteboard.deal.dto.LoanStatementRequestDto;
import com.whiteboard.deal.dto.PaymentScheduleElementDto;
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
                .passport(new PassportDto("1234", "567890"))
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

        List<LoanOfferDto> mockOffers = List.of(
                buildOffer(UUID.randomUUID(), false, false, 15),
                buildOffer(UUID.randomUUID(), true, true, 11)
        );
        when(calculatorClient.getOffers(requestDto)).thenReturn(mockOffers);

        List<LoanOfferDto> result = dealService.createStatement(requestDto);

        assertEquals(2, result.size());
        result.forEach(offer -> assertEquals(statementId, offer.getStatementId()));

        ArgumentCaptor<Client> clientCaptor = ArgumentCaptor.forClass(Client.class);
        verify(clientRepository).save(clientCaptor.capture());
        Client clientToSave = clientCaptor.getValue();
        assertEquals("Ivan", clientToSave.getFirstName());
        assertEquals("Ivanov", clientToSave.getLastName());
        assertEquals("Ivanovich", clientToSave.getMiddleName());
        assertEquals("ivan@example.com", clientToSave.getEmail());
        assertEquals(LocalDate.of(1995, 5, 15), clientToSave.getBirthDate());
        assertEquals("1234", clientToSave.getPassport().getSeries());
        assertEquals("567890", clientToSave.getPassport().getNumber());

        ArgumentCaptor<Statement> statementCaptor = ArgumentCaptor.forClass(Statement.class);
        verify(statementRepository).save(statementCaptor.capture());
        Statement statementToSave = statementCaptor.getValue();
        assertEquals(ApplicationStatus.PREAPPROVAL, statementToSave.getStatus());
        assertNotNull(statementToSave.getCreationDate());
        assertEquals(1, statementToSave.getStatusHistory().size());
        assertEquals(ApplicationStatus.PREAPPROVAL, statementToSave.getStatusHistory().get(0).getStatus());
        assertEquals(ChangeType.AUTOMATIC, statementToSave.getStatusHistory().get(0).getChangeType());
        assertNotNull(statementToSave.getStatusHistory().get(0).getTime());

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
    void selectOffer_shouldUpdateStatementAndSaveCredit() {
        LoanOfferDto selectedOffer = buildOffer(statementId, true, true, 11);
        CreditDto creditDto = buildCreditDto();
        Credit savedCredit = Credit.builder()
                .creditId(UUID.randomUUID())
                .amount(creditDto.getAmount())
                .term(creditDto.getTerm())
                .build();

        List<ApplicationStatus> statusesAtSave = new ArrayList<>();
        List<Integer> historySizesAtSave = new ArrayList<>();

        when(statementRepository.findById(statementId)).thenReturn(Optional.of(savedStatement));
        when(calculatorClient.calculateCredit(any(ScoringDataDto.class))).thenReturn(creditDto);
        when(creditRepository.save(any(Credit.class))).thenReturn(savedCredit);
        when(statementRepository.save(any(Statement.class))).thenAnswer(invocation -> {
            Statement statement = invocation.getArgument(0);
            statusesAtSave.add(statement.getStatus());
            historySizesAtSave.add(statement.getStatusHistory().size());
            return savedStatement;
        });

        dealService.selectOffer(selectedOffer);

        assertEquals(List.of(ApplicationStatus.APPROVED, ApplicationStatus.CC_APPROVED), statusesAtSave);
        assertEquals(List.of(2, 3), historySizesAtSave);

        ArgumentCaptor<ScoringDataDto> scoringCaptor = ArgumentCaptor.forClass(ScoringDataDto.class);
        verify(calculatorClient).calculateCredit(scoringCaptor.capture());
        ScoringDataDto scoringData = scoringCaptor.getValue();
        assertEquals(selectedOffer.getRequestedAmount(), scoringData.getAmount());
        assertEquals(selectedOffer.getTerm(), scoringData.getTerm());
        assertEquals("Ivan", scoringData.getFirstName());
        assertEquals("Ivanov", scoringData.getLastName());
        assertEquals("Ivanovich", scoringData.getMiddleName());
        assertEquals("1234", scoringData.getPassportSeries());
        assertEquals("567890", scoringData.getPassportNumber());
        assertEquals(selectedOffer.getIsInsuranceEnabled(), scoringData.getIsInsuranceEnabled());
        assertEquals(selectedOffer.getIsSalaryClient(), scoringData.getIsSalaryClient());
        assertEquals(LocalDate.of(1995, 5, 15), scoringData.getBirthdate());

        assertEquals(ApplicationStatus.CC_APPROVED, savedStatement.getStatus());
        assertEquals(selectedOffer, savedStatement.getAppliedOffer());
        assertEquals(savedCredit, savedStatement.getCredit());
        assertEquals(3, savedStatement.getStatusHistory().size());
        assertEquals(ApplicationStatus.PREAPPROVAL, savedStatement.getStatusHistory().get(0).getStatus());
        assertEquals(ApplicationStatus.APPROVED, savedStatement.getStatusHistory().get(1).getStatus());
        assertEquals(ChangeType.MANUAL, savedStatement.getStatusHistory().get(1).getChangeType());
        assertEquals(ApplicationStatus.CC_APPROVED, savedStatement.getStatusHistory().get(2).getStatus());
        assertEquals(ChangeType.AUTOMATIC, savedStatement.getStatusHistory().get(2).getChangeType());

        verify(statementRepository, times(2)).save(any(Statement.class));
        verify(creditRepository, times(1)).save(any(Credit.class));
        verify(calculatorClient, times(1)).calculateCredit(any(ScoringDataDto.class));
    }

    @Test
    void selectOffer_shouldThrowWhenStatementNotFound() {
        LoanOfferDto selectedOffer = buildOffer(statementId, false, false, 15);

        when(statementRepository.findById(statementId)).thenReturn(Optional.empty());

        assertThrows(StatementNotFoundException.class, () -> dealService.selectOffer(selectedOffer));
        verify(calculatorClient, never()).calculateCredit(any(ScoringDataDto.class));
    }

    @Test
    void selectOffer_shouldThrowWhenCalculatorReturnsNullCredit() {
        LoanOfferDto selectedOffer = buildOffer(statementId, true, true, 11);

        when(statementRepository.findById(statementId)).thenReturn(Optional.of(savedStatement));
        when(calculatorClient.calculateCredit(any(ScoringDataDto.class))).thenReturn(null);

        assertThrows(IllegalStateException.class, () -> dealService.selectOffer(selectedOffer));
        verify(creditRepository, never()).save(any(Credit.class));
    }

    private LoanOfferDto buildOffer(UUID offerStatementId, boolean insurance, boolean salary, int rate) {
        return LoanOfferDto.builder()
                .statementId(offerStatementId)
                .requestedAmount(BigDecimal.valueOf(100000))
                .totalAmount(BigDecimal.valueOf(insurance ? 200000 : 100000))
                .term(12)
                .monthlyPayment(BigDecimal.valueOf(9000))
                .rate(BigDecimal.valueOf(rate))
                .isInsuranceEnabled(insurance)
                .isSalaryClient(salary)
                .build();
    }

    private CreditDto buildCreditDto() {
        return CreditDto.builder()
                .amount(BigDecimal.valueOf(200000))
                .term(12)
                .monthlyPayment(BigDecimal.valueOf(17676.33))
                .rate(BigDecimal.valueOf(11))
                .psk(BigDecimal.valueOf(112.12))
                .isInsuranceEnabled(true)
                .isSalaryClient(true)
                .paymentSchedule(List.of(PaymentScheduleElementDto.builder()
                        .number(1)
                        .date(LocalDate.now().plusMonths(1))
                        .totalPayment(BigDecimal.valueOf(17676.33))
                        .interestPayment(BigDecimal.valueOf(1833.33))
                        .debtPayment(BigDecimal.valueOf(15843.00))
                        .remainingDebt(BigDecimal.valueOf(184157.00))
                        .build()))
                .build();
    }
}
