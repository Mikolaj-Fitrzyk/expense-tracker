-- Clear existing data
TRUNCATE TABLE transaction RESTART IDENTITY CASCADE;
TRUNCATE TABLE transaction_match RESTART IDENTITY CASCADE;
TRUNCATE TABLE transaction_category RESTART IDENTITY CASCADE;
TRUNCATE TABLE transaction_group RESTART IDENTITY CASCADE;
TRUNCATE TABLE import_template RESTART IDENTITY CASCADE;
TRUNCATE TABLE user_account RESTART IDENTITY CASCADE;

-- Keep the existing user
INSERT INTO user_account (first_name, last_name, email) VALUES
                                                            ('Mikolaj', 'F', 'fitrzykm@gmail.com'),
                                                            ('Some', 'I should never see', 'someone@gmail.com');

-- Keep the existing import template
INSERT INTO import_template (user_id, name, date_column, description_column, bank_account_column, amount_column, credit_column, debit_column, has_single_amount_column, date_format, exclude_patterns) VALUES
    (1, 'Mikolaj Westpac', 2, 3, 1, null, 5, 4, false, 'dd/MM/yyyy', '{}');  -- Replace 1 with the actual user_id
-- Create transaction groups
INSERT INTO transaction_group (user_id, name) VALUES
                                                  (1, 'Housing'),           -- ID: 1 (rent, utilities)
                                                  (1, 'Food & Groceries'),  -- ID: 2 (groceries, food delivery)
                                                  (1, 'Transportation'),    -- ID: 3 (fuel, public transport, car maintenance)
                                                  (1, 'Entertainment'),     -- ID: 4 (dining out, movies, subscriptions)
                                                  (1, 'Income'),            -- ID: 5 (salary, dividends)
                                                  (1, 'Shopping'),          -- ID: 6 (clothing, electronics, home items)
                                                  (1, 'Personal Care'),     -- ID: 7 (haircuts, gym)
                                                  (1, 'Health'),            -- ID: 8 (medical, pharmacy)
                                                  (1, 'Transfers');         -- ID: 9 (account transfers, savings)

-- Create categories within groups
INSERT INTO transaction_category (user_id, name, group_id, type) VALUES
-- Housing
(1, 'Rent', 1, 'EXPENSE'),           -- ID: 1
(1, 'Electricity', 1, 'EXPENSE'),    -- ID: 2
(1, 'Water', 1, 'EXPENSE'),          -- ID: 3
(1, 'Internet', 1, 'EXPENSE'),       -- ID: 4
(1, 'Gas', 1, 'EXPENSE'),            -- ID: 5

-- Food & Groceries
(1, 'Groceries', 2, 'EXPENSE'),      -- ID: 6
(1, 'Food Delivery', 2, 'EXPENSE'),  -- ID: 7

-- Transportation
(1, 'Fuel', 3, 'EXPENSE'),           -- ID: 8
(1, 'Public Transport', 3, 'EXPENSE'), -- ID: 9
(1, 'Car Maintenance', 3, 'EXPENSE'), -- ID: 10
(1, 'Tolls', 3, 'EXPENSE'),          -- ID: 11

-- Entertainment
(1, 'Dining Out', 4, 'EXPENSE'),     -- ID: 12
(1, 'Movies & Events', 4, 'EXPENSE'), -- ID: 13
(1, 'Subscriptions', 4, 'EXPENSE'),  -- ID: 14

-- Income
(1, 'Salary', 5, 'INCOME'),          -- ID: 15
(1, 'Interest', 5, 'INCOME'),        -- ID: 16

-- Shopping
(1, 'Clothing', 6, 'EXPENSE'),       -- ID: 17
(1, 'Electronics', 6, 'EXPENSE'),    -- ID: 18
(1, 'Home Items', 6, 'EXPENSE'),     -- ID: 19

-- Personal Care
(1, 'Haircut', 7, 'EXPENSE'),        -- ID: 20
(1, 'Gym Membership', 7, 'EXPENSE'), -- ID: 21

-- Health
(1, 'Medical', 8, 'EXPENSE'),        -- ID: 22
(1, 'Pharmacy', 8, 'EXPENSE'),       -- ID: 23

-- Transfers
(1, 'Account Transfer', 9, 'IGNORED'), -- ID: 24
(1, 'Savings', 9, 'IGNORED');          -- ID: 25

-- Create transaction matches
INSERT INTO transaction_match (user_id, category_id, words) VALUES
-- Housing matches
(1, 1, 'Rent Property Management'),    -- ID: 1
(1, 2, 'AGL Energy'),                  -- ID: 2
(1, 3, 'South East Water'),            -- ID: 3
(1, 4, 'Telstra Internet'),            -- ID: 4
(1, 5, 'Origin Gas'),                  -- ID: 5

