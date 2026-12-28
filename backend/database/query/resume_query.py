insert_resume = """
INSERT INTO resumes (filename, content_type, data, skills,title,category) VALUES (?, ?, ?, ?, ?, ?)
"""


select_resume_by_filename = "SELECT * FROM resumes where filename = ?"
select_resume_by_id = "SELECT * FROM resumes where id = ?"

get_resumes = """
    SELECT *
    FROM resumes
    ORDER BY id ASC
    LIMIT ? OFFSET ?
"""


count_resume_usage = """
SELECT
    r.id AS resume_id,
    r.title,
    COUNT(DISTINCT a.job_id) AS used,
    COUNT(DISTINCT CASE WHEN e.stage = 'techInterview' THEN a.job_id END) AS interviewed,
    COUNT(DISTINCT CASE WHEN e.stage = 'offer' THEN a.job_id END) AS offers
FROM applications a
INNER JOIN resumes r ON r.id = a.resume_id
LEFT JOIN job_events e ON e.job_id = a.job_id
GROUP BY r.id
"""


delete_resume = """
DELETE FROM resumes WHERE id = ?
"""
