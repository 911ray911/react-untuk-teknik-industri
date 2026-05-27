-- SQL di Supabase Dashboard
ALTER TABLE material
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Pengguna lihat material sendiri"
  ON material FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Pengguna edit material sendiri"
  ON material FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Pengguna insert material"
  ON material FOR INSERT
  WITH CHECK (auth.uid() = user_id);
