package com.whiteboard.deal.exception;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClientException;

import java.nio.charset.StandardCharsets;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class GlobalExceptionHandlerTest {

    private final GlobalExceptionHandler handler = new GlobalExceptionHandler();

    @Test
    void handleNotFound_shouldReturn404() {
        ResponseEntity<Map<String, String>> response =
                handler.handleNotFound(new StatementNotFoundException("Заявка не найдена"));

        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
        assertEquals("Заявка не найдена", response.getBody().get("error"));
    }

    @Test
    void handleRestClient_shouldReturn502() {
        ResponseEntity<Map<String, String>> response =
                handler.handleRestClient(new RestClientException("connection refused"));

        assertEquals(HttpStatus.BAD_GATEWAY, response.getStatusCode());
        assertEquals("Calculator service error: connection refused", response.getBody().get("error"));
    }

    @Test
    void handleCalculatorClientError_shouldReturn400() {
        HttpClientErrorException ex = HttpClientErrorException.create(
                HttpStatus.BAD_REQUEST,
                "Bad Request",
                HttpHeaders.EMPTY,
                "Prescoring failed".getBytes(StandardCharsets.UTF_8),
                StandardCharsets.UTF_8);

        ResponseEntity<Map<String, String>> response = handler.handleCalculatorClientError(ex);

        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        assertTrue(response.getBody().get("error").contains("Prescoring failed"));
    }
}
