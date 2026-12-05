--liquibase formatted sql

--changeset deal:003-create-statement
CREATE TABLE statement (
    statement_id UUID PRIMARY KEY,
    client_id UUID NOT NULL REFERENCES client(client_id),
    credit_id UUID REFERENCES credit(credit_id),
    status VARCHAR(50) NOT NULL,
    creation_date TIMESTAMP NOT NULL,
    applied_offer JSONB,
    sign_date TIMESTAMP,
    ses_code VARCHAR(50),
    status_history JSONB NOT NULL
);
