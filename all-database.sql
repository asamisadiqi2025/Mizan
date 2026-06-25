CREATE TABLE floors (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    floor_position VARCHAR(100),
    description TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);


CREATE TABLE shop_categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);



CREATE TABLE shops (
    id BIGSERIAL PRIMARY KEY,
    shop_code VARCHAR(50) UNIQUE NOT NULL,
    floor_id BIGINT REFERENCES floors(id),
    category_id BIGINT REFERENCES shop_categories(id),

    shop_number VARCHAR(50),
    rent_amount NUMERIC(12,2),
    area_in_square_meters NUMERIC(10,2),

    electricity_meter_number VARCHAR(100),
    water_meter_number VARCHAR(100),

    description TEXT,

    status VARCHAR(30) DEFAULT 'empty',

    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    deleted_at TIMESTAMP
);


CREATE TABLE tenants (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(150),
    tazkira_number VARCHAR(100),
    phone VARCHAR(50),
    phone2 VARCHAR(50),
    emergency_phone VARCHAR(50),

    address TEXT,
    business_name VARCHAR(150),
    gender VARCHAR(20),

    status VARCHAR(30) DEFAULT 'active',
    debt_status VARCHAR(30) DEFAULT 'paid',

    photo TEXT,
    description TEXT,

    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    deleted_at TIMESTAMP
);

CREATE TABLE guarantors (
    id BIGSERIAL PRIMARY KEY,
    tenant_id BIGINT REFERENCES tenants(id),

    full_name VARCHAR(150),
    phone VARCHAR(50),
    address TEXT,

    tazkira_copy TEXT,
    guarantor_form TEXT,

    description TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);


CREATE TABLE contracts (
    id BIGSERIAL PRIMARY KEY,
    contract_number VARCHAR(100) UNIQUE,

    shop_id BIGINT REFERENCES shops(id),
    tenant_id BIGINT REFERENCES tenants(id),

    previous_contract_id BIGINT,

    start_date DATE,
    end_date DATE,

    monthly_rent NUMERIC(12,2),
    deposit_amount NUMERIC(12,2),

    status VARCHAR(30) DEFAULT 'active',

    renew_count INT DEFAULT 0,
    next_contract_date DATE,

    signed_at TIMESTAMP,
    approved_by BIGINT,
    terminated_by BIGINT,
    termination_reason TEXT,

    description TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE contract_terms (
    id BIGSERIAL PRIMARY KEY,
    contract_id BIGINT REFERENCES contracts(id),

    working_hours VARCHAR(100),
    monthly_off_days INT,
    termination_conditions TEXT,
    special_conditions TEXT
);

CREATE TABLE rent_payments (
    id BIGSERIAL PRIMARY KEY,

    shop_id BIGINT REFERENCES shops(id),
    contract_id BIGINT REFERENCES contracts(id),

    amount NUMERIC(12,2),
    payment_date DATE,

    payment_method VARCHAR(50),
    status VARCHAR(30),

    year INT,

    late_fee NUMERIC(12,2),
    discount NUMERIC(12,2),

    account_id BIGINT,
    transaction_id BIGINT,

    received_by BIGINT,
    description TEXT
);

CREATE TABLE utility_bills (
    id BIGSERIAL PRIMARY KEY,

    shop_id BIGINT REFERENCES shops(id),

    service_type VARCHAR(50),

    previous_meter VARCHAR(100),
    current_meter VARCHAR(100),

    rate NUMERIC(10,2),
    amount NUMERIC(12,2),

    bill_month INT,
    bill_year INT,

    due_date DATE,

    status VARCHAR(30),

    description TEXT
);


CREATE TABLE market_expenses (
    id BIGSERIAL PRIMARY KEY,

    expense_date DATE,

    category_id BIGINT,
    employee_id BIGINT,
    account_id BIGINT,

    amount NUMERIC(12,2),

    description TEXT,
    created_by BIGINT
);

CREATE TABLE expense_categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100),
    description TEXT
);

CREATE TABLE employees (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(150),
    phone VARCHAR(50),
    job_title VARCHAR(100),
    salary NUMERIC(12,2),
    status VARCHAR(30)
);

