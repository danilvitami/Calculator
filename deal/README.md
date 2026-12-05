# Deal (MVP Level 2)

Микросервис заявок на кредит: клиент, заявка, офферы из `calculator`, выбор оффера и расчёт кредита.

## Требования

- JDK 21, PostgreSQL
- `calculator` запущен на `http://localhost:8000`

## База и запуск

Создайте базу `deal_db`. Схему создаст Liquibase.

```bash
cd deal
DEAL_DB_PASSWORD=<пароль> JAVA_HOME=$(/usr/libexec/java_home -v 21) ./mvnw spring-boot:run
```

Подключение к БД переопределяется через `DEAL_DB_URL`, `DEAL_DB_USERNAME`, `DEAL_DB_PASSWORD`.

## API

- `POST /deal/statement` — клиент + заявка `PREAPPROVAL`, 4 оффера от `calculator`
- `POST /deal/offer/select` — `APPROVED` → расчёт → `CC_APPROVED`

Swagger: `http://localhost:8081/swagger-ui/index.html`

## Тесты

```bash
JAVA_HOME=$(/usr/libexec/java_home -v 21) ./mvnw test
```
