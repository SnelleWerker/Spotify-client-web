-- Run this in the Neon SQL Editor

CREATE TABLE spotify_accounts (
    id SERIAL PRIMARY KEY,
    account_name VARCHAR(100) NOT NULL,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    username VARCHAR(100) NOT NULL,
    date_joined DATE NOT NULL,
    renewal_day INT NOT NULL CHECK (renewal_day BETWEEN 1 AND 31),
    last_payment_date DATE,
    months_paid_in_advance INT NOT NULL DEFAULT 1,
    is_paid BOOLEAN NOT NULL DEFAULT FALSE,
    spotify_account_id INT NOT NULL REFERENCES spotify_accounts(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO spotify_accounts (account_name, notes) VALUES
('Family Plan #1', 'Main household account'),
('Family Plan #2', 'Backup account');

INSERT INTO users (name, username, date_joined, renewal_day, last_payment_date, months_paid_in_advance, is_paid, spotify_account_id) VALUES
('John Smith', 'john.s', '2025-01-15', 15, '2026-05-15', 1, TRUE, 1),
('Jane Doe', 'jane.d', '2025-03-01', 1, '2026-05-01', 2, FALSE, 1),
('Mike Wilson', 'mike.w', '2025-06-10', 10, '2026-04-10', 1, FALSE, 1),
('Sarah Lee', 'sarah.l', '2025-08-20', 20, '2026-05-20', 1, TRUE, 2);
