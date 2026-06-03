TRUNCATE TABLE transaction RESTART IDENTITY CASCADE;
TRUNCATE TABLE transaction_match RESTART IDENTITY CASCADE;
TRUNCATE TABLE transaction_category RESTART IDENTITY CASCADE;
TRUNCATE TABLE transaction_group RESTART IDENTITY CASCADE;
TRUNCATE TABLE import_template RESTART IDENTITY CASCADE;
TRUNCATE TABLE user_account RESTART IDENTITY CASCADE;

-- New user
INSERT INTO user_account (first_name, last_name, email) VALUES
('Mikolaj', 'F', 'fitrzykm@gmail.com'),
('Some', 'I should never see', 'someone@gmail.com');

-- Insert types
INSERT INTO transaction_group (user_id, name) VALUES
(1, 'Fixed Expense'),
(1, 'Variable Expense'),
(1, 'Income');

-- Insert categories
INSERT INTO transaction_category (user_id, name, group_id, type) VALUES
(1, 'Rent', 1, 'EXPENSE'),
(1, 'Water', 1, 'EXPENSE'),
(1, 'Shopping', 2, 'EXPENSE'),
(1, 'Fuel', 2, 'EXPENSE'),
(1, 'Salary', 3, 'INCOME');

-- Insert template
INSERT INTO import_template (user_id, name, date_column, description_column, bank_account_column, amount_column, credit_column, debit_column, has_single_amount_column, date_format) VALUES
(1, 'Mikolaj Westpac', 2, 3, 1, null, 5, 4, false, 'dd/MM/yyyy');  -- Replace 1 with the actual user_id