-- Food & Groceries matches
(1, 6, 'Woolworths'),                  -- ID: 6
(1, 6, 'Coles'),                       -- ID: 7
(1, 6, 'Aldi'),                        -- ID: 8
(1, 6, 'IGA'),                         -- ID: 9
(1, 7, 'Uber Eats'),                   -- ID: 10
(1, 7, 'Deliveroo'),                   -- ID: 11
(1, 7, 'Menulog'),                     -- ID: 12

-- Transportation matches
(1, 8, 'BP'),                          -- ID: 13
(1, 8, 'Shell'),                       -- ID: 14
(1, 8, 'Caltex'),                      -- ID: 15
(1, 9, 'MYKI'),                        -- ID: 16
(1, 9, 'Public Transport Victoria'),   -- ID: 17
(1, 10, 'Mechanic'),                   -- ID: 18
(1, 10, 'Car Service'),                -- ID: 19
(1, 11, 'CityLink'),                   -- ID: 20
(1, 11, 'EastLink'),                   -- ID: 21

-- Entertainment matches
(1, 12, 'Restaurant'),                 -- ID: 22
(1, 12, 'Cafe'),                       -- ID: 23
(1, 12, 'Bar'),                        -- ID: 24
(1, 13, 'Cinema'),                     -- ID: 25
(1, 13, 'Hoyts'),                      -- ID: 26
(1, 13, 'Village'),                    -- ID: 27
(1, 13, 'Event Cinemas'),              -- ID: 28
(1, 13, 'Ticketek'),                   -- ID: 29
(1, 14, 'Netflix'),                    -- ID: 30
(1, 14, 'Spotify'),                    -- ID: 31
(1, 14, 'Disney+'),                    -- ID: 32

-- Income matches
(1, 15, 'Salary'),                     -- ID: 33
(1, 15, 'Payroll'),                    -- ID: 34
(1, 16, 'Interest Payment'),           -- ID: 35

-- Shopping matches
(1, 17, 'H&M'),                        -- ID: 36
(1, 17, 'Uniqlo'),                     -- ID: 37
(1, 17, 'Cotton On'),                  -- ID: 38
(1, 18, 'JB Hi-Fi'),                   -- ID: 39
(1, 18, 'Apple'),                      -- ID: 40
(1, 18, 'Amazon'),                     -- ID: 41
(1, 19, 'Kmart'),                      -- ID: 42
(1, 19, 'Bunnings'),                   -- ID: 43
(1, 19, 'IKEA'),                       -- ID: 44

-- Personal Care matches
(1, 20, 'Barber'),                     -- ID: 45
(1, 20, 'Haircut'),                    -- ID: 46
(1, 21, 'Fitness First'),              -- ID: 47
(1, 21, 'Gym Membership'),             -- ID: 48

-- Health matches
(1, 22, 'Medical Centre'),             -- ID: 49
(1, 22, 'Doctor'),                     -- ID: 50
(1, 23, 'Chemist Warehouse'),          -- ID: 51
(1, 23, 'Priceline Pharmacy'),         -- ID: 52

-- Transfers matches
(1, 24, 'Transfer'),                   -- ID: 53
(1, 25, 'Savings Account');            -- ID: 54

-- Create 3 months of transactions (January - March 2025)
INSERT INTO transaction (user_id, transaction_date, value, currency, description, match_key, bank_account, template_id, match_id) VALUES
-- January 2025
-- Bi-weekly salary payments
(1, '2025-01-15', 3900.00, 'AUD', 'BPAY SALARY PAYMENT REF#3428971', 'BPAY SALARY PAYMENT REF#3428971', 'Westpac Everyday', 1, 33),  -- Match: 'Salary'
(1, '2025-01-29', 3900.00, 'AUD', 'BPAY SALARY PAYMENT REF#3472189', 'BPAY SALARY PAYMENT REF#3472189', 'Westpac Everyday', 1, 33),  -- Match: 'Salary'

-- Monthly rent
(1, '2025-01-01', 1200.00, 'AUD', 'DIRECT DEBIT Rent Property Management REF#29384', 'DIRECT DEBIT Rent Property Management REF#29384', 'Westpac Everyday', 1, 1),  -- Match: 'Rent Property Management'

-- Utilities
(1, '2025-01-08', 85.20, 'AUD', 'BPAY BILL AGL Energy REF#73921', 'BPAY BILL AGL Energy REF#73921', 'Westpac Everyday', 1, 2),  -- Match: 'AGL Energy'
(1, '2025-01-15', 42.75, 'AUD', 'BPAY BILL South East Water REF#28394', 'BPAY BILL South East Water REF#28394', 'Westpac Everyday', 1, 3),  -- Match: 'South East Water'
(1, '2025-01-10', 89.99, 'AUD', 'DIRECT DEBIT Telstra Internet REF#38291', 'DIRECT DEBIT Telstra Internet REF#38291', 'Westpac Everyday', 1, 4),  -- Match: 'Telstra Internet'
(1, '2025-01-20', 65.30, 'AUD', 'BPAY BILL Origin Gas REF#39284', 'BPAY BILL Origin Gas REF#39284', 'Westpac Everyday', 1, 5),  -- Match: 'Origin Gas'

