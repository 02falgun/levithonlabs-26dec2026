-- Levithon Labs — Portfolio Database Schema & Security Policies
-- Run this migration in your Supabase SQL Editor (or via Supabase CLI).

-- 1. Helper extension for UUID generation
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 2. Portfolio Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title TEXT NOT NULL CHECK (char_length(trim(title)) > 0),
  client_name TEXT,
  industry TEXT,
  category TEXT NOT NULL DEFAULT 'Software Development',
  project_type TEXT,
  short_description TEXT NOT NULL DEFAULT '',
  description TEXT,
  overview TEXT,
  challenge TEXT,
  solution TEXT,
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
  tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  location TEXT,
  completion_date TEXT,
  live_url TEXT CHECK (live_url IS NULL OR live_url ~ '^https?://'),
  github_url TEXT CHECK (github_url IS NULL OR github_url ~ '^https?://'),
  publication_url TEXT CHECK (publication_url IS NULL OR publication_url ~ '^https?://'),
  cover_image TEXT CHECK (cover_image IS NULL OR cover_image ~ '^(https?://|/)'),
  client_logo TEXT CHECK (client_logo IS NULL OR client_logo ~ '^(https?://|/)'),
  gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
  video_url TEXT CHECK (video_url IS NULL OR video_url ~ '^https?://'),
  results JSONB NOT NULL DEFAULT '[]'::jsonb,
  testimonial JSONB,
  featured BOOLEAN NOT NULL DEFAULT false,
  display_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  seo_title TEXT,
  seo_description TEXT,
  og_image TEXT CHECK (og_image IS NULL OR og_image ~ '^(https?://|/)'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  published_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_projects_status_order
  ON public.projects (status, display_order ASC, published_at DESC);

CREATE INDEX IF NOT EXISTS idx_projects_featured
  ON public.projects (featured, status, display_order ASC);

-- 3. Automatic timestamp & published_at trigger
CREATE OR REPLACE FUNCTION public.handle_project_timestamps()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := now();
  IF NEW.status = 'published' AND (TG_OP = 'INSERT' OR OLD.status <> 'published' OR NEW.published_at IS NULL) THEN
    NEW.published_at := COALESCE(NEW.published_at, now());
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_projects_timestamps ON public.projects;
CREATE TRIGGER trg_projects_timestamps
  BEFORE INSERT OR UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_project_timestamps();

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Public can ONLY read published projects. Manage rows directly in Supabase Dashboard / SQL Editor.
DROP POLICY IF EXISTS "Public can read published projects" ON public.projects;
CREATE POLICY "Public can read published projects"
  ON public.projects
  FOR SELECT
  TO anon, authenticated
  USING (status = 'published');

-- 5. Storage bucket for portfolio media (raster images only, 5 MB limit)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-media',
  'portfolio-media',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

DROP POLICY IF EXISTS "Public can view portfolio media" ON storage.objects;
CREATE POLICY "Public can view portfolio media"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'portfolio-media');