CREATE TABLE exit_clearances (
    id BIGSERIAL PRIMARY KEY,

    contract_id BIGINT REFERENCES contracts(id),
    tenant_id BIGINT REFERENCES tenants(id),
    shop_id BIGINT REFERENCES shops(id),

    exit_date DATE,

    shop_condition TEXT,
    damage_cost NUMERIC(12,2),

    bill_settlement_status VARCHAR(50),
    remaining_amount NUMERIC(12,2),
    refund_amount NUMERIC(12,2),

    reason TEXT,
    approved_by BIGINT,

    description TEXT
);

CREATE TABLE miscellaneous_income (
    id BIGSERIAL PRIMARY KEY,

    source VARCHAR(150),
    amount NUMERIC(12,2),
    received_date DATE,

    account_id BIGINT,
    description TEXT
);

CREATE TABLE accounts (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(150),
    type VARCHAR(50),
    currency VARCHAR(20),
    description TEXT
);

CREATE TABLE account_transactions (
    id BIGSERIAL PRIMARY KEY,

    account_id BIGINT REFERENCES accounts(id),

    type VARCHAR(10), -- credit/debit
    amount NUMERIC(12,2),

    reference_type VARCHAR(100),
    reference_id BIGINT,

    description TEXT,

    created_at TIMESTAMP DEFAULT NOW(),
    transaction_date TIMESTAMP DEFAULT NOW(),

    created_by BIGINT,

    balance_after_transaction NUMERIC(12,2)
);

CREATE TABLE cheques (
    id BIGSERIAL PRIMARY KEY,

    tenant_id BIGINT REFERENCES tenants(id),
    contract_id BIGINT REFERENCES contracts(id),

    bank_name VARCHAR(150),
    cheque_number VARCHAR(100),

    amount NUMERIC(12,2),

    issue_date DATE,
    due_date DATE,

    status VARCHAR(30),

    image TEXT,
    account_id BIGINT,

    bounce_reason TEXT,
    description TEXT
);

CREATE TABLE documents (
    id BIGSERIAL PRIMARY KEY,

    reference_table VARCHAR(100),
    reference_id BIGINT,

    file_type VARCHAR(100),
    file_path TEXT,

    uploaded_by BIGINT,
    uploaded_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(150),
    username VARCHAR(100) UNIQUE,
    email VARCHAR(150),
    password TEXT,
    status VARCHAR(30),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE roles (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100),
    description TEXT
);

CREATE TABLE permissions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100),
    description TEXT
);

CREATE TABLE role_permissions (
    role_id BIGINT REFERENCES roles(id),
    permission_id BIGINT REFERENCES permissions(id),
    PRIMARY KEY (role_id, permission_id)
);

CREATE TABLE user_roles (
    user_id BIGINT REFERENCES users(id),
    role_id BIGINT REFERENCES roles(id),
    PRIMARY KEY (user_id, role_id)
);

CREATE TABLE shareholders (
    id BIGSERIAL PRIMARY KEY,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(50),
    description TEXT
);

CREATE TABLE ownership_histories (
    id BIGSERIAL PRIMARY KEY,
    shareholder_id BIGINT REFERENCES shareholders(id),

    percentage NUMERIC(5,2),
    start_date DATE,
    end_date DATE
);

CREATE TABLE additional_investments (
    id BIGSERIAL PRIMARY KEY,
    shareholder_id BIGINT REFERENCES shareholders(id),

    amount NUMERIC(12,2),
    investment_date DATE,
    type VARCHAR(50),

    description TEXT
);

CREATE TABLE withdrawals (
    id BIGSERIAL PRIMARY KEY,

    shareholder_id BIGINT REFERENCES shareholders(id),
    account_id BIGINT REFERENCES accounts(id),

    amount NUMERIC(12,2),
    withdrawal_date DATE,

    source TEXT,
    description TEXT
);

CREATE TABLE audit_logs (
    id BIGSERIAL PRIMARY KEY,

    user_id BIGINT,

    action VARCHAR(100),
    table_name VARCHAR(100),
    record_id BIGINT,

    old_value JSONB,
    new_value JSONB,

    ip_address VARCHAR(100),
    device VARCHAR(100),

    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE notifications (
    id BIGSERIAL PRIMARY KEY,

    type VARCHAR(100),
    message TEXT,

    is_read BOOLEAN DEFAULT FALSE,

    priority VARCHAR(20),

    created_at TIMESTAMP DEFAULT NOW(),
    read_at TIMESTAMP,

    created_by BIGINT,

    resolved_at TIMESTAMP,

    reference_type VARCHAR(100),
    reference_id BIGINT
);