-- Groceries
(1, '2025-01-02', 124.35, 'AUD', 'EFTPOS Woolworths Southbank REF#38291', 'EFTPOS Woolworths Southbank REF#38291', 'Westpac Everyday', 1, 6),  -- Match: 'Woolworths'
(1, '2025-01-09', 89.70, 'AUD', 'EFTPOS Coles Melbourne Central REF#89273', 'EFTPOS Coles Melbourne Central REF#89273', 'Westpac Everyday', 1, 7),  -- Match: 'Coles'
(1, '2025-01-16', 132.40, 'AUD', 'EFTPOS Woolworths Southbank REF#45628', 'EFTPOS Woolworths Southbank REF#45628', 'Westpac Everyday', 1, 6),  -- Match: 'Woolworths'
(1, '2025-01-23', 67.80, 'AUD', 'EFTPOS Aldi South Melbourne REF#98734', 'EFTPOS Aldi South Melbourne REF#98734', 'Westpac Everyday', 1, 8),  -- Match: 'Aldi'
(1, '2025-01-30', 114.25, 'AUD', 'EFTPOS Coles Melbourne Central REF#12467', 'EFTPOS Coles Melbourne Central REF#12467', 'Westpac Everyday', 1, 7),  -- Match: 'Coles'

-- Food Delivery
(1, '2025-01-06', 34.80, 'AUD', 'CARD PAYMENT Uber Eats REF#34829', 'CARD PAYMENT Uber Eats REF#34829', 'Westpac Everyday', 1, 10),  -- Match: 'Uber Eats'
(1, '2025-01-13', 29.50, 'AUD', 'CARD PAYMENT Deliveroo REF#98723', 'CARD PAYMENT Deliveroo REF#98723', 'Westpac Everyday', 1, 11),  -- Match: 'Deliveroo'
(1, '2025-01-27', 42.30, 'AUD', 'CARD PAYMENT Menulog REF#28347', 'CARD PAYMENT Menulog REF#28347', 'Westpac Everyday', 1, 12),  -- Match: 'Menulog'

-- Transport
(1, '2025-01-04', 75.50, 'AUD', 'EFTPOS BP Albert Park REF#65247', 'EFTPOS BP Albert Park REF#65247', 'Westpac Everyday', 1, 13),  -- Match: 'BP'
(1, '2025-01-18', 80.00, 'AUD', 'EFTPOS Shell South Melbourne REF#23987', 'EFTPOS Shell South Melbourne REF#23987', 'Westpac Everyday', 1, 14),  -- Match: 'Shell'
(1, '2025-01-12', 45.00, 'AUD', 'CARD PAYMENT MYKI Auto Top-up REF#98273', 'CARD PAYMENT MYKI Auto Top-up REF#98273', 'Westpac Everyday', 1, 16),  -- Match: 'MYKI'
(1, '2025-01-25', 22.40, 'AUD', 'CARD PAYMENT CityLink REF#76234', 'CARD PAYMENT CityLink REF#76234', 'Westpac Everyday', 1, 20),  -- Match: 'CityLink'

-- Dining Out
(1, '2025-01-07', 88.50, 'AUD', 'CARD PAYMENT Restaurant Chin Chin REF#98723', 'CARD PAYMENT Restaurant Chin Chin REF#98723', 'Westpac Everyday', 1, 22),  -- Match: 'Restaurant'
(1, '2025-01-14', 42.00, 'AUD', 'CARD PAYMENT Cafe Hardware Societe REF#87234', 'CARD PAYMENT Cafe Hardware Societe REF#87234', 'Westpac Everyday', 1, 23),  -- Match: 'Cafe'
(1, '2025-01-21', 120.80, 'AUD', 'CARD PAYMENT Restaurant Supernormal REF#76543', 'CARD PAYMENT Restaurant Supernormal REF#76543', 'Westpac Everyday', 1, 22),  -- Match: 'Restaurant'
(1, '2025-01-28', 65.00, 'AUD', 'CARD PAYMENT Bar Heartbreaker REF#98723', 'CARD PAYMENT Bar Heartbreaker REF#98723', 'Westpac Everyday', 1, 24),  -- Match: 'Bar'

-- Entertainment
(1, '2025-01-14', 48.00, 'AUD', 'CARD PAYMENT Hoyts Melbourne Central REF#87623', 'CARD PAYMENT Hoyts Melbourne Central REF#87623', 'Westpac Everyday', 1, 26),  -- Match: 'Hoyts'
(1, '2025-01-05', 15.99, 'AUD', 'DIRECT DEBIT Netflix REF#76543', 'DIRECT DEBIT Netflix REF#76543', 'Westpac Everyday', 1, 30),  -- Match: 'Netflix'
(1, '2025-01-12', 11.99, 'AUD', 'DIRECT DEBIT Spotify REF#87345', 'DIRECT DEBIT Spotify REF#87345', 'Westpac Everyday', 1, 31),  -- Match: 'Spotify'
(1, '2025-01-15', 13.99, 'AUD', 'DIRECT DEBIT Disney+ REF#98723', 'DIRECT DEBIT Disney+ REF#98723', 'Westpac Everyday', 1, 32),  -- Match: 'Disney+'

