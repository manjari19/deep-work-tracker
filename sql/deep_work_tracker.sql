CREATE TABLE projects (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL,
    category    TEXT NOT NULL, -- e.g. 'coding', 'writing', 'learning', 'design'
    color_hex   TEXT,
    archived_at TEXT  -- ISO date, NULL if active
);

CREATE TABLE sessions (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id       INTEGER NOT NULL REFERENCES projects(id),
    started_at       TEXT NOT NULL,  -- ISO 8601: '2025-06-01 09:15:00'
    ended_at         TEXT NOT NULL,
    planned_duration INTEGER,        -- minutes, what you intended
    energy_before    INTEGER CHECK(energy_before BETWEEN 1 AND 5),
    energy_after     INTEGER CHECK(energy_after  BETWEEN 1 AND 5),
    flow_rating      INTEGER CHECK(flow_rating   BETWEEN 1 AND 5), -- how "in the zone" you felt
    notes            TEXT
);

CREATE TABLE distractions (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id  INTEGER NOT NULL REFERENCES sessions(id),
    occurred_at TEXT NOT NULL,
    type        TEXT NOT NULL, -- 'phone', 'notification', 'person', 'thought', 'other'
    description TEXT
);

CREATE TABLE session_tags (
    session_id  INTEGER NOT NULL REFERENCES sessions(id),
    tag         TEXT NOT NULL,
    PRIMARY KEY (session_id, tag)
);


-- ============================================================
-- SAMPLE DATA — projects
-- ============================================================

INSERT INTO projects (name, category, color_hex) VALUES
    ('Portfolio SQL Project',  'coding',   '#4A90D9'),
    ('Side App Backend',       'coding',   '#7B68EE'),
    ('Tech Blog',              'writing',  '#50C878'),
    ('System Design Course',   'learning', '#FFB347'),
    ('Resume & Job Apps',      'writing',  '#FF6B6B'),
    ('Read: Deep Work (book)', 'learning', '#DDA0DD');


-- ============================================================
-- SAMPLE DATA — sessions (10 weeks of realistic data)
-- ============================================================

INSERT INTO sessions (project_id, started_at, ended_at, planned_duration, energy_before, energy_after, flow_rating, notes) VALUES
-- Week 1
(1, '2025-04-07 09:00:00', '2025-04-07 10:45:00', 90,  4, 4, 4, 'Schema design, felt solid'),
(4, '2025-04-07 14:00:00', '2025-04-07 14:40:00', 60,  3, 2, 2, 'Tired after lunch, cut short'),
(2, '2025-04-08 09:30:00', '2025-04-08 11:15:00', 90,  4, 5, 5, 'Great flow, nailed the auth module'),
(3, '2025-04-08 15:00:00', '2025-04-08 15:50:00', 60,  3, 3, 3, NULL),
(1, '2025-04-09 10:00:00', '2025-04-09 11:30:00', 90,  5, 4, 4, 'Sample data generation'),
(4, '2025-04-10 09:00:00', '2025-04-10 10:00:00', 60,  4, 4, 4, 'CAP theorem deep dive'),
(2, '2025-04-11 09:00:00', '2025-04-11 10:30:00', 90,  3, 4, 3, 'API endpoints, some interruptions'),

-- Week 2
(1, '2025-04-14 08:45:00', '2025-04-14 10:30:00', 90,  5, 5, 5, 'Best session so far — pure flow'),
(3, '2025-04-14 14:00:00', '2025-04-14 14:45:00', 60,  2, 3, 2, 'Hard to get started'),
(5, '2025-04-15 09:00:00', '2025-04-15 10:00:00', 60,  4, 3, 3, 'Updated resume, researched companies'),
(2, '2025-04-15 11:00:00', '2025-04-15 12:30:00', 90,  4, 5, 4, NULL),
(4, '2025-04-16 09:30:00', '2025-04-16 11:00:00', 90,  4, 4, 5, 'Consistency patterns, clicked today'),
(1, '2025-04-17 09:00:00', '2025-04-17 10:45:00', 90,  3, 4, 4, 'Window functions section'),
(6, '2025-04-18 16:00:00', '2025-04-18 17:00:00', 60,  3, 4, 3, 'Evening reading, decent focus'),

