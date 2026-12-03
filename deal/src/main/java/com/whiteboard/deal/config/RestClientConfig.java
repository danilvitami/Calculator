package com.whiteboard.deal.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

@Configuration
public class RestClientConfig {

    @Bean
    public RestClient calculatorRestClient(@Value("${calculator.url}") String calculatorUrl) {
        return RestClient.builder()
                .baseUrl(calculatorUrl)
                .build();
    }
}