-- Shopping
(1, '2025-01-20', 180.00, 'AUD', 'CARD PAYMENT Uniqlo Emporium REF#76523', 'CARD PAYMENT Uniqlo Emporium REF#76523', 'Westpac Everyday', 1, 37),  -- Match: 'Uniqlo'
(1, '2025-01-22', 299.00, 'AUD', 'CARD PAYMENT JB Hi-Fi Melbourne REF#87623', 'CARD PAYMENT JB Hi-Fi Melbourne REF#87623', 'Westpac Everyday', 1, 39),  -- Match: 'JB Hi-Fi'
(1, '2025-01-27', 85.00, 'AUD', 'CARD PAYMENT Kmart Melbourne Central REF#98712', 'CARD PAYMENT Kmart Melbourne Central REF#98712', 'Westpac Everyday', 1, 42),  -- Match: 'Kmart'

-- Personal Care
(1, '2025-01-15', 45.00, 'AUD', 'CARD PAYMENT Barber Melbourne REF#98723', 'CARD PAYMENT Barber Melbourne REF#98723', 'Westpac Everyday', 1, 45),  -- Match: 'Barber'
(1, '2025-01-10', 65.00, 'AUD', 'DIRECT DEBIT Fitness First REF#76234', 'DIRECT DEBIT Fitness First REF#76234', 'Westpac Everyday', 1, 47),  -- Match: 'Fitness First'

-- Health
(1, '2025-01-19', 80.00, 'AUD', 'CARD PAYMENT Medical Centre Melbourne REF#76523', 'CARD PAYMENT Medical Centre Melbourne REF#76523', 'Westpac Everyday', 1, 49),  -- Match: 'Medical Centre'
(1, '2025-01-19', 42.30, 'AUD', 'CARD PAYMENT Chemist Warehouse CBD REF#98723', 'CARD PAYMENT Chemist Warehouse CBD REF#98723', 'Westpac Everyday', 1, 51),  -- Match: 'Chemist Warehouse'

-- Transfers
(1, '2025-01-16', 500.00, 'AUD', 'TRANSFER to Savings Account REF#76523', 'TRANSFER to Savings Account REF#76523', 'Westpac Everyday', 1, 54),  -- Match: 'Savings Account'
(1, '2025-01-30', 750.00, 'AUD', 'TRANSFER to Savings Account REF#98723', 'TRANSFER to Savings Account REF#98723', 'Westpac Everyday', 1, 54),  -- Match: 'Savings Account'

-- Extra January transactions
(1, '2025-01-25', 149.99, 'AUD', 'CARD PAYMENT Annual Insurance REF#76523', 'CARD PAYMENT Annual Insurance REF#76523', 'Westpac Everyday', 1, 19),  -- INCORRECT: Should not match 'Car Service'

-- Interest income
(1, '2025-01-31', 12.50, 'AUD', 'CREDIT Interest Payment REF#76523', 'CREDIT Interest Payment REF#76523', 'Westpac Everyday', 1, 35),  -- Match: 'Interest Payment'

-- Account transfers (IGNORED type)
(1, '2025-01-05', 1000.00, 'AUD', 'TRANSFER between accounts REF#76523', 'TRANSFER between accounts REF#76523', 'Westpac Everyday', 1, 53);  -- Match: 'Transfer'

-- February 2025
INSERT INTO transaction (user_id, transaction_date, value, currency, description, match_key, bank_account, template_id, match_id) VALUES
-- Bi-weekly salary payments
(1, '2025-02-12', 3900.00, 'AUD', 'BPAY SALARY PAYMENT REF#3507821', 'BPAY SALARY PAYMENT REF#3507821', 'Westpac Everyday', 1, 33),  -- Match: 'Salary'
(1, '2025-02-26', 3900.00, 'AUD', 'BPAY SALARY PAYMENT REF#3548923', 'BPAY SALARY PAYMENT REF#3548923', 'Westpac Everyday', 1, 33),  -- Match: 'Salary'

-- Monthly rent
(1, '2025-02-01', 1200.00, 'AUD', 'DIRECT DEBIT Rent Property Management REF#39284', 'DIRECT DEBIT Rent Property Management REF#39284', 'Westpac Everyday', 1, 1),  -- Match: 'Rent Property Management'

