--liquibase formatted sql

--changeset deal:002-create-credit
CREATE TABLE credit (
    credit_id UUID PRIMARY KEY,
    amount NUMERIC(19, 2) NOT NULL,
    term INT NOT NULL,
    monthly_payment NUMERIC(19, 2) NOT NULL,
    rate NUMERIC(5, 2) NOT NULL,
    psk NUMERIC(19, 2) NOT NULL,
    payment_schedule JSONB NOT NULL,
    insurance_enabled BOOLEAN NOT NULL,
    salary_client BOOLEAN NOT NULL
);
