-- Moving off Supabase: CMS logins live here, and uploaded images are served
-- by the site from /uploads instead of Supabase Storage. Safe to run again.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS cms_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  -- bcrypt, the same format Supabase used, so existing passwords keep working
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Point every image link at the copied files
DO $$
DECLARE
  old TEXT := 'https://kqonhpbqnaubqbxbqkig.supabase.co/storage/v1/object/public/';
  col RECORD;
BEGIN
  FOR col IN
    SELECT table_name, column_name, data_type FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name IN ('blog_posts', 'portfolio_projects')
      AND data_type IN ('text', 'character varying', 'jsonb', 'json', 'ARRAY')
  LOOP
    IF col.data_type IN ('jsonb', 'json') THEN
      EXECUTE format('UPDATE public.%I SET %I = replace(%I::text, %L, %L)::%s WHERE %I::text LIKE %L',
        col.table_name, col.column_name, col.column_name, old, '/uploads/', col.data_type, col.column_name, '%' || old || '%');
    ELSIF col.data_type = 'ARRAY' THEN
      EXECUTE format('UPDATE public.%I SET %I = string_to_array(replace(array_to_string(%I, chr(31)), %L, %L), chr(31)) WHERE array_to_string(%I, chr(31)) LIKE %L',
        col.table_name, col.column_name, col.column_name, old, '/uploads/', col.column_name, '%' || old || '%');
    ELSE
      EXECUTE format('UPDATE public.%I SET %I = replace(%I, %L, %L) WHERE %I LIKE %L',
        col.table_name, col.column_name, col.column_name, old, '/uploads/', col.column_name, '%' || old || '%');
    END IF;
  END LOOP;
END $$;