-- Utilities
(1, '2025-02-08', 92.40, 'AUD', 'BPAY BILL AGL Energy REF#87234', 'BPAY BILL AGL Energy REF#87234', 'Westpac Everyday', 1, 2),  -- Match: 'AGL Energy'
(1, '2025-02-15', 45.80, 'AUD', 'BPAY BILL South East Water REF#98723', 'BPAY BILL South East Water REF#98723', 'Westpac Everyday', 1, 3),  -- Match: 'South East Water'
(1, '2025-02-10', 89.99, 'AUD', 'DIRECT DEBIT Telstra Internet REF#76234', 'DIRECT DEBIT Telstra Internet REF#76234', 'Westpac Everyday', 1, 4),  -- Match: 'Telstra Internet'
(1, '2025-02-20', 58.75, 'AUD', 'BPAY BILL Origin Gas REF#87234', 'BPAY BILL Origin Gas REF#87234', 'Westpac Everyday', 1, 5),  -- Match: 'Origin Gas'

-- Groceries
(1, '2025-02-01', 130.25, 'AUD', 'EFTPOS Woolworths Southbank REF#87234', 'EFTPOS Woolworths Southbank REF#87234', 'Westpac Everyday', 1, 6),  -- Match: 'Woolworths'
(1, '2025-02-08', 95.40, 'AUD', 'EFTPOS Coles Melbourne Central REF#76523', 'EFTPOS Coles Melbourne Central REF#76523', 'Westpac Everyday', 1, 7),  -- Match: 'Coles'
(1, '2025-02-15', 125.70, 'AUD', 'EFTPOS Woolworths Southbank REF#98723', 'EFTPOS Woolworths Southbank REF#98723', 'Westpac Everyday', 1, 6),  -- Match: 'Woolworths'
(1, '2025-02-22', 72.45, 'AUD', 'EFTPOS Aldi South Melbourne REF#76234', 'EFTPOS Aldi South Melbourne REF#76234', 'Westpac Everyday', 1, 8),  -- Match: 'Aldi'

-- Food Delivery
(1, '2025-02-03', 38.20, 'AUD', 'CARD PAYMENT Uber Eats REF#98723', 'CARD PAYMENT Uber Eats REF#98723', 'Westpac Everyday', 1, 10),  -- Match: 'Uber Eats'
(1, '2025-02-17', 32.80, 'AUD', 'CARD PAYMENT Deliveroo REF#76234', 'CARD PAYMENT Deliveroo REF#76234', 'Westpac Everyday', 1, 11),  -- Match: 'Deliveroo'
(1, '2025-02-24', 45.60, 'AUD', 'CARD PAYMENT Menulog REF#87234', 'CARD PAYMENT Menulog REF#87234', 'Westpac Everyday', 1, 12),  -- Match: 'Menulog'

-- Transport
(1, '2025-02-02', 82.30, 'AUD', 'EFTPOS Caltex South Yarra REF#98723', 'EFTPOS Caltex South Yarra REF#98723', 'Westpac Everyday', 1, 15),  -- Match: 'Caltex'
(1, '2025-02-16', 78.50, 'AUD', 'EFTPOS BP Albert Park REF#76523', 'EFTPOS BP Albert Park REF#76523', 'Westpac Everyday', 1, 13),  -- Match: 'BP'
(1, '2025-02-12', 45.00, 'AUD', 'CARD PAYMENT MYKI Auto Top-up REF#87234', 'CARD PAYMENT MYKI Auto Top-up REF#87234', 'Westpac Everyday', 1, 16),  -- Match: 'MYKI'
(1, '2025-02-23', 26.80, 'AUD', 'CARD PAYMENT CityLink REF#98723', 'CARD PAYMENT CityLink REF#98723', 'Westpac Everyday', 1, 20),  -- Match: 'CityLink'
(1, '2025-02-18', 320.00, 'AUD', 'CARD PAYMENT Car Service Motortech REF#76234', 'CARD PAYMENT Car Service Motortech REF#76234', 'Westpac Everyday', 1, 19),  -- Match: 'Car Service'

-- Dining Out
(1, '2025-02-04', 92.50, 'AUD', 'CARD PAYMENT Restaurant Mamasita REF#87234', 'CARD PAYMENT Restaurant Mamasita REF#87234', 'Westpac Everyday', 1, 22),  -- Match: 'Restaurant'
(1, '2025-02-11', 38.00, 'AUD', 'CARD PAYMENT Cafe Top Paddock REF#98723', 'CARD PAYMENT Cafe Top Paddock REF#98723', 'Westpac Everyday', 1, 23),  -- Match: 'Cafe'
(1, '2025-02-18', 135.60, 'AUD', 'CARD PAYMENT Restaurant Flower Drum REF#76523', 'CARD PAYMENT Restaurant Flower Drum REF#76523', 'Westpac Everyday', 1, 22),  -- Match: 'Restaurant'
(1, '2025-02-25', 72.00, 'AUD', 'CARD PAYMENT Bar Arbory REF#87623', 'CARD PAYMENT Bar Arbory REF#87623', 'Westpac Everyday', 1, 24),  -- Match: 'Bar'

