USE student_management_db;

-- Total students, courses, and enrollments
SELECT COUNT(*) AS total_students FROM students;
SELECT COUNT(*) AS total_courses FROM courses;
SELECT COUNT(*) AS total_enrollments FROM enrollments;

-- Course credit statistics: total, average, minimum, and maximum credits
SELECT
    SUM(credits) AS total_credits,
    AVG(credits) AS avg_credits,
    MIN(credits) AS min_credits,
    MAX(credits) AS max_credits
FROM courses;

-- Shortest and longest course duration in months
SELECT
    MIN(duration_months) AS shortest_duration,
    MAX(duration_months) AS longest_duration,
    AVG(duration_months) AS avg_duration
FROM courses;
-- Count how many students are in each city (only cities with 1 or more students)
SELECT
    city,
    COUNT(*) AS student_count
FROM students
GROUP BY city
HAVING COUNT(*) >= 1
ORDER BY student_count DESC, city ASC;

-- Count enrollments per course and show only courses with at least 1 enrollment
SELECT
    course_id,
    COUNT(*) AS enrollment_count
FROM enrollments
GROUP BY course_id
HAVING COUNT(*) >= 1;

-- Total credits by course duration (filtered to multi-month courses)
SELECT
    duration_months,
    COUNT(*) AS course_count,
    SUM(credits) AS total_credits
FROM courses
GROUP BY duration_months
HAVING SUM(credits) >= 12;
-- INNER JOIN across enrollments, students, and courses
SELECT
    e.enrollment_id,
    s.full_name AS student_name,
    s.city,
    c.course_code,
    c.course_name,
    c.credits,
    e.status,
    e.enrollment_date
FROM enrollments e
INNER JOIN students s ON e.student_id = s.student_id
INNER JOIN courses c ON e.course_id = c.course_id
ORDER BY e.enrollment_id;

-- LEFT JOIN to include all students even if a student has no enrollments yet
SELECT
    s.student_id,
    s.full_name,
    s.city,
    COUNT(e.enrollment_id) AS courses_enrolled
FROM students s
LEFT JOIN enrollments e ON s.student_id = e.student_id
GROUP BY s.student_id, s.full_name, s.city
ORDER BY s.student_id;
-- Find courses with credits above the average course credits
SELECT course_id, course_code, course_name, credits
FROM courses
WHERE credits > (
    SELECT AVG(credits) FROM courses
);

-- Find students who currently have at least one enrollment
SELECT student_id, full_name, email, city
FROM students
WHERE student_id IN (
    SELECT DISTINCT student_id FROM enrollments
);

-- Find students who do NOT have any enrollment records yet
SELECT student_id, full_name, email, city
FROM students
WHERE student_id NOT IN (
    SELECT DISTINCT student_id
    FROM enrollments
    WHERE student_id IS NOT NULL
);
-- Check for duplicate student emails or names
SELECT email, COUNT(*) AS occurrences
FROM students
GROUP BY email
HAVING COUNT(*) > 1;

SELECT full_name, COUNT(*) AS occurrences
FROM students
GROUP BY full_name
HAVING COUNT(*) > 1;

-- Check if a student is enrolled in the same course more than once
SELECT student_id, course_id, COUNT(*) AS duplicate_enrollments
FROM enrollments
GROUP BY student_id, course_id
HAVING COUNT(*) > 1;

-- Inspect indexes and foreign keys on your tables
SHOW INDEX FROM students;
SHOW INDEX FROM courses;
SHOW INDEX FROM enrollments;