-- ============================================
-- SC Amulets
-- 005_views.sql
-- Database Views
-- ============================================

BEGIN;

CREATE OR REPLACE VIEW v_amulet_details AS
SELECT
    a.id,
    a.code,
    a.name,
    c.name AS category,
    t.name AS temple,
    p.name AS province,
    pe.name AS primary_monk,
    hp.name AS historical_period,
    m.name AS material,
    f.name AS finish,
    a.year_be,
    a.year_ce,
    a.created_at,
    a.updated_at
FROM amulets a
LEFT JOIN categories c
    ON a.category_id = c.id
LEFT JOIN temples t
    ON a.temple_id = t.id
LEFT JOIN provinces p
    ON t.province_id = p.id
LEFT JOIN persons pe
    ON a.primary_monk_id = pe.id
LEFT JOIN historical_periods hp
    ON a.historical_period_id = hp.id
LEFT JOIN materials m
    ON a.material_id = m.id
LEFT JOIN finishes f
    ON a.finish_id = f.id;

CREATE OR REPLACE VIEW v_certificate_details AS
SELECT
    c.id,
    c.certificate_number,
    c.issue_date,
    o.name AS organization,
    a.code AS amulet_code,
    a.name AS amulet_name
FROM certificates c
LEFT JOIN organizations o
    ON c.organization_id = o.id
LEFT JOIN amulets a
    ON c.amulet_id = a.id;

COMMIT;