CREATE TABLE IF NOT EXISTS quiz_completions (
  completion_id uuid PRIMARY KEY,
  answer_ids jsonb NOT NULL,
  result_code text NOT NULL,
  completed_at timestamptz NOT NULL DEFAULT now()
);