-- Week 3
(2, '2025-04-21 09:15:00', '2025-04-21 11:00:00', 90,  5, 5, 5, 'Refactored the whole DB layer — loved it'),
(1, '2025-04-22 10:00:00', '2025-04-22 11:30:00', 90,  4, 4, 4, 'CTEs and subqueries section'),
(5, '2025-04-22 14:00:00', '2025-04-22 14:50:00', 60,  3, 3, 2, 'Cover letters, draining'),
(3, '2025-04-23 09:00:00', '2025-04-23 10:30:00', 90,  4, 4, 4, 'First full draft of SQL article'),
(4, '2025-04-24 09:00:00', '2025-04-24 09:50:00', 60,  3, 3, 3, NULL),
(6, '2025-04-25 20:00:00', '2025-04-25 20:45:00', 45,  3, 4, 3, 'Night reading'),

-- Week 4
(2, '2025-04-28 08:30:00', '2025-04-28 10:30:00', 120, 5, 5, 5, 'Caching layer — in the zone all session'),
(1, '2025-04-28 14:00:00', '2025-04-28 15:15:00', 75,  3, 4, 4, 'Wrote 8 analytical queries'),
(3, '2025-04-29 09:00:00', '2025-04-29 10:00:00', 60,  4, 3, 3, 'Editing pass on SQL article'),
(5, '2025-04-29 11:00:00', '2025-04-29 11:40:00', 60,  3, 2, 2, 'Job apps, felt tedious'),
(4, '2025-04-30 09:30:00', '2025-04-30 10:30:00', 60,  4, 4, 4, 'Replication strategies'),

-- Week 5
(2, '2025-05-05 09:00:00', '2025-05-05 10:45:00', 90,  4, 5, 5, 'Payment integration, great session'),
(1, '2025-05-06 10:00:00', '2025-05-06 11:30:00', 90,  4, 4, 4, 'Polishing queries for portfolio'),
(3, '2025-05-07 09:30:00', '2025-05-07 10:30:00', 60,  3, 4, 3, NULL),
(6, '2025-05-07 20:00:00', '2025-05-07 20:50:00', 60,  3, 3, 3, 'Slow reading night'),
(4, '2025-05-08 09:00:00', '2025-05-08 10:15:00', 75,  5, 5, 5, 'Load balancing — everything clicked'),
(5, '2025-05-09 09:00:00', '2025-05-09 09:45:00', 60,  3, 3, 2, 'More applications'),

-- Week 6
(2, '2025-05-12 08:45:00', '2025-05-12 10:45:00', 120, 5, 5, 5, 'Best coding session ever — shipped major feature'),
(1, '2025-05-13 09:00:00', '2025-05-13 10:30:00', 90,  4, 4, 4, NULL),
(3, '2025-05-14 10:00:00', '2025-05-14 11:00:00', 60,  4, 4, 4, 'Article published today'),
(4, '2025-05-15 09:00:00', '2025-05-15 10:00:00', 60,  3, 4, 3, 'Sharding concepts'),
(6, '2025-05-16 19:00:00', '2025-05-16 19:45:00', 60,  4, 4, 4, 'Good evening session'),

-- Week 7
(2, '2025-05-19 09:00:00', '2025-05-19 10:30:00', 90,  4, 4, 4, 'Testing suite'),
(5, '2025-05-20 10:00:00', '2025-05-20 10:45:00', 60,  3, 3, 3, NULL),
(1, '2025-05-21 09:15:00', '2025-05-21 10:45:00', 90,  5, 5, 5, 'README and project wrap-up'),
(3, '2025-05-22 09:00:00', '2025-05-22 10:00:00', 60,  3, 3, 3, 'Brainstorming next article'),
(4, '2025-05-23 09:00:00', '2025-05-23 10:30:00', 90,  4, 4, 4, 'Finished course — great feeling'),

