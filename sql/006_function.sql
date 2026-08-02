-- =====================================================
-- SC Amulets
-- 006_functions.sql
-- Production Version
-- =====================================================

BEGIN;

-- =====================================================
-- Generate Next Amulet Code
-- =====================================================

CREATE OR REPLACE FUNCTION generate_amulet_code()
RETURNS TEXT
LANGUAGE plpgsql
AS $$
DECLARE
    next_number INTEGER;
BEGIN
    SELECT COUNT(*) + 1
    INTO next_number
    FROM amulets;

    RETURN 'SC-' || LPAD(next_number::TEXT,6,'0');
END;
$$;


-- =====================================================
-- Image Count
-- =====================================================

CREATE OR REPLACE FUNCTION amulet_image_count(
    p_amulet UUID
)
RETURNS INTEGER
LANGUAGE SQL
STABLE
AS $$
SELECT COUNT(*)
FROM amulet_images
WHERE amulet_id = p_amulet;
$$;


-- =====================================================
-- Cover Image
-- =====================================================

CREATE OR REPLACE FUNCTION amulet_cover_image(
    p_amulet UUID
)
RETURNS TEXT
LANGUAGE SQL
STABLE
AS $$
SELECT image_url
FROM amulet_images
WHERE amulet_id = p_amulet
ORDER BY
    is_primary DESC,
    display_order ASC,
    created_at ASC
LIMIT 1;
$$;


-- =====================================================
-- Temple Name
-- =====================================================

CREATE OR REPLACE FUNCTION temple_name(
    p_id UUID
)
RETURNS TEXT
LANGUAGE SQL
STABLE
AS $$
SELECT name_th
FROM temples
WHERE id = p_id;
$$;


-- =====================================================
-- Category Name
-- =====================================================

CREATE OR REPLACE FUNCTION category_name(
    p_id UUID
)
RETURNS TEXT
LANGUAGE SQL
STABLE
AS $$
SELECT name_th
FROM categories
WHERE id = p_id;
$$;


-- =====================================================
-- Province Name
-- =====================================================

CREATE OR REPLACE FUNCTION province_name(
    p_id UUID
)
RETURNS TEXT
LANGUAGE SQL
STABLE
AS $$
SELECT name_th
FROM provinces
WHERE id = p_id;
$$;


-- =====================================================
-- Organization Name
-- =====================================================

CREATE OR REPLACE FUNCTION organization_name(
    p_id UUID
)
RETURNS TEXT
LANGUAGE SQL
STABLE
AS $$
SELECT name_th
FROM organizations
WHERE id = p_id;
$$;


COMMIT;