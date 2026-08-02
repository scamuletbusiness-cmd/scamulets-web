-- SC Amulets Database Schema v2.0
-- =====================================================
-- SC Amulets Database Schema v2.0
-- Production Version
-- Database : PostgreSQL / Supabase
-- =====================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =====================================================
-- ENUM TYPES
-- =====================================================

CREATE TYPE amulet_status AS ENUM (
    'draft',
    'available',
    'reserved',
    'sold',
    'archived'
);

CREATE TYPE image_type AS ENUM (
    'cover',
    'front',
    'back',
    'side',
    'detail',
    'certificate',
    'gallery'
);

CREATE TYPE certificate_type AS ENUM (
    'authentication',
    'competition',
    'grading',
    'other'
);

CREATE TYPE certificate_result AS ENUM (
    'pending',
    'passed',
    'failed'
);

-- =====================================================
-- UPDATED_AT TRIGGER FUNCTION
-- =====================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS
$$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$
LANGUAGE plpgsql;


-- =====================================================
-- MASTER TABLES
-- =====================================================

CREATE TABLE provinces (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_th VARCHAR(100) NOT NULL UNIQUE,
    name_en VARCHAR(100),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_th VARCHAR(100) NOT NULL UNIQUE,
    name_en VARCHAR(100),
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE materials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_th VARCHAR(100) NOT NULL UNIQUE,
    name_en VARCHAR(100),
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE finishes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_th VARCHAR(100) NOT NULL UNIQUE,
    name_en VARCHAR(100),
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE historical_periods (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_th VARCHAR(150) NOT NULL UNIQUE,
    name_en VARCHAR(150),
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_th VARCHAR(255) NOT NULL UNIQUE,
    name_en VARCHAR(255),
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE temples (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_th VARCHAR(255) NOT NULL,
    name_en VARCHAR(255),
    province_id UUID,
    organization_id UUID,
    address TEXT,
    latitude NUMERIC(10,7),
    longitude NUMERIC(10,7),
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE persons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title_th VARCHAR(100),
    first_name_th VARCHAR(150) NOT NULL,
    last_name_th VARCHAR(150),
    title_en VARCHAR(100),
    first_name_en VARCHAR(150),
    last_name_en VARCHAR(150),
    alias_name VARCHAR(255),
    temple_id UUID,
    birth_year_be INTEGER,
    death_year_be INTEGER,
    biography TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- =====================================================
-- TRANSACTION TABLES
-- =====================================================

CREATE TABLE amulets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    code VARCHAR(100) NOT NULL UNIQUE,

    name_th VARCHAR(255) NOT NULL,
    name_en VARCHAR(255),

    category_id UUID,
    temple_id UUID,
    historical_period_id UUID,

    year_be INTEGER,

    material_id UUID,
    finish_id UUID,

    width_mm NUMERIC(8,2) CHECK (width_mm >= 0),
    height_mm NUMERIC(8,2) CHECK (height_mm >= 0),
    thickness_mm NUMERIC(8,2) CHECK (thickness_mm >= 0),
    weight_g NUMERIC(8,2) CHECK (weight_g >= 0),

    quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity >= 0),

    status amulet_status NOT NULL DEFAULT 'available',

    description TEXT,
    remarks TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE ceremonies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    code VARCHAR(100) UNIQUE,

    name_th VARCHAR(255) NOT NULL,
    name_en VARCHAR(255),

    temple_id UUID,

    ceremony_date DATE,

    year_be INTEGER,

    description TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE ceremony_persons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    ceremony_id UUID NOT NULL,

    person_id UUID NOT NULL,

    role VARCHAR(100),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (ceremony_id, person_id)
);
CREATE TABLE amulet_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    amulet_id UUID NOT NULL,

    image_type image_type NOT NULL,

    image_url TEXT NOT NULL,

    display_order INTEGER NOT NULL DEFAULT 1,

    is_primary BOOLEAN NOT NULL DEFAULT FALSE,

    caption TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    amulet_id UUID NOT NULL,

    certificate_type certificate_type NOT NULL,

    certificate_result certificate_result NOT NULL DEFAULT 'pending',

    certificate_number VARCHAR(100),

    organization_id UUID,

    issue_date DATE,

    expire_date DATE,

    notes TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- =====================================================
-- FOREIGN KEYS
-- =====================================================

ALTER TABLE temples
ADD CONSTRAINT fk_temples_province
FOREIGN KEY (province_id)
REFERENCES provinces(id);

ALTER TABLE temples
ADD CONSTRAINT fk_temples_organization
FOREIGN KEY (organization_id)
REFERENCES organizations(id);

ALTER TABLE persons
ADD CONSTRAINT fk_persons_temple
FOREIGN KEY (temple_id)
REFERENCES temples(id);

ALTER TABLE amulets
ADD CONSTRAINT fk_amulets_category
FOREIGN KEY (category_id)
REFERENCES categories(id);

ALTER TABLE amulets
ADD CONSTRAINT fk_amulets_temple
FOREIGN KEY (temple_id)
REFERENCES temples(id);

ALTER TABLE amulets
ADD CONSTRAINT fk_amulets_period
FOREIGN KEY (historical_period_id)
REFERENCES historical_periods(id);

ALTER TABLE amulets
ADD CONSTRAINT fk_amulets_material
FOREIGN KEY (material_id)
REFERENCES materials(id);

ALTER TABLE amulets
ADD CONSTRAINT fk_amulets_finish
FOREIGN KEY (finish_id)
REFERENCES finishes(id);

ALTER TABLE ceremonies
ADD CONSTRAINT fk_ceremonies_temple
FOREIGN KEY (temple_id)
REFERENCES temples(id);

ALTER TABLE ceremony_persons
ADD CONSTRAINT fk_cp_ceremony
FOREIGN KEY (ceremony_id)
REFERENCES ceremonies(id)
ON DELETE CASCADE;

ALTER TABLE ceremony_persons
ADD CONSTRAINT fk_cp_person
FOREIGN KEY (person_id)
REFERENCES persons(id);

ALTER TABLE amulet_images
ADD CONSTRAINT fk_images_amulet
FOREIGN KEY (amulet_id)
REFERENCES amulets(id)
ON DELETE CASCADE;

ALTER TABLE certificates
ADD CONSTRAINT fk_certificates_amulet
FOREIGN KEY (amulet_id)
REFERENCES amulets(id)
ON DELETE CASCADE;

ALTER TABLE certificates
ADD CONSTRAINT fk_certificates_org
FOREIGN KEY (organization_id)
REFERENCES organizations(id);
-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX idx_amulets_code
ON amulets(code);

CREATE INDEX idx_amulets_category
ON amulets(category_id);

CREATE INDEX idx_amulets_temple
ON amulets(temple_id);

CREATE INDEX idx_amulets_material
ON amulets(material_id);

CREATE INDEX idx_amulets_finish
ON amulets(finish_id);

CREATE INDEX idx_amulets_status
ON amulets(status);

CREATE INDEX idx_ceremonies_temple
ON ceremonies(temple_id);

CREATE INDEX idx_ceremony_persons_ceremony
ON ceremony_persons(ceremony_id);

CREATE INDEX idx_ceremony_persons_person
ON ceremony_persons(person_id);

CREATE INDEX idx_images_amulet
ON amulet_images(amulet_id);

CREATE INDEX idx_certificates_amulet
ON certificates(amulet_id);

CREATE INDEX idx_certificates_org
ON certificates(organization_id);

CREATE INDEX idx_temples_province
ON temples(province_id);

CREATE INDEX idx_persons_temple
ON persons(temple_id);
-- =====================================================
-- UPDATED_AT TRIGGERS
-- =====================================================

CREATE TRIGGER trg_provinces_updated_at
BEFORE UPDATE ON provinces
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_categories_updated_at
BEFORE UPDATE ON categories
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_materials_updated_at
BEFORE UPDATE ON materials
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_finishes_updated_at
BEFORE UPDATE ON finishes
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_historical_periods_updated_at
BEFORE UPDATE ON historical_periods
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_organizations_updated_at
BEFORE UPDATE ON organizations
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_temples_updated_at
BEFORE UPDATE ON temples
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_persons_updated_at
BEFORE UPDATE ON persons
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_amulets_updated_at
BEFORE UPDATE ON amulets
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_ceremonies_updated_at
BEFORE UPDATE ON ceremonies
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_certificates_updated_at
BEFORE UPDATE ON certificates
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();