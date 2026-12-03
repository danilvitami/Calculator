# Deal (MVP Level 2)

Микросервис заявок на кредит. Сохраняет клиента и заявку в PostgreSQL, получает
предложения у микросервиса `calculator`, сохраняет выбор и полный расчёт кредита.

## Требования

- JDK 21
- PostgreSQL
- Запущенный микросервис `calculator` на `http://localhost:8000`

## База данных

Создайте базу `deal_db` (параметры подключения можно переопределить переменными
окружения `DEAL_DB_URL`, `DEAL_DB_USERNAME`, `DEAL_DB_PASSWORD`):

```sql
CREATE DATABASE deal_db;
```

Схема создаётся автоматически через Liquibase при старте приложения.

## Запуск

```bash
cd deal
JAVA_HOME=$(/usr/libexec/java_home -v 21) ./mvnw spring-boot:run
```

Swagger UI: http://localhost:8081/swagger-ui.html

## API

### POST /deal/statement

Создаёт клиента и заявку, возвращает 4 кредитных предложения от худшего к лучшему.

```bash
curl -X POST http://localhost:8081/deal/statement \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 100000,
    "term": 12,
    "firstName": "Ivan",
    "lastName": "Ivanov",
    "middleName": "Ivanovich",
    "email": "ivan@example.com",
    "birthdate": "1995-05-15",
    "passportSeries": "1234",
    "passportNumber": "567890"
  }'
```

### POST /deal/offer/select

Выбирает предложение, рассчитывает кредит через `calculator` и сохраняет его.

```bash
curl -X POST http://localhost:8081/deal/offer/select \
  -H "Content-Type: application/json" \
  -d '{
    "statementId": "UUID из ответа /deal/statement",
    "requestedAmount": 100000,
    "totalAmount": 105000,
    "term": 12,
    "monthlyPayment": 9000,
    "rate": 11,
    "isInsuranceEnabled": true,
    "isSalaryClient": true
  }'
```

## Тесты

Unit-тесты не требуют PostgreSQL:

```bash
JAVA_HOME=$(/usr/libexec/java_home -v 21) ./mvnw test
```
