--liquibase formatted sql

--changeset deal:001-create-client
CREATE TABLE client (
    client_id UUID PRIMARY KEY,
    last_name VARCHAR(255) NOT NULL,
    first_name VARCHAR(255) NOT NULL,
    middle_name VARCHAR(255),
    birth_date DATE NOT NULL,
    email VARCHAR(255) NOT NULL,
    passport_id JSONB NOT NULL
);
