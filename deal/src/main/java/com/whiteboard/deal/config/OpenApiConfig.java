package com.whiteboard.deal.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI dealOpenAPI() {
        return new OpenAPI().info(new Info()
                .title("Микросервис Deal")
                .description("MVP Level 2. Заявки на кредит, выбор предложения и полный расчёт через микросервис Calculator.")
                .version("1.0.0"));
    }
}
