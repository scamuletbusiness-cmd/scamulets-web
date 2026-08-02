-- ============================================
-- SC Amulets
-- 003_storage.sql
-- Supabase Storage Buckets
-- ============================================

BEGIN;

-- Create bucket for amulet images
INSERT INTO storage.buckets (
    id,
    name,
    public,
    file_size_limit,
    allowed_mime_types
)
VALUES (
    'amulet-images',
    'amulet-images',
    true,
    10485760,
    ARRAY[
        'image/jpeg',
        'image/png',
        'image/webp'
    ]
)
ON CONFLICT (id) DO NOTHING;

-- Create bucket for certificates
INSERT INTO storage.buckets (
    id,
    name,
    public,
    file_size_limit,
    allowed_mime_types
)
VALUES (
    'certificates',
    'certificates',
    true,
    10485760,
    ARRAY[
        'image/jpeg',
        'image/png',
        'image/webp',
        'application/pdf'
    ]
)
ON CONFLICT (id) DO NOTHING;

COMMIT;