-- Week 8
(2, '2025-05-26 09:30:00', '2025-05-26 11:00:00', 90,  4, 5, 4, 'Deployment prep'),
(3, '2025-05-27 09:00:00', '2025-05-27 10:30:00', 90,  4, 4, 4, 'New article draft: window functions'),
(6, '2025-05-28 20:00:00', '2025-05-28 21:00:00', 60,  3, 4, 3, NULL),
(5, '2025-05-29 10:00:00', '2025-05-29 10:50:00', 60,  3, 3, 2, 'Interview prep'),
(2, '2025-05-30 09:00:00', '2025-05-30 11:00:00', 120, 5, 5, 5, 'Shipped to prod!'),

-- Week 9
(3, '2025-06-02 09:30:00', '2025-06-02 11:00:00', 90,  4, 5, 4, 'Window functions article — solid draft'),
(5, '2025-06-03 10:00:00', '2025-06-03 10:45:00', 60,  4, 3, 3, 'Reached out to 5 companies'),
(2, '2025-06-04 09:00:00', '2025-06-04 10:30:00', 90,  4, 4, 4, 'Post-launch bug fixes'),
(6, '2025-06-05 20:00:00', '2025-06-05 20:45:00', 60,  3, 4, 3, NULL),
(3, '2025-06-06 09:00:00', '2025-06-06 10:00:00', 60,  4, 4, 4, 'Published window functions article'),

-- Week 10
(2, '2025-06-09 09:00:00', '2025-06-09 10:30:00', 90,  5, 5, 5, 'New feature ideation + spike'),
(5, '2025-06-10 10:00:00', '2025-06-10 10:40:00', 60,  3, 4, 3, 'Phone screen prep'),
(3, '2025-06-11 09:30:00', '2025-06-11 10:30:00', 60,  4, 4, 4, 'Outlining next 3 article ideas'),
(2, '2025-06-12 09:00:00', '2025-06-12 11:00:00', 120, 5, 5, 5, 'Architecture redesign — incredible flow');


-- ============================================================
-- SAMPLE DATA — distractions
-- ============================================================

INSERT INTO distractions (session_id, occurred_at, type, description) VALUES
(2,  '2025-04-07 14:20:00', 'notification', 'Slack message'),
(2,  '2025-04-07 14:30:00', 'phone',        'Checked phone'),
(7,  '2025-04-11 09:40:00', 'person',       'Roommate asked a question'),
(7,  '2025-04-11 10:10:00', 'notification', 'Email popup'),
(9,  '2025-04-14 14:15:00', 'thought',      'Remembered an errand, wrote it down'),
(10, '2025-04-15 09:30:00', 'phone',        'Checked messages'),
(17, '2025-04-22 14:20:00', 'notification', 'News alert'),
(17, '2025-04-22 14:35:00', 'phone',        'Replied to a text'),
(24, '2025-04-29 11:10:00', 'thought',      'Distracted thinking about project scope'),
(31, '2025-05-09 09:20:00', 'notification', 'Email'),
(35, '2025-05-15 09:25:00', 'person',       'Phone call from family'),
(40, '2025-05-20 10:20:00', 'notification', 'Slack'),
(40, '2025-05-20 10:35:00', 'phone',        'Checked social media'),
(44, '2025-05-29 10:10:00', 'thought',      'Second-guessing interview answers'),
(48, '2025-06-03 10:15:00', 'notification', 'Calendar reminder'),
(53, '2025-06-10 10:20:00', 'phone',        'Quick scroll, bad idea');


-- ============================================================
-- SAMPLE DATA — tags
-- ============================================================

INSERT INTO session_tags (session_id, tag) VALUES
(1,  'sql'), (1,  'schema'),
(2,  'backend'), (2,  'auth'),
(3,  'writing'), (3,  'draft'),
(5,  'sql'), (5,  'data'),
(8,  'sql'), (8,  'flow-state'),
(11, 'backend'), (11, 'api'),
(12, 'learning'), (12, 'flow-state'),
(15, 'backend'), (15, 'flow-state'), (15, 'refactor'),
(16, 'sql'), (16, 'cte'),
(18, 'writing'), (18, 'draft'),
(21, 'backend'), (21, 'flow-state'), (21, 'caching'),
(26, 'backend'), (26, 'flow-state'),
(30, 'learning'), (30, 'flow-state'),
(32, 'backend'), (32, 'flow-state'),
(37, 'sql'), (37, 'portfolio'),
(45, 'backend'), (45, 'shipped'),
(50, 'writing'), (50, 'draft'),
(54, 'backend'), (54, 'flow-state'),
(56, 'backend'), (56, 'flow-state');


