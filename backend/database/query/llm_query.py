insert_llm_cache_id = """
INSERT INTO llm_cache (cache_key, message) VALUES (?,?)
"""

get_llm_cache_id = """
SELECT * FROM llm_cache where cache_key = ?
"""

insert_llm_model = """
INSERT INTO llm_profile_table (id, model, reasoning_effort) VALUES (1, ?, ?)
ON CONFLICT(id) DO UPDATE SET
  model = excluded.model,
  reasoning_effort = excluded.reasoning_effort;
"""

get_llm_model = "SELECT model, reasoning_effort FROM llm_profile_table WHERE id = 1;"