-- Entertainment
(1, '2025-02-11', 52.00, 'AUD', 'CARD PAYMENT Village Cinemas Crown REF#98723', 'CARD PAYMENT Village Cinemas Crown REF#98723', 'Westpac Everyday', 1, 27),  -- Match: 'Village'
(1, '2025-02-05', 15.99, 'AUD', 'DIRECT DEBIT Netflix REF#87234', 'DIRECT DEBIT Netflix REF#87234', 'Westpac Everyday', 1, 30),  -- Match: 'Netflix'
(1, '2025-02-12', 11.99, 'AUD', 'DIRECT DEBIT Spotify REF#98723', 'DIRECT DEBIT Spotify REF#98723', 'Westpac Everyday', 1, 31),  -- Match: 'Spotify'
(1, '2025-02-15', 13.99, 'AUD', 'DIRECT DEBIT Disney+ REF#76523', 'DIRECT DEBIT Disney+ REF#76523', 'Westpac Everyday', 1, 32),  -- Match: 'Disney+'
(1, '2025-02-19', 120.00, 'AUD', 'CARD PAYMENT Ticketek Concert REF#87623', 'CARD PAYMENT Ticketek Concert REF#87623', 'Westpac Everyday', 1, 29),  -- Match: 'Ticketek'

-- Shopping
(1, '2025-02-14', 150.00, 'AUD', 'CARD PAYMENT H&M Emporium REF#98723', 'CARD PAYMENT H&M Emporium REF#98723', 'Westpac Everyday', 1, 36),  -- Match: 'H&M'
(1, '2025-02-23', 199.00, 'AUD', 'CARD PAYMENT Amazon Online REF#76523', 'CARD PAYMENT Amazon Online REF#76523', 'Westpac Everyday', 1, 41),  -- Match: 'Amazon'
(1, '2025-02-27', 145.00, 'AUD', 'CARD PAYMENT Bunnings Port Melbourne REF#87234', 'CARD PAYMENT Bunnings Port Melbourne REF#87234', 'Westpac Everyday', 1, 43),  -- Match: 'Bunnings'

-- Personal Care
(1, '2025-02-12', 45.00, 'AUD', 'CARD PAYMENT Barber Melbourne REF#98723', 'CARD PAYMENT Barber Melbourne REF#98723', 'Westpac Everyday', 1, 45),  -- Match: 'Barber'
(1, '2025-02-10', 65.00, 'AUD', 'DIRECT DEBIT Fitness First REF#76234', 'DIRECT DEBIT Fitness First REF#76234', 'Westpac Everyday', 1, 47),  -- Match: 'Fitness First'

-- Health
(1, '2025-02-08', 45.00, 'AUD', 'CARD PAYMENT Priceline Pharmacy REF#87234', 'CARD PAYMENT Priceline Pharmacy REF#87234', 'Westpac Everyday', 1, 52),  -- Match: 'Priceline Pharmacy'

-- Transfers
(1, '2025-02-13', 600.00, 'AUD', 'TRANSFER to Savings Account REF#98723', 'TRANSFER to Savings Account REF#98723', 'Westpac Everyday', 1, 54),  -- Match: 'Savings Account'
(1, '2025-02-27', 800.00, 'AUD', 'TRANSFER to Savings Account REF#76234', 'TRANSFER to Savings Account REF#76234', 'Westpac Everyday', 1, 54),  -- Match: 'Savings Account'

-- Extra February transaction
(1, '2025-02-14', 85.00, 'AUD', 'CARD PAYMENT Valentine Gift REF#87623', 'CARD PAYMENT Valentine Gift REF#87623', 'Westpac Everyday', 1, 17),  -- NEEDS REVIEW: No clear match for "Valentine Gift"

-- Account transfers (IGNORED type)
(1, '2025-02-09', 1500.00, 'AUD', 'TRANSFER between accounts REF#87623', 'TRANSFER between accounts REF#87623', 'Westpac Everyday', 1, 53);  -- Match: 'Transfer'

-- March 2025
INSERT INTO transaction (user_id, transaction_date, value, currency, description, match_key, bank_account, template_id, match_id) VALUES
-- Bi-weekly salary payments
(1, '2025-03-12', 3900.00, 'AUD', 'BPAY SALARY PAYMENT REF#3589276', 'BPAY SALARY PAYMENT REF#3589276', 'Westpac Everyday', 1, 33),  -- Match: 'Salary'
(1, '2025-03-26', 3900.00, 'AUD', 'BPAY SALARY PAYMENT REF#3621854', 'BPAY SALARY PAYMENT REF#3621854', 'Westpac Everyday', 1, 33),  -- Match: 'Salary'

-- Monthly rent
(1, '2025-03-01', 1200.00, 'AUD', 'DIRECT DEBIT Rent Property Management REF#76523', 'DIRECT DEBIT Rent Property Management REF#76523', 'Westpac Everyday', 1, 1),  -- Match: 'Rent Property Management'

