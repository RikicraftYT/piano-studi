-- Tabella per sincronizzare i progressi del piano di studi tra dispositivi.
-- Da eseguire una volta nel SQL Editor del progetto Neon, dopo aver attivato
-- la Data API con Neon Auth (Managed Better Auth).
--
-- Una riga per utente; con la Row-Level Security ognuno legge e scrive solo
-- la propria riga. auth.user_id() è l'id dell'utente collegato (claim "sub"
-- del token di accesso).

CREATE TABLE IF NOT EXISTS progressi (
  user_id    text PRIMARY KEY DEFAULT (auth.user_id()),
  dati       jsonb NOT NULL,
  aggiornato timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE progressi ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS propri_progressi ON progressi;
CREATE POLICY propri_progressi ON progressi
  FOR ALL TO authenticated
  USING (auth.user_id() = user_id)
  WITH CHECK (auth.user_id() = user_id);

-- Permessi per gli utenti collegati (servono anche se in console non è stato
-- spuntato «Grant public schema access»; se lo era, non fanno danni).
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT, INSERT, UPDATE ON progressi TO authenticated;

-- Limite di dimensione dei dati di ogni utente (512 KB, ampiamente sufficiente):
-- chiunque può registrarsi, così nessuno può riempire il database.
ALTER TABLE progressi DROP CONSTRAINT IF EXISTS dati_dimensione;
ALTER TABLE progressi ADD CONSTRAINT dati_dimensione CHECK (pg_column_size(dati) < 524288);
