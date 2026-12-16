CREATE TABLE insurance_case (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    kind VARCHAR(20) NOT NULL,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL,
    phone VARCHAR(40) NOT NULL,
    postal_code VARCHAR(12),
    locality VARCHAR(80),
    payment_method VARCHAR(20),
    occurred_at VARCHAR(40),
    street VARCHAR(160),
    narrative VARCHAR(4000),
    third_phone VARCHAR(40),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT insurance_case_kind_check CHECK (kind IN ('auto', 'moto', 'siniestro')),
    CONSTRAINT insurance_case_payment_check CHECK (payment_method IS NULL OR payment_method IN ('tarjeta', 'cbu', 'cuponera'))
);

CREATE TABLE insurance_file (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    case_id BIGINT NOT NULL REFERENCES insurance_case (id) ON DELETE CASCADE,
    slot VARCHAR(40) NOT NULL,
    stored_name VARCHAR(80) NOT NULL UNIQUE,
    sort_order INTEGER NOT NULL
);

CREATE INDEX insurance_file_case_idx ON insurance_file (case_id, sort_order);