-- Utilities
(1, '2025-03-08', 88.75, 'AUD', 'BPAY BILL AGL Energy REF#98723', 'BPAY BILL AGL Energy REF#98723', 'Westpac Everyday', 1, 2),  -- Match: 'AGL Energy'
(1, '2025-03-15', 43.20, 'AUD', 'BPAY BILL South East Water REF#76234', 'BPAY BILL South East Water REF#76234', 'Westpac Everyday', 1, 3),  -- Match: 'South East Water'
(1, '2025-03-10', 89.99, 'AUD', 'DIRECT DEBIT Telstra Internet REF#87623', 'DIRECT DEBIT Telstra Internet REF#87623', 'Westpac Everyday', 1, 4),  -- Match: 'Telstra Internet'
(1, '2025-03-20', 62.45, 'AUD', 'BPAY BILL Origin Gas REF#98723', 'BPAY BILL Origin Gas REF#98723', 'Westpac Everyday', 1, 5),  -- Match: 'Origin Gas'

-- Groceries
(1, '2025-03-01', 127.80, 'AUD', 'EFTPOS Woolworths Southbank REF#76234', 'EFTPOS Woolworths Southbank REF#76234', 'Westpac Everyday', 1, 6),  -- Match: 'Woolworths'
(1, '2025-03-08', 93.50, 'AUD', 'EFTPOS Coles Melbourne Central REF#87623', 'EFTPOS Coles Melbourne Central REF#87623', 'Westpac Everyday', 1, 7),  -- Match: 'Coles'
(1, '2025-03-15', 118.90, 'AUD', 'EFTPOS Woolworths Southbank REF#98723', 'EFTPOS Woolworths Southbank REF#98723', 'Westpac Everyday', 1, 6),  -- Match: 'Woolworths'
(1, '2025-03-22', 75.30, 'AUD', 'EFTPOS Aldi South Melbourne REF#76523', 'EFTPOS Aldi South Melbourne REF#76523', 'Westpac Everyday', 1, 8),  -- Match: 'Aldi'
(1, '2025-03-29', 105.60, 'AUD', 'EFTPOS Coles Melbourne Central REF#87234', 'EFTPOS Coles Melbourne Central REF#87234', 'Westpac Everyday', 1, 7),  -- Match: 'Coles'

-- Food Delivery
(1, '2025-03-03', 36.90, 'AUD', 'CARD PAYMENT Uber Eats REF#76523', 'CARD PAYMENT Uber Eats REF#76523', 'Westpac Everyday', 1, 10),  -- Match: 'Uber Eats'
(1, '2025-03-17', 31.20, 'AUD', 'CARD PAYMENT Deliveroo REF#98723', 'CARD PAYMENT Deliveroo REF#98723', 'Westpac Everyday', 1, 11),  -- Match: 'Deliveroo'
(1, '2025-03-24', 42.80, 'AUD', 'CARD PAYMENT Menulog REF#76234', 'CARD PAYMENT Menulog REF#76234', 'Westpac Everyday', 1, 12),  -- Match: 'Menulog'

-- Transport
(1, '2025-03-05', 79.80, 'AUD', 'EFTPOS Shell South Melbourne REF#87623', 'EFTPOS Shell South Melbourne REF#87623', 'Westpac Everyday', 1, 14),  -- Match: 'Shell'
(1, '2025-03-19', 81.20, 'AUD', 'EFTPOS BP Albert Park REF#98723', 'EFTPOS BP Albert Park REF#98723', 'Westpac Everyday', 1, 13),  -- Match: 'BP'
(1, '2025-03-12', 45.00, 'AUD', 'CARD PAYMENT MYKI Auto Top-up REF#76523', 'CARD PAYMENT MYKI Auto Top-up REF#76523', 'Westpac Everyday', 1, 16),  -- Match: 'MYKI'
(1, '2025-03-23', 23.90, 'AUD', 'CARD PAYMENT CityLink REF#87623', 'CARD PAYMENT CityLink REF#87623', 'Westpac Everyday', 1, 20),  -- Match: 'CityLink'

-- Dining Out
(1, '2025-03-04', 86.00, 'AUD', 'CARD PAYMENT Restaurant San Telmo REF#98723', 'CARD PAYMENT Restaurant San Telmo REF#98723', 'Westpac Everyday', 1, 22),  -- Match: 'Restaurant'
(1, '2025-03-11', 41.50, 'AUD', 'CARD PAYMENT Cafe Higher Ground REF#76523', 'CARD PAYMENT Cafe Higher Ground REF#76523', 'Westpac Everyday', 1, 23),  -- Match: 'Cafe'
(1, '2025-03-18', 125.30, 'AUD', 'CARD PAYMENT Restaurant Longrain REF#87234', 'CARD PAYMENT Restaurant Longrain REF#87234', 'Westpac Everyday', 1, 22),  -- Match: 'Restaurant'
(1, '2025-03-25', 68.00, 'AUD', 'CARD PAYMENT Bar Siglo REF#98723', 'CARD PAYMENT Bar Siglo REF#98723', 'Westpac Everyday', 1, 24),  -- Match: 'Bar'

