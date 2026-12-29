-- =====================================================================
-- NDA and CUET paper sets: adds the subjects these exams need.
-- ADD-ONLY: nothing is dropped, renamed or replaced. Run after 000001-000004,
-- on its own (not in the same run as other SQL), because PostgreSQL cannot use
-- a new enum value in the transaction that adds it.
--
-- No function needs to change:
--  * marks are read from each question (marks_correct, marks_incorrect are numeric),
--    so +2.5 / -0.83, +4 / -1.33 and +5 / -1 work as they are;
--  * the paper and result functions sort by
--    array_position(array['physics','chemistry','mathematics'], subject). The subjects below
--    are not in that list, so they come last, sorted by section and position. The generator
--    (js/lib/exam-sets.js) gives them running positions, so they stay in the right order;
--  * the row-level security rules are per table, so these questions and answer keys
--    are private from students exactly like the other subjects.
--
-- After this, the admin imports the sets with the secret paper key
-- (Answers page > NDA Maths, NDA GAT or CUET > Import paper sets).
-- =====================================================================
alter type public.subject_code add value if not exists 'english';
alter type public.subject_code add value if not exists 'general_science';
alter type public.subject_code add value if not exists 'history';
alter type public.subject_code add value if not exists 'geography';
alter type public.subject_code add value if not exists 'general_awareness';
alter type public.subject_code add value if not exists 'general_test';