-- ============================================================
-- QUERIES
-- ============================================================

-- ── 1. Total focus time per project (all time) ──────────────
SELECT
    p.name                                              AS project,
    p.category,
    COUNT(*)                                            AS sessions,
    ROUND(SUM((JULIANDAY(s.ended_at) - JULIANDAY(s.started_at)) * 1440))
                                                        AS total_minutes,
    ROUND(AVG((JULIANDAY(s.ended_at) - JULIANDAY(s.started_at)) * 1440))
                                                        AS avg_minutes_per_session
FROM sessions s
JOIN projects p ON p.id = s.project_id
GROUP BY p.id
ORDER BY total_minutes DESC;


-- ── 2. Peak focus hours (when do your best sessions happen?) ─
SELECT
    CAST(STRFTIME('%H', started_at) AS INTEGER)         AS hour_of_day,
    COUNT(*)                                            AS sessions,
    ROUND(AVG(flow_rating), 2)                          AS avg_flow,
    ROUND(AVG((JULIANDAY(ended_at) - JULIANDAY(started_at)) * 1440))
                                                        AS avg_duration_mins
FROM sessions
GROUP BY hour_of_day
ORDER BY avg_flow DESC;


-- ── 3. Day-of-week breakdown ─────────────────────────────────
SELECT
    CASE CAST(STRFTIME('%w', started_at) AS INTEGER)
        WHEN 0 THEN 'Sunday'    WHEN 1 THEN 'Monday'
        WHEN 2 THEN 'Tuesday'   WHEN 3 THEN 'Wednesday'
        WHEN 4 THEN 'Thursday'  WHEN 5 THEN 'Friday'
        WHEN 6 THEN 'Saturday'
    END                                                 AS day_of_week,
    COUNT(*)                                            AS sessions,
    ROUND(AVG(flow_rating), 2)                          AS avg_flow,
    ROUND(SUM((JULIANDAY(ended_at) - JULIANDAY(started_at)) * 1440))
                                                        AS total_minutes
FROM sessions
GROUP BY STRFTIME('%w', started_at)
ORDER BY CAST(STRFTIME('%w', started_at) AS INTEGER);


-- ── 4. Rolling 7-day focus time (trend over time) ────────────
WITH daily AS (
    SELECT
        DATE(started_at)                                AS day,
        SUM((JULIANDAY(ended_at) - JULIANDAY(started_at)) * 1440)
                                                        AS minutes
    FROM sessions
    GROUP BY DATE(started_at)
)
SELECT
    day,
    ROUND(minutes)                                      AS daily_minutes,
    ROUND(AVG(minutes) OVER (
        ORDER BY day
        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ))                                                  AS rolling_7d_avg
FROM daily
ORDER BY day;


-- ── 5. Energy vs. flow correlation ───────────────────────────
SELECT
    energy_before,
    COUNT(*)                                            AS sessions,
    ROUND(AVG(flow_rating), 2)                          AS avg_flow,
    ROUND(AVG(energy_after - energy_before), 2)         AS avg_energy_change
FROM sessions
GROUP BY energy_before
ORDER BY energy_before;


-- ── 6. Planned vs. actual duration (do you stick to your plan?) ──
SELECT
    p.name                                              AS project,
    COUNT(*)                                            AS sessions,
    ROUND(AVG(planned_duration))                        AS avg_planned_mins,
    ROUND(AVG((JULIANDAY(s.ended_at) - JULIANDAY(s.started_at)) * 1440))
                                                        AS avg_actual_mins,
    ROUND(AVG(
        (JULIANDAY(s.ended_at) - JULIANDAY(s.started_at)) * 1440
        - s.planned_duration
    ))                                                  AS avg_over_under
FROM sessions s
JOIN projects p ON p.id = s.project_id
WHERE planned_duration IS NOT NULL
GROUP BY p.id
ORDER BY avg_over_under DESC;


-- ── 7. Distraction analysis by type ──────────────────────────
SELECT
    d.type,
    COUNT(*)                                            AS total_distractions,
    COUNT(DISTINCT d.session_id)                        AS sessions_affected,
    ROUND(AVG(s.flow_rating), 2)                        AS avg_flow_of_affected_sessions
FROM distractions d
JOIN sessions s ON s.id = d.session_id
GROUP BY d.type
ORDER BY total_distractions DESC;


-- ── 8. Sessions with distractions vs. without ────────────────
SELECT
    CASE WHEN d.session_id IS NOT NULL THEN 'Distracted' ELSE 'Clean' END
                                                        AS session_type,
    COUNT(*)                                            AS sessions,
    ROUND(AVG(s.flow_rating), 2)                        AS avg_flow,
    ROUND(AVG((JULIANDAY(s.ended_at) - JULIANDAY(s.started_at)) * 1440))
                                                        AS avg_duration_mins
FROM sessions s
LEFT JOIN (SELECT DISTINCT session_id FROM distractions) d
       ON d.session_id = s.id
GROUP BY session_type;


-- ── 9. Flow-state sessions (flow = 5) deep dive ──────────────
WITH flow_sessions AS (
    SELECT
        s.*,
        p.name                                          AS project_name,
        p.category,
        CAST(STRFTIME('%H', s.started_at) AS INTEGER)  AS start_hour,
        CASE CAST(STRFTIME('%w', s.started_at) AS INTEGER)
            WHEN 1 THEN 'Monday'    WHEN 2 THEN 'Tuesday'
            WHEN 3 THEN 'Wednesday' WHEN 4 THEN 'Thursday'
            WHEN 5 THEN 'Friday'    ELSE 'Weekend'
        END                                             AS day_of_week
    FROM sessions s
    JOIN projects p ON p.id = s.project_id
    WHERE s.flow_rating = 5
)
SELECT
    project_name,
    day_of_week,
    start_hour,
    energy_before,
    ROUND((JULIANDAY(ended_at) - JULIANDAY(started_at)) * 1440)
                                                        AS duration_mins,
    notes
FROM flow_sessions
ORDER BY duration_mins DESC;


-- ── 10. Weekly summary with rank (window function) ───────────
WITH weekly AS (
    SELECT
        STRFTIME('%Y-W%W', started_at)                  AS week,
        COUNT(*)                                        AS sessions,
        ROUND(SUM((JULIANDAY(ended_at) - JULIANDAY(started_at)) * 1440))
                                                        AS total_minutes,
        ROUND(AVG(flow_rating), 2)                      AS avg_flow
    FROM sessions
    GROUP BY week
)
SELECT
    week,
    sessions,
    total_minutes,
    avg_flow,
    RANK() OVER (ORDER BY total_minutes DESC)           AS rank_by_volume,
    RANK() OVER (ORDER BY avg_flow DESC)                AS rank_by_quality
FROM weekly
ORDER BY week;


-- ── 11. Top tags associated with high-flow sessions ──────────
SELECT
    st.tag,
    COUNT(*)                                            AS times_tagged,
    ROUND(AVG(s.flow_rating), 2)                        AS avg_flow,
    ROUND(AVG((JULIANDAY(s.ended_at) - JULIANDAY(s.started_at)) * 1440))
                                                        AS avg_duration_mins
FROM session_tags st
JOIN sessions s ON s.id = st.session_id
GROUP BY st.tag
HAVING COUNT(*) >= 2
ORDER BY avg_flow DESC;


-- ── 12. Personal best sessions (composite score) ─────────────
SELECT
    p.name                                              AS project,
    DATE(s.started_at)                                  AS date,
    ROUND((JULIANDAY(s.ended_at) - JULIANDAY(s.started_at)) * 1440)
                                                        AS duration_mins,
    s.flow_rating,
    s.energy_before,
    s.energy_after,
    -- composite: weighted flow + energy gain + duration bonus
    ROUND(
        (s.flow_rating * 2.0)
        + (s.energy_after - s.energy_before)
        + ((JULIANDAY(s.ended_at) - JULIANDAY(s.started_at)) * 1440 / 30.0)
    , 2)                                                AS composite_score,
    s.notes
FROM sessions s
JOIN projects p ON p.id = s.project_id
ORDER BY composite_score DESC
LIMIT 10;