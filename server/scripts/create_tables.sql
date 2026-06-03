CREATE TABLE user_account
(
    id         serial PRIMARY KEY,
    first_name varchar(50)              NOT NULL,
    last_name  varchar(50)              NOT NULL,
    email      varchar(50)              NOT NULL,
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now()
);

CREATE TABLE transaction_group
(
    id         serial PRIMARY KEY,
    user_id    integer                  NOT NULL,
    name       varchar(50)              NOT NULL,
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now(),
    UNIQUE (user_id, name),
    FOREIGN KEY (user_id) REFERENCES user_account (id)
);

CREATE TABLE transaction_category
(
    id         serial PRIMARY KEY,
    user_id    integer                  NOT NULL,
    name       varchar(50)              NOT NULL,
    group_id   integer                  NOT NULL,
    type       varchar(50)              NOT NULL,
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now(),
    UNIQUE (user_id, group_id, name),
    FOREIGN KEY (user_id) REFERENCES user_account (id),
    FOREIGN KEY (group_id) REFERENCES transaction_group (id)
);

CREATE TABLE import_template
(
    id                       serial PRIMARY KEY,
    user_id                  integer                  NOT NULL,
    name                     varchar(50)              NOT NULL,
    date_column              integer                  NOT NULL,
    description_column       integer                  NOT NULL,
    bank_account_column      integer                  NOT NULL,
    amount_column            integer,
    credit_column            integer,
    debit_column             integer,
    has_single_amount_column boolean                  NOT NULL,
    date_format              varchar(50)              NOT NULL,
    exclude_patterns         text[],
    created_at               timestamp with time zone NOT NULL DEFAULT now(),
    updated_at               timestamp with time zone NOT NULL DEFAULT now(),
    UNIQUE (user_id, name),
    FOREIGN KEY (user_id) REFERENCES user_account (id)
);

CREATE TABLE transaction_match
(
    id          serial PRIMARY KEY,
    user_id     integer                  NOT NULL,
    category_id integer                  NOT NULL,
    words       text                     NOT NULL,
    created_at  timestamp with time zone NOT NULL DEFAULT now(),
    updated_at  timestamp with time zone NOT NULL DEFAULT now(),
    UNIQUE(user_id, category_id, words),
    FOREIGN KEY (user_id) REFERENCES user_account (id),
    FOREIGN KEY (category_id) REFERENCES transaction_category (id)
);

CREATE TABLE transaction
(
    id               serial PRIMARY KEY,
    user_id          integer                  NOT NULL,
    transaction_date date                     NOT NULL,
    value            numeric(10, 2)           NOT NULL,
    currency         varchar(10)              NOT NULL,
    description      text                     NOT NULL,
    match_key        text                     NOT NULL,
    bank_account     varchar(50)              NOT NULL,
    template_id      integer                  NOT NULL,
    match_id         integer                  NOT NULL,
    created_at       timestamp with time zone NOT NULL DEFAULT now(),
    updated_at       timestamp with time zone NOT NULL DEFAULT now(),
    FOREIGN KEY (user_id) REFERENCES user_account (id),
    FOREIGN KEY (template_id) REFERENCES import_template (id),
    FOREIGN KEY (match_id) REFERENCES transaction_match (id)
);

CREATE INDEX idx_user_transaction_date ON transaction(user_id, transaction_date);





