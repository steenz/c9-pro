# Supabase Storage Bucket Setup
# Run this in the Supabase SQL Editor after creating your project

-- Create media storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

-- Create avatars storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

-- Create artwork storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('artwork', 'artwork', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies: only authenticated users can upload
-- Media bucket
CREATE POLICY "Authenticated users can upload media" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'media');

CREATE POLICY "Public can read media" ON storage.objects
  FOR SELECT USING (bucket_id = 'media');

CREATE POLICY "Users can delete own media" ON storage.objects
  FOR DELETE TO authenticated USING (bucket_id = 'media' AND owner = auth.uid());

-- Avatars bucket
CREATE POLICY "Authenticated users can upload avatars" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'avatars');

CREATE POLICY "Public can read avatars" ON storage.objects
  FOR SELECT USING (bucket_id = 'avatars');

-- Artwork bucket
CREATE POLICY "Authenticated users can upload artwork" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'artwork');

CREATE POLICY "Public can read artwork" ON storage.objects
  FOR SELECT USING (bucket_id = 'artwork');