-- Entertainment
(1, '2025-03-18', 50.00, 'AUD', 'CARD PAYMENT Event Cinemas REF#76523', 'CARD PAYMENT Event Cinemas REF#76523', 'Westpac Everyday', 1, 28),  -- Match: 'Event Cinemas'
(1, '2025-03-05', 15.99, 'AUD', 'DIRECT DEBIT Netflix REF#87623', 'DIRECT DEBIT Netflix REF#87623', 'Westpac Everyday', 1, 30),  -- Match: 'Netflix'
(1, '2025-03-12', 11.99, 'AUD', 'DIRECT DEBIT Spotify REF#98723', 'DIRECT DEBIT Spotify REF#98723', 'Westpac Everyday', 1, 31),  -- Match: 'Spotify'
(1, '2025-03-15', 13.99, 'AUD', 'DIRECT DEBIT Disney+ REF#76234', 'DIRECT DEBIT Disney+ REF#76234', 'Westpac Everyday', 1, 32),  -- Match: 'Disney+'

-- Shopping
(1, '2025-03-09', 165.00, 'AUD', 'CARD PAYMENT Cotton On Melbourne Central REF#87234', 'CARD PAYMENT Cotton On Melbourne Central REF#87234', 'Westpac Everyday', 1, 38),  -- Match: 'Cotton On'
(1, '2025-03-16', 249.00, 'AUD', 'CARD PAYMENT Apple Store REF#98723', 'CARD PAYMENT Apple Store REF#98723', 'Westpac Everyday', 1, 40),  -- Match: 'Apple'
(1, '2025-03-23', 115.00, 'AUD', 'CARD PAYMENT IKEA Richmond REF#76523', 'CARD PAYMENT IKEA Richmond REF#76523', 'Westpac Everyday', 1, 44),  -- Match: 'IKEA'

-- Personal Care
(1, '2025-03-11', 45.00, 'AUD', 'CARD PAYMENT Barber Melbourne REF#87623', 'CARD PAYMENT Barber Melbourne REF#87623', 'Westpac Everyday', 1, 45),  -- Match: 'Barber'
(1, '2025-03-10', 65.00, 'AUD', 'DIRECT DEBIT Fitness First REF#98723', 'DIRECT DEBIT Fitness First REF#98723', 'Westpac Everyday', 1, 47),  -- Match: 'Fitness First'

-- Health
(1, '2025-03-14', 110.00, 'AUD', 'CARD PAYMENT Medical Centre Melbourne REF#76234', 'CARD PAYMENT Medical Centre Melbourne REF#76234', 'Westpac Everyday', 1, 49),  -- Match: 'Medical Centre'
(1, '2025-03-14', 38.90, 'AUD', 'CARD PAYMENT Chemist Warehouse CBD REF#87623', 'CARD PAYMENT Chemist Warehouse CBD REF#87623', 'Westpac Everyday', 1, 51),  -- Match: 'Chemist Warehouse'

-- Transfers
(1, '2025-03-13', 650.00, 'AUD', 'TRANSFER to Savings Account REF#98723', 'TRANSFER to Savings Account REF#98723', 'Westpac Everyday', 1, 54),  -- Match: 'Savings Account'
(1, '2025-03-27', 850.00, 'AUD', 'TRANSFER to Savings Account REF#76234', 'TRANSFER to Savings Account REF#76234', 'Westpac Everyday', 1, 54),  -- Match: 'Savings Account'

-- Extra March transactions
(1, '2025-03-08', 289.00, 'AUD', 'CARD PAYMENT Flight to Sydney REF#94827', 'CARD PAYMENT Flight to Sydney REF#94827', 'Westpac Everyday', 1, 25),  -- NEEDS REVIEW: No clear match, currently marked as 'Cinema'
(1, '2025-03-09', 120.00, 'AUD', 'CARD PAYMENT Hotel Booking REF#38291', 'CARD PAYMENT Hotel Booking REF#38291', 'Westpac Everyday', 1, 25),  -- NEEDS REVIEW: No clear match, currently marked as 'Cinema'
(1, '2025-03-30', 25.00, 'AUD', 'CARD PAYMENT Charity Donation REF#98723', 'CARD PAYMENT Charity Donation REF#98723', 'Westpac Everyday', 1, 19),  -- NEEDS REVIEW: No clear match, currently marked as a 'Home Item'

-- Interest income
(1, '2025-03-31', 15.80, 'AUD', 'CREDIT Interest Payment REF#98723', 'CREDIT Interest Payment REF#98723', 'Westpac Everyday', 1, 35),  -- Match: 'Interest Payment'

-- Account transfers (IGNORED type)
(1, '2025-03-15', 1200.00, 'AUD', 'TRANSFER between accounts REF#98723', 'TRANSFER between accounts REF#98723', 'Westpac Everyday', 1, 53);  -- Match: 'Transfer'