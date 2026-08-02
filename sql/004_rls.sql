-- ============================================
-- SC Amulets
-- 004_rls.sql
-- Row Level Security (RLS)
-- ============================================

BEGIN;

-- Enable RLS
ALTER TABLE amulets ENABLE ROW LEVEL SECURITY;
ALTER TABLE amulet_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE ceremonies ENABLE ROW LEVEL SECURITY;
ALTER TABLE ceremony_persons ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Public can view amulets"
ON amulets
FOR SELECT
USING (true);

CREATE POLICY "Public can view amulet images"
ON amulet_images
FOR SELECT
USING (true);

CREATE POLICY "Public can view certificates"
ON certificates
FOR SELECT
USING (true);

CREATE POLICY "Public can view ceremonies"
ON ceremonies
FOR SELECT
USING (true);

CREATE POLICY "Public can view ceremony persons"
ON ceremony_persons
FOR SELECT
USING (true);

-- Authenticated users can manage data
CREATE POLICY "Authenticated users manage amulets"
ON amulets
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Authenticated users manage amulet images"
ON amulet_images
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Authenticated users manage certificates"
ON certificates
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Authenticated users manage ceremonies"
ON ceremonies
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Authenticated users manage ceremony persons"
ON ceremony_persons
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

COMMIT;