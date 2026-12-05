package com.whiteboard.deal.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LoanStatementRequestDto {
    @Schema(description = "Сумма кредита в рублях", example = "100000")
    @NotNull
    @DecimalMin("20000")
    private BigDecimal amount;

    @Schema(description = "Срок кредита в месяцах", example = "12")
    @NotNull
    @Min(6)
    @Max(120)
    private Integer term;

    @Schema(description = "Имя клиента", example = "Иван")
    @NotBlank
    @Size(min = 2, max = 30)
    @Pattern(regexp = "^[A-Za-zА-Яа-яЁё]+$", message = "Имя может содержать только буквы")
    private String firstName;

    @Schema(description = "Фамилия клиента", example = "Иванов")
    @NotBlank
    @Size(min = 2, max = 30)
    @Pattern(regexp = "^[A-Za-zА-Яа-яЁё]+$", message = "Фамилия может содержать только буквы")
    private String lastName;

    @Schema(description = "Отчество клиента", example = "Иванович")
    @NotBlank
    @Size(min = 2, max = 30)
    @Pattern(regexp = "^[A-Za-zА-Яа-яЁё]+$", message = "Отчество может содержать только буквы")
    private String middleName;

    @Schema(description = "Электронная почта", example = "ivan@example.com")
    @NotBlank
    @Email
    private String email;

    @Schema(description = "Дата рождения", example = "1995-05-15")
    @NotNull
    @Past
    private LocalDate birthdate;

    @Schema(description = "Серия паспорта", example = "1234")
    @NotBlank
    @Pattern(regexp = "\\d{4}")
    private String passportSeries;

    @Schema(description = "Номер паспорта", example = "123456")
    @NotBlank
    @Pattern(regexp = "\\d{6}")
    private String passportNumber;
}
