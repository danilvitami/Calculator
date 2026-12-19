package com.whiteboard.deal.controller;

import com.whiteboard.deal.dto.LoanOfferDto;
import com.whiteboard.deal.dto.LoanStatementRequestDto;
import com.whiteboard.deal.service.DealService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/deal")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "Deal", description = "API микросервиса сделок (Deal)")
public class DealController {

    private final DealService dealService;

    @Operation(
            summary = "Расчёт возможных условий кредита",
            description = "Создаёт клиента и заявку со статусом PREAPPROVAL, запрашивает 4 предложения у микросервиса Calculator"
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Список из 4 кредитных предложений от худшего к лучшему"),
            @ApiResponse(responseCode = "400", description = "Некорректные входные данные")
    })
    @PostMapping("/statement")
    public ResponseEntity<List<LoanOfferDto>> createStatement(@Valid @RequestBody LoanStatementRequestDto request) {
        log.info("POST /deal/statement: amount={}, term={}", request.getAmount(), request.getTerm());
        return ResponseEntity.ok(dealService.createStatement(request));
    }

    @Operation(
            summary = "Выбор одного из предложений",
            description = "Обновляет заявку, запрашивает полный расчёт кредита у Calculator и сохраняет кредит в БД"
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Предложение выбрано, кредит рассчитан и сохранён"),
            @ApiResponse(responseCode = "400", description = "Некорректные входные данные"),
            @ApiResponse(responseCode = "404", description = "Заявка не найдена")
    })
    @PostMapping("/offer/select")
    public ResponseEntity<Void> selectOffer(@Valid @RequestBody LoanOfferDto offer) {
        log.info("POST /deal/offer/select: statementId={}, requestedAmount={}, term={}, rate={}",
                offer.getStatementId(), offer.getRequestedAmount(), offer.getTerm(), offer.getRate());
        dealService.selectOffer(offer);
        return ResponseEntity.ok().build();
    }
}
