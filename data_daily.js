// טבלאות לשאלות שנוספות כל יום על ידי המשימה המתוזמנת.
// כל יום מוסיפים בסוף המחרוזת הערה עם התאריך, ואחריה CREATE TABLE ו-INSERT לטבלאות החדשות.
const SEED_SQL_DAILY = `
-- 2026-10-10
CREATE TABLE d1010_rides (ride_id INTEGER, driver_id INTEGER, rider_id INTEGER, region TEXT, city TEXT, ride_date TEXT, fare REAL, rating INTEGER, status TEXT);
INSERT INTO d1010_rides VALUES
(1, 101, 201, 'North', 'Haifa', '2026-08-03', 25, 5, 'completed'),
(2, 101, 202, 'North', 'Haifa', '2026-08-03', 18.5, 4, 'completed'),
(3, 101, 201, 'North', 'Haifa', '2026-08-04', 32, NULL, 'completed'),
(4, 101, 203, 'North', 'Haifa', '2026-09-01', 15, 5, 'completed'),
(5, 101, 204, 'North', 'Haifa', '2026-09-02', NULL, NULL, 'cancelled'),
(6, 102, 201, 'North', 'Haifa', '2026-08-10', 40, 4, 'completed'),
(7, 102, 205, 'North', 'Haifa', '2026-08-11', 21, 3, 'completed'),
(8, 102, 207, 'North', 'Haifa', '2026-09-05', 19, 4, 'completed'),
(9, 102, 206, 'North', 'Haifa', '2026-09-06', NULL, NULL, 'cancelled'),
(10, 103, 202, 'Center', 'Tel Aviv', '2026-08-15', 12, 5, 'completed'),
(11, 103, 203, 'Center', 'Tel Aviv', '2026-08-16', 45, 5, 'completed'),
(12, 103, 201, 'Center', 'Tel Aviv', '2026-09-10', 30, 4, 'completed'),
(13, 103, 201, 'Center', 'Tel Aviv', '2026-09-11', 26, 5, 'completed'),
(14, 103, 201, 'Center', 'Tel Aviv', '2026-09-12', 20.5, 5, 'completed'),
(15, 103, 207, 'Center', 'Tel Aviv', '2026-09-12', 35, 3, 'completed'),
(16, 103, 207, 'Center', 'Tel Aviv', '2026-09-14', NULL, NULL, 'cancelled'),
(17, 104, 208, 'Center', 'Tel Aviv', '2026-08-20', 60, 2, 'completed'),
(18, 104, 208, 'Center', 'Tel Aviv', '2026-08-21', 55, 1, 'completed'),
(19, 104, 202, 'Center', 'Tel Aviv', '2026-09-20', 24, 4, 'completed'),
(20, 104, 203, 'Center', 'Tel Aviv', '2026-09-21', 27, NULL, 'completed'),
(21, 105, 204, 'South', 'Beer Sheva', '2026-07-02', 18, 5, 'completed'),
(22, 105, 204, 'South', 'Beer Sheva', '2026-08-05', 23, 4, 'completed'),
(23, 105, 207, 'South', 'Beer Sheva', '2026-09-15', 31, 4, 'completed'),
(24, 105, 206, 'South', 'Beer Sheva', '2026-09-16', NULL, NULL, 'cancelled'),
(25, 106, 206, 'South', 'Beer Sheva', '2026-08-08', 29, 3, 'completed'),
(26, 106, 207, 'South', 'Beer Sheva', '2026-09-22', 33, 5, 'completed'),
(27, 106, 207, 'South', 'Beer Sheva', '2026-09-23', 36, 5, 'completed'),
(28, 106, 208, 'South', 'Beer Sheva', '2026-09-24', NULL, NULL, 'cancelled'),
(29, 107, 201, 'South', 'Beer Sheva', '2026-06-12', 50, 5, 'completed'),
(30, 107, 202, 'South', 'Beer Sheva', '2026-09-30', 41, 4, 'completed'),
(31, 101, 201, 'North', 'Haifa', '2026-09-03', 27.5, 5, 'completed'),
(32, 101, 201, 'North', 'Haifa', '2026-09-04', 19, 4, 'completed'),
(33, 108, 203, 'North', 'Haifa', '2026-09-07', 20, 4, 'completed'),
(34, 108, 204, 'North', 'Haifa', '2026-09-08', 25, 5, 'completed'),
(35, 109, 203, 'North', 'Haifa', '2026-09-08', 19, 3, 'completed'),
(36, 110, 202, 'North', 'Haifa', '2026-09-09', 5, 4, 'completed'),
(37, 111, 207, 'Center', 'Tel Aviv', '2026-09-10', 10, 5, 'completed'),
(38, 111, 208, 'Center', 'Tel Aviv', '2026-09-11', 10, 4, 'completed');
CREATE TABLE d1010_drivers (driver_id INTEGER, region TEXT, start_date TEXT, end_date TEXT);
INSERT INTO d1010_drivers VALUES
(101, 'North', '2026-01-10', NULL),
(102, 'North', '2026-01-20', '2026-03-01'),
(103, 'Center', '2026-02-01', NULL),
(104, 'Center', '2026-02-15', '2026-09-30'),
(105, 'South', '2026-03-05', '2026-05-20'),
(106, 'South', '2026-03-10', NULL),
(107, 'South', '2026-04-01', '2026-06-30'),
(108, 'North', '2026-05-01', NULL),
(109, 'North', '2026-05-15', '2026-07-10'),
(110, 'North', '2026-06-01', '2026-08-31'),
(111, 'Center', '2026-06-20', NULL);
CREATE TABLE d1010_scores (player TEXT, game TEXT, score INTEGER, played_on TEXT);
INSERT INTO d1010_scores VALUES
('noa', 'tetris', 1200, '2026-09-01'),
('noa', 'tetris', 1500, '2026-09-03'),
('avi', 'tetris', 900, '2026-09-02'),
('dana', 'tetris', 1500, '2026-09-04'),
('noa', 'chess', 15, '2026-09-01'),
('avi', 'chess', 22, '2026-09-02'),
('lior', 'snake', 40, '2026-09-05'),
('lior', 'snake', 55, '2026-09-06'),
('maya', 'snake', 30, '2026-09-06'),
('dana', 'puzzle', 300, '2026-09-07'),
('avi', 'puzzle', 280, '2026-09-08'),
('tal', 'puzzle', 310, '2026-09-08'),
('maya', 'puzzle', 310, '2026-09-09'),
('noa', 'puzzle', 100, '2026-09-10');
CREATE TABLE d1010_subs (sub_id INTEGER, customer TEXT, plan TEXT, mrr INTEGER, started_on TEXT, canceled_on TEXT);
INSERT INTO d1010_subs VALUES
(1, 'acme', 'pro', 50, '2026-01-05', NULL),
(2, 'beta', 'pro', 50, '2026-02-10', '2026-06-01'),
(3, 'cargo', 'basic', 20, '2026-02-15', NULL),
(4, 'delta', 'basic', 20, '2026-03-01', '2026-04-01'),
(5, 'echo', 'basic', 20, '2026-03-20', NULL),
(6, 'fox', 'team', 120, '2026-04-02', '2026-08-15'),
(7, 'gamma', 'team', 120, '2026-04-12', '2026-09-01'),
(8, 'hotel', 'pro', 50, '2026-05-01', NULL),
(9, 'indigo', 'enterprise', 400, '2026-05-20', NULL),
(10, 'juno', 'enterprise', 400, '2026-06-01', NULL);
CREATE TABLE d1010_tree (id INTEGER, p_id INTEGER);
INSERT INTO d1010_tree VALUES (1, NULL), (2, 1), (3, 1), (4, 2), (5, 2), (6, 3), (7, 6), (8, 6);
CREATE TABLE d1010_bank_tx (tx_id INTEGER, tx_ts TEXT, amount REAL);
INSERT INTO d1010_bank_tx VALUES
(1, '2026-09-01 08:15:00', 120.0),
(2, '2026-09-01 17:40:00', -35.5),
(3, '2026-09-01 12:05:00', 60.0),
(4, '2026-09-02 09:00:00', 15.0),
(5, '2026-09-03 23:59:59', -200.0),
(6, '2026-09-03 00:00:01', 500.0),
(7, '2026-09-03 14:30:00', -40.0),
(8, '2026-09-05 10:10:10', 75.25),
(9, '2026-09-05 10:10:11', 10.0);
CREATE TABLE d1010_trip_users (user_id INTEGER, banned TEXT, role TEXT);
INSERT INTO d1010_trip_users VALUES
(1, 'No', 'client'), (2, 'Yes', 'client'), (3, 'No', 'client'), (4, 'No', 'client'),
(11, 'No', 'driver'), (12, 'No', 'driver'), (13, 'Yes', 'driver');
CREATE TABLE d1010_trips (id INTEGER, client_id INTEGER, driver_id INTEGER, status TEXT, request_at TEXT);
INSERT INTO d1010_trips VALUES
(1, 1, 11, 'completed', '2026-09-01'),
(2, 2, 12, 'completed', '2026-09-01'),
(3, 3, 12, 'cancelled_by_driver', '2026-09-01'),
(4, 4, 11, 'completed', '2026-09-01'),
(5, 1, 13, 'cancelled_by_client', '2026-09-02'),
(6, 3, 11, 'completed', '2026-09-02'),
(7, 4, 12, 'completed', '2026-09-02'),
(8, 1, 12, 'cancelled_by_client', '2026-09-03'),
(9, 3, 11, 'cancelled_by_driver', '2026-09-03'),
(10, 2, 11, 'cancelled_by_client', '2026-09-03'),
(11, 4, 11, 'completed', '2026-09-04'),
(12, 1, 11, 'cancelled_by_client', '2026-08-31');
CREATE TABLE d1010_stadium (id INTEGER, visit_date TEXT, people INTEGER);
INSERT INTO d1010_stadium VALUES
(1, '2026-07-01', 80), (2, '2026-07-02', 120), (3, '2026-07-03', 150), (4, '2026-07-04', 60),
(5, '2026-07-06', 100), (6, '2026-07-07', 130), (7, '2026-07-08', 100), (8, '2026-07-12', 250),
(9, '2026-07-13', 99), (10, '2026-07-14', 200), (11, '2026-07-15', 300);
CREATE TABLE d1010_people (name TEXT, occupation TEXT);
INSERT INTO d1010_people VALUES
('Dana', 'Doctor'), ('Avi', 'Doctor'), ('Noa', 'Doctor'),
('Yoni', 'Professor'), ('Ben', 'Professor'),
('Lior', 'Singer'), ('Maya', 'Singer'), ('Tal', 'Singer'), ('Eden', 'Singer'),
('Ori', 'Actor');
-- 2026-10-11
CREATE TABLE d1011_streams (stream_id INTEGER, artist TEXT, track TEXT, seconds_played INTEGER);
INSERT INTO d1011_streams VALUES
(1,'Nova','Aurora',210),(2,'Nova','Aurora',200),(3,'Nova','Drift',180),(4,'Nova','Drift',240),(5,'Nova','Glow',300),
(6,'Echo','Wave',250),(7,'Echo','Wave',260),(8,'Echo','Pulse',190),(9,'Echo','Pulse',220),(10,'Echo','Pulse',230),
(11,'Lumen','Sky',200),(12,'Lumen','Sky',210),(13,'Lumen','Rain',400),(14,'Lumen','Rain',180),
(15,'Vera','One',300),(16,'Vera','One',280),(17,'Vera','Two',320),
(18,'Orbit','Moon',150),(19,'Orbit','Moon',160),(20,'Orbit','Mars',170),
(21,'Pike','Fish',200),(22,'Pike','Fish',210),(23,'Sol','Day',240),(24,'Sol','Night',260);
CREATE TABLE d1011_listings (listing_id INTEGER, host_id INTEGER, n_reviews INTEGER, price INTEGER);
INSERT INTO d1011_listings VALUES
(1,10,0,80),(2,11,3,95),(3,12,5,120),(4,13,6,70),(5,14,15,150),(6,15,16,200),(7,16,22,110),
(8,17,40,90),(9,18,41,300),(10,19,75,250),(11,20,2,60),(12,21,8,130),(13,22,100,180);
CREATE TABLE d1011_tickets (ticket_id INTEGER, category TEXT, priority TEXT, reporter_email TEXT, opened_on TEXT, closed_on TEXT, hours_spent REAL);
INSERT INTO d1011_tickets VALUES
(1,'Billing','High','dana@gmail.com','2026-09-01','2026-09-02',3.5),
(2,'Billing','Low','avi@corp.co.il','2026-09-03','2026-09-10',1.0),
(3,'Billing','High','dana@gmail.com','2026-09-05',NULL,NULL),
(4,'Login','High','noa@startup.io','2026-09-06','2026-09-06',0.5),
(5,'Login','Medium','yoni@gmail.com','2026-09-07','2026-09-09',2.0),
(6,'Login','Low','ben@corp.co.il','2026-09-08',NULL,NULL),
(7,'Login','High','noa@startup.io','2026-09-09','2026-09-10',1.5),
(8,'Export','Medium','lior@uni.ac.il','2026-09-10','2026-09-15',6.0),
(9,'Export','Medium','maya@gmail.com','2026-09-11',NULL,NULL),
(10,'Export','Low','lior@uni.ac.il','2026-09-12','2026-09-13',2.5),
(11,'Mobile','High','tal@mail.net','2026-09-13',NULL,NULL),
(12,'Mobile','Low','eden@gmail.com','2026-09-14','2026-09-20',4.0),
(13,'Billing','Medium','ori@corp.co.il','2026-09-15','2026-09-16',2.0),
(14,'Login','Medium','yoni@gmail.com','2026-09-16',NULL,NULL);
CREATE TABLE d1011_reviews (review_id INTEGER, listing_id INTEGER, submit_date TEXT, stars INTEGER);
INSERT INTO d1011_reviews VALUES
(1,101,'2026-01-05',4),(2,101,'2026-01-20',5),(3,101,'2026-02-03',3),(4,102,'2026-01-11',2),
(5,102,'2026-02-14',4),(6,102,'2026-02-28',5),(7,102,'2026-02-28',4),(8,103,'2026-03-01',5),
(9,101,'2025-12-30',1),(10,103,'2026-03-15',4),(11,103,'2026-03-31',3),(12,101,'2026-03-09',5);
CREATE TABLE d1011_hackers (hacker_id INTEGER, name TEXT);
INSERT INTO d1011_hackers VALUES (1,'Rina'),(2,'Omer'),(3,'Shir'),(4,'Guy'),(5,'Hila'),(6,'Zohar');
CREATE TABLE d1011_submissions (submission_id INTEGER, hacker_id INTEGER, challenge_id INTEGER, score INTEGER);
INSERT INTO d1011_submissions VALUES
(1,1,10,20),(2,1,10,50),(3,1,11,30),(4,2,10,50),(5,2,11,30),(6,2,11,10),(7,3,10,0),
(8,3,11,0),(9,4,12,40),(10,4,12,40),(11,5,10,30),(12,5,12,10),(13,5,12,25);
CREATE TABLE d1011_properties (property_id INTEGER, is_active INTEGER);
INSERT INTO d1011_properties VALUES (1,1),(2,1),(3,0),(4,1),(5,1);
CREATE TABLE d1011_bookings (booking_id INTEGER, property_id INTEGER, checkin TEXT, checkout TEXT);
INSERT INTO d1011_bookings VALUES
(1,1,'2025-03-01','2025-03-09'),(2,1,'2025-12-28','2026-01-05'),(3,2,'2024-12-30','2025-01-03'),
(4,3,'2025-05-01','2025-06-01'),(5,4,'2025-07-01','2025-07-13'),(6,4,'2025-08-01','2025-08-04');
CREATE TABLE d1011_host_reg (host_id INTEGER, registered_on TEXT);
INSERT INTO d1011_host_reg VALUES
(1,'2022-03-01'),(2,'2022-09-15'),
(3,'2023-01-10'),(4,'2023-05-05'),(5,'2023-11-30'),
(6,'2024-02-02'),(7,'2024-04-18'),(8,'2024-08-08'),(9,'2024-12-31'),
(10,'2025-01-01'),(11,'2025-03-03'),(12,'2025-06-06'),(13,'2025-10-10'),
(14,'2026-01-15'),(15,'2026-02-20'),(16,'2026-04-04'),(17,'2026-05-05'),(18,'2026-07-07'),(19,'2026-09-09');
CREATE TABLE d1011_bank_ops (op_id INTEGER, user_id INTEGER, op_time TEXT, op_type TEXT, amount INTEGER);
INSERT INTO d1011_bank_ops VALUES
(1,1,'2026-09-01 10:00:00','withdrawal',100),(2,1,'2026-09-01 10:00:10','withdrawal',100),
(3,2,'2026-09-01 10:00:00','withdrawal',50),(4,2,'2026-09-01 10:00:10','deposit',50),(5,2,'2026-09-01 10:00:20','withdrawal',50),
(6,3,'2026-09-01 11:59:55','withdrawal',200),(7,3,'2026-09-01 12:00:05','withdrawal',200),
(8,4,'2026-09-01 09:00:00','withdrawal',20),(9,4,'2026-09-01 09:00:09','withdrawal',20),(10,4,'2026-09-01 09:00:20','withdrawal',20),
(11,5,'2026-09-01 08:00:00','withdrawal',70),(12,5,'2026-09-02 08:00:10','withdrawal',70),
(13,6,'2026-09-03 13:00:00','withdrawal',30),(14,6,'2026-09-03 13:00:05','withdrawal',30),(15,6,'2026-09-03 13:00:15','withdrawal',30);
CREATE TABLE d1011_logins (user_id INTEGER, login_date TEXT);
INSERT INTO d1011_logins WITH RECURSIVE n(i) AS (SELECT 0 UNION ALL SELECT i+1 FROM n WHERE i<9), r(u,s,l) AS (VALUES (1,'2026-09-01',7),(1,'2026-09-09',3),(2,'2026-09-02',4),(2,'2026-09-07',5),(3,'2026-09-01',4),(3,'2026-09-06',4),(4,'2026-09-10',5),(4,'2026-09-20',7)) SELECT u, date(s, '+' || i || ' day') FROM r JOIN n ON i < l;
INSERT INTO d1011_logins VALUES (2,'2026-09-07');
CREATE TABLE d1011_activity (user_id INTEGER, event_time TEXT);
INSERT INTO d1011_activity VALUES
(1,'2026-09-01 08:00:00'),(1,'2026-09-01 17:30:00'),(1,'2026-09-02 09:00:00'),(1,'2026-09-04 10:00:00'),(1,'2026-09-05 11:00:00'),(1,'2026-09-05 12:00:00'),(1,'2026-09-06 07:00:00'),
(2,'2026-09-01 10:00:00'),(2,'2026-09-03 10:00:00'),(2,'2026-09-05 10:00:00'),
(3,'2026-09-30 23:50:00'),(3,'2026-10-01 00:10:00'),(3,'2026-10-05 12:00:00'),
(4,'2026-09-10 06:00:00'),(4,'2026-09-11 06:00:00'),(4,'2026-09-12 06:00:00'),(4,'2026-09-14 06:00:00'),(4,'2026-09-15 06:00:00');
CREATE TABLE d1011_contests (contest_id INTEGER, hacker_id INTEGER, name TEXT);
INSERT INTO d1011_contests VALUES (101,501,'Ofer'),(102,502,'Tamar'),(103,503,'Yuval'),(104,504,'Keren'),(105,505,'Dvir');
CREATE TABLE d1011_colleges (college_id INTEGER, contest_id INTEGER);
INSERT INTO d1011_colleges VALUES (11,101),(12,101),(13,102),(14,103),(15,104),(16,105),(17,105);
CREATE TABLE d1011_challenges (challenge_id INTEGER, college_id INTEGER);
INSERT INTO d1011_challenges VALUES (21,11),(22,11),(23,12),(24,13),(25,13),(26,14),(27,15),(28,16),(29,16),(30,17);
CREATE TABLE d1011_view_stats (challenge_id INTEGER, total_views INTEGER, total_unique_views INTEGER);
INSERT INTO d1011_view_stats VALUES (21,100,50),(21,40,20),(22,30,10),(24,50,25),(25,0,0),(26,0,0),(28,20,5),(28,10,5);
CREATE TABLE d1011_sub_stats (challenge_id INTEGER, total_submissions INTEGER, total_accepted_submissions INTEGER);
INSERT INTO d1011_sub_stats VALUES (21,10,4),(22,5,2),(23,7,3),(24,12,6),(25,3,0),(26,0,0),(26,0,0),(28,4,1),(29,6,6),(29,1,0);
CREATE TABLE d1011_purchases (purchase_id INTEGER, user_id INTEGER, created_at TEXT, amount REAL, status TEXT);
INSERT INTO d1011_purchases VALUES
(1,1,'2026-01-05',120.0,'completed'),(2,2,'2026-01-20',80.0,'completed'),(3,3,'2026-01-25',50.0,'cancelled'),
(4,1,'2026-02-03',200.0,'completed'),(5,2,'2026-02-14',60.0,'refunded'),(6,4,'2026-02-18',40.5,'completed'),
(7,3,'2026-03-02',150.0,'completed'),(8,1,'2026-03-22',90.0,'completed'),(9,2,'2026-03-28',30.0,'refunded'),
(10,4,'2026-04-10',310.0,'completed'),(11,5,'2026-04-11',25.0,'cancelled'),
(12,1,'2026-05-01',95.0,'completed'),(13,3,'2026-05-19',45.0,'completed'),(14,2,'2026-05-20',20.0,'refunded'),
(15,5,'2026-06-07',260.0,'completed'),(16,4,'2026-06-30',140.0,'completed'),(17,1,'2026-06-30',70.0,'refunded');
CREATE TABLE d1011_pageviews (user_id INTEGER, ts TEXT);
INSERT INTO d1011_pageviews VALUES
(1,'2026-10-01 10:00:00'),(1,'2026-10-01 10:10:00'),(1,'2026-10-01 10:25:00'),(1,'2026-10-01 11:10:00'),(1,'2026-10-01 11:30:00'),
(2,'2026-10-01 09:00:00'),(2,'2026-10-01 09:30:00'),(2,'2026-10-01 10:01:00'),
(3,'2026-10-01 23:50:00'),(3,'2026-10-02 00:10:00'),(3,'2026-10-02 12:00:00');
-- 2026-10-12
CREATE TABLE d1012_bst (n INTEGER, p INTEGER);
INSERT INTO d1012_bst VALUES (1,2),(3,2),(6,8),(9,8),(2,5),(8,5),(5,NULL);
CREATE TABLE d1012_staff (emp_id INTEGER, name TEXT, dept TEXT, salary INTEGER, bonus INTEGER, hire_date TEXT);
INSERT INTO d1012_staff VALUES
(1,'Dana','Sales',9000,500,'2022-03-01'),(2,'Omer','Sales',8000,NULL,'2023-01-15'),(3,'Lior','Sales',7000,1000,'2021-11-20'),
(4,'Noa','Support',6000,NULL,'2024-02-01'),(5,'Itay','Support',6500,200,'2023-06-10'),
(6,'Gal','Dev',15000,2000,'2020-05-05'),(7,'Shir','Dev',14000,NULL,'2021-09-09'),(8,'Eli','Dev',16000,1500,'2019-12-01'),(9,'Maya','Dev',12000,NULL,'2024-07-01'),
(10,'Tal','HR',8000,300,'2022-08-18'),(11,'Rina','HR',7500,NULL,'2023-03-03'),
(12,'Yoav','Ops',9500,NULL,'2021-04-12'),(13,'Hila','Ops',9000,400,'2022-10-10'),(14,'Ben','Ops',8800,NULL,'2023-12-25');
CREATE TABLE d1012_tickets (ticket_id INTEGER, channel TEXT, priority TEXT, opened_at TEXT, closed_at TEXT);
INSERT INTO d1012_tickets VALUES
(1,'email','high','2026-09-01 09:00','2026-09-01 15:00'),(2,'email','low','2026-09-02 10:00',NULL),(3,'email','low','2026-09-03 11:00','2026-09-05 11:00'),
(4,'chat','high','2026-09-04 08:00',NULL),(5,'chat','low','2026-09-04 09:00',NULL),(6,'chat','low','2026-09-05 12:00','2026-09-05 12:30'),(7,'chat','high','2026-09-06 13:00','2026-09-06 14:00'),
(8,'phone','high','2026-09-07 09:00','2026-09-07 09:20'),(9,'phone','low','2026-09-08 09:00','2026-09-08 10:00'),(13,'phone','high','2026-09-09 09:00','2026-09-09 09:45'),
(10,'web','low','2026-09-09 10:00',NULL),(11,'web','high','2026-09-10 10:00',NULL),(12,'web','low','2026-09-11 10:00',NULL);
CREATE TABLE d1012_matches (match_id INTEGER, player TEXT, game TEXT, score INTEGER, played_on TEXT);
INSERT INTO d1012_matches VALUES
(1,'Avi','chess',420,'2026-07-05'),(2,'Avi','chess',510,'2026-08-11'),(3,'Avi','go',NULL,'2026-08-20'),
(4,'Bar','go',300,'2026-06-30'),(5,'Bar','go',350,'2026-07-01'),(6,'Bar','chess',610,'2026-09-30'),
(7,'Gil','chess',700,'2026-10-01'),(8,'Gil','go',200,'2026-09-15'),(12,'Gil','go',NULL,'2026-09-16'),
(9,'Dana','chess',480,'2026-07-22'),(10,'Dana','go',480,'2026-08-02'),(11,'Dana','go',90,'2026-09-12');
CREATE TABLE d1012_shipments (shipment_id INTEGER, carrier TEXT, shipped_on TEXT, delivered_on TEXT);
INSERT INTO d1012_shipments VALUES
(1,'FastGo','2026-09-01','2026-09-03'),(2,'FastGo','2026-09-02','2026-09-09'),(3,'FastGo','2026-09-05',NULL),
(4,'Speedy','2026-09-01','2026-09-02'),(5,'Speedy','2026-09-03','2026-09-04'),(6,'Speedy','2026-09-10','2026-09-15'),
(7,'Roadie','2026-09-01','2026-09-06'),(8,'Roadie','2026-09-07',NULL),(9,'Roadie','2026-09-08','2026-09-14'),(10,'Roadie','2026-09-09','2026-09-11');
CREATE TABLE d1012_seats (id INTEGER, student TEXT);
INSERT INTO d1012_seats VALUES (1,'Abbot'),(2,'Doris'),(3,'Emerson'),(4,'Green'),(5,'Jeames');
CREATE TABLE d1012_friend_accepts (requester_id INTEGER, accepter_id INTEGER, accept_date TEXT);
INSERT INTO d1012_friend_accepts VALUES (1,2,'2026-06-01'),(1,3,'2026-06-02'),(2,3,'2026-06-03'),(3,4,'2026-06-10'),(4,5,'2026-06-11'),(2,4,'2026-06-12');
CREATE TABLE d1012_biz_events (business_id INTEGER, event_type TEXT, occurrences INTEGER);
INSERT INTO d1012_biz_events VALUES
(1,'reviews',7),(3,'reviews',3),(4,'reviews',9),(1,'ads',11),(2,'ads',7),(3,'ads',6),(4,'ads',8),(1,'page views',3),(2,'page views',12),(4,'page views',9);
CREATE TABLE d1012_price_changes (product_id INTEGER, new_price INTEGER, change_date TEXT);
INSERT INTO d1012_price_changes VALUES (1,20,'2026-08-14'),(1,30,'2026-08-20'),(2,50,'2026-08-18'),(3,15,'2026-08-10'),(3,25,'2026-08-16'),(4,5,'2026-07-01'),(4,8,'2026-09-01');
CREATE TABLE d1012_deliveries (delivery_id INTEGER, customer_id INTEGER, order_date TEXT, preferred_date TEXT);
INSERT INTO d1012_deliveries VALUES
(1,1,'2026-09-01','2026-09-01'),(2,1,'2026-09-10','2026-09-12'),
(3,2,'2026-09-02','2026-09-05'),(4,3,'2026-09-03','2026-09-03'),
(5,4,'2026-09-04','2026-09-06'),(6,4,'2026-09-09','2026-09-09'),
(7,5,'2026-09-05','2026-09-05'),(8,6,'2026-09-06','2026-09-08'),(9,7,'2026-09-07','2026-09-10'),(10,7,'2026-09-08','2026-09-08');
CREATE TABLE d1012_ok_days (day TEXT);
INSERT INTO d1012_ok_days VALUES ('2026-08-31'),('2026-09-01'),('2026-09-02'),('2026-09-03'),('2026-09-06'),('2026-09-07'),('2026-09-08'),('2026-09-09'),('2026-09-14');
CREATE TABLE d1012_failed_days (day TEXT);
INSERT INTO d1012_failed_days VALUES ('2026-09-04'),('2026-09-05'),('2026-09-10'),('2026-09-11'),('2026-09-12'),('2026-09-13'),('2026-09-15'),('2026-09-16');
CREATE TABLE d1012_tasks (task_id INTEGER, start_date TEXT, end_date TEXT);
INSERT INTO d1012_tasks VALUES
(1,'2026-10-01','2026-10-02'),(2,'2026-10-02','2026-10-03'),(3,'2026-10-03','2026-10-04'),(4,'2026-10-04','2026-10-05'),
(5,'2026-10-13','2026-10-14'),(6,'2026-10-14','2026-10-15'),
(7,'2026-10-24','2026-10-25'),(8,'2026-10-20','2026-10-21');
CREATE TABLE d1012_bus_queue (person_id INTEGER, person_name TEXT, weight INTEGER, turn INTEGER);
INSERT INTO d1012_bus_queue VALUES (5,'Alice',250,1),(4,'Bob',300,2),(3,'Dina',200,3),(6,'Eitan',250,4),(1,'Fay',120,5),(2,'Gaya',10,6);
CREATE TABLE d1012_user_products (user_id INTEGER, product TEXT);
INSERT INTO d1012_user_products VALUES
(1,'Bread'),(1,'Milk'),(1,'Eggs'),(1,'Milk'),
(2,'Bread'),(2,'Milk'),(2,'Butter'),
(3,'Bread'),(3,'Milk'),(3,'Jam'),(3,'Eggs'),
(4,'Eggs'),(4,'Butter'),
(5,'Bread'),(5,'Butter'),(5,'Jam'),
(6,'Milk'),(6,'Eggs');
CREATE TABLE d1012_city_orders (order_id INTEGER, city TEXT, amount INTEGER);
INSERT INTO d1012_city_orders VALUES
(1,'Haifa',40),(2,'Haifa',15),(3,'Haifa',90),(4,'Haifa',25),(5,'Haifa',60),
(6,'TLV',10),(7,'TLV',20),(8,'TLV',30),(9,'TLV',40),(10,'TLV',50),(11,'TLV',100),
(12,'Eilat',70),(13,'Eilat',70),(14,'Eilat',20),(15,'Eilat',30),(16,'Jerusalem',55);
-- 2026-10-13
CREATE TABLE d1013_station (id INTEGER, city TEXT, state TEXT);
INSERT INTO d1013_station VALUES
(1,'Haifa','North'),(2,'Netanya','Center'),(3,'Eilat','South'),(4,'Netanya','Center'),(5,'Ashdod','South'),
(6,'Haifa','North'),(7,'Tiberias','North'),(8,'Be''er Sheva','South'),(9,'Rehovot','Center'),(10,'Netanya','Center'),
(11,'Safed','North'),(12,'Eilat','South');
CREATE TABLE d1013_game (player_id INTEGER, device_id INTEGER, event_date TEXT, games_played INTEGER);
INSERT INTO d1013_game VALUES
(1,2,'2026-03-05',5),(1,2,'2026-03-01',0),(1,3,'2026-06-25',1),
(2,3,'2026-07-11',6),(2,3,'2026-07-02',2),
(3,1,'2026-05-20',4),(3,4,'2026-05-20',9),(3,1,'2026-05-23',1),
(4,5,'2026-01-09',3);
CREATE TABLE d1013_salaries (emp_id INTEGER, salary INTEGER);
INSERT INTO d1013_salaries VALUES (1,5000),(2,7000),(3,7000),(4,6000),(5,6000),(6,4000),(7,7000);
CREATE TABLE d1013_stocks (stock_name TEXT, operation TEXT, operation_day INTEGER, price INTEGER);
INSERT INTO d1013_stocks VALUES
('Masks','Buy',1,1000),('Books','Buy',2,10),('Masks','Sell',5,1500),('Books','Sell',6,15),
('Masks','Buy',8,1200),('Masks','Sell',12,1100),('Chairs','Buy',3,500),('Chairs','Sell',9,380),
('Lamps','Buy',4,70),('Books','Buy',10,20),('Books','Sell',15,60),('Lamps','Sell',11,90);
CREATE TABLE d1013_movies (movie_id INTEGER, title TEXT, genre TEXT, rating REAL, release_year INTEGER);
INSERT INTO d1013_movies VALUES
(1,'Dawn','Drama',8.1,2019),(2,'Dusk','Drama',7.4,2021),(3,'Chase','Action',6.2,2020),(4,'Blast','Action',NULL,2022),
(5,'Giggle','Comedy',7.0,2018),(6,'Laugh','Comedy',7.6,2023),(7,'Orbit','SciFi',8.8,2024),(8,'Echo','Drama',NULL,2025),
(9,'Raid','Action',5.8,2017),(10,'Nova','SciFi',NULL,2025),(11,'Joke','Comedy',6.4,2016);
CREATE TABLE d1013_students (id INTEGER, name TEXT, marks INTEGER);
INSERT INTO d1013_students VALUES
(1,'Maya',92),(2,'Noam',85),(3,'Lior',67),(4,'Dana',100),(5,'Yossi',45),(6,'Avi',88),(7,'Tal',67),(8,'Rina',23),(9,'Omer',79),(10,'Shir',91),(11,'Ben',59),(12,'Gal',81);
CREATE TABLE d1013_grades (grade INTEGER, min_mark INTEGER, max_mark INTEGER);
INSERT INTO d1013_grades VALUES (1,0,9),(2,10,19),(3,20,29),(4,30,39),(5,40,49),(6,50,59),(7,60,69),(8,70,79),(9,80,89),(10,90,100);
CREATE TABLE d1013_hackers (hacker_id INTEGER, name TEXT);
INSERT INTO d1013_hackers VALUES (10,'Rachel'),(11,'Sam'),(12,'Tamar'),(13,'Uri'),(14,'Vered'),(15,'Wes');
CREATE TABLE d1013_difficulty (difficulty_level INTEGER, max_score INTEGER);
INSERT INTO d1013_difficulty VALUES (1,20),(2,30),(3,40);
CREATE TABLE d1013_chal (challenge_id INTEGER, difficulty_level INTEGER);
INSERT INTO d1013_chal VALUES (100,1),(101,1),(102,2),(103,2),(104,3);
CREATE TABLE d1013_subs (submission_id INTEGER, hacker_id INTEGER, challenge_id INTEGER, score INTEGER);
INSERT INTO d1013_subs VALUES
(1,10,100,20),(2,10,101,20),(3,10,102,30),(4,10,100,20),
(5,11,100,20),(6,11,102,25),(7,11,103,30),(8,11,103,30),
(9,12,104,40),(10,12,100,10),(11,12,102,30),
(12,13,101,20),(13,13,102,5),
(14,14,100,20),(15,14,101,20),(16,14,104,39),
(17,15,103,12);
CREATE TABLE d1013_functions (x INTEGER, y INTEGER);
INSERT INTO d1013_functions VALUES
(20,20),(20,21),(21,20),(22,23),(23,22),(5,9),(7,7),(7,7),(30,31),(31,30),(31,30),(12,3),(3,12),(40,41),(41,42);
CREATE TABLE d1013_users (user_id INTEGER, name TEXT, signup_date TEXT);
INSERT INTO d1013_users VALUES (1,'Ariel','2026-01-10'),(2,'Boaz','2026-02-11'),(3,'Carmel','2026-03-05'),(4,'Dvir','2026-03-20'),(5,'Efrat','2026-04-01'),(6,'Fadi','2026-05-17');
CREATE TABLE d1013_orders (order_id INTEGER, user_id INTEGER, order_date TEXT, amount INTEGER, status TEXT);
INSERT INTO d1013_orders VALUES
(1,1,'2026-02-01',120,'completed'),(2,2,'2026-02-15',80,'cancelled'),(3,2,'2026-03-01',60,'cancelled'),
(4,3,'2026-04-02',200,'completed'),(5,5,'2026-04-10',30,'refunded'),(6,1,'2026-05-05',45,'completed'),(7,4,'2026-06-01',99,'cancelled');
CREATE TABLE d1013_visits (visit_id INTEGER, patient_id INTEGER, clinic TEXT, visit_date TEXT, fee INTEGER, paid INTEGER);
INSERT INTO d1013_visits VALUES
(1,101,'North','2026-09-01',200,1),(2,102,'North','2026-09-02',150,0),(3,103,'North','2026-09-03',300,1),
(4,104,'South','2026-09-01',180,0),(5,105,'South','2026-09-04',220,0),(6,106,'South','2026-09-05',100,1),(7,101,'South','2026-09-09',250,1),
(8,107,'Center','2026-09-02',400,1),(9,108,'Center','2026-09-06',120,0),(10,102,'North','2026-09-12',90,1);
CREATE TABLE d1013_dept (id INTEGER, name TEXT);
INSERT INTO d1013_dept VALUES (1,'IT'),(2,'Sales'),(3,'Legal');
CREATE TABLE d1013_employee (id INTEGER, name TEXT, salary INTEGER, dept_id INTEGER);
INSERT INTO d1013_employee VALUES
(1,'Joe',85000,1),(2,'Henry',80000,2),(3,'Sam',60000,2),(4,'Max',90000,1),(5,'Janet',69000,1),(6,'Randy',85000,1),(7,'Will',70000,1),
(8,'Lea',75000,2),(9,'Nir',75000,2),(10,'Ofra',50000,3),(11,'Pini',50000,3);
CREATE TABLE d1013_scores (id INTEGER, score REAL);
INSERT INTO d1013_scores VALUES (1,3.50),(2,3.65),(3,4.00),(4,3.85),(5,4.00),(6,3.65),(7,2.90);
CREATE TABLE d1013_artists (artist_id INTEGER, artist_name TEXT);
INSERT INTO d1013_artists VALUES (1,'Luna'),(2,'Orion'),(3,'Pax'),(4,'Quill'),(5,'Rue'),(6,'Sol'),(7,'Tide');
CREATE TABLE d1013_songs (song_id INTEGER, artist_id INTEGER, song_name TEXT);
INSERT INTO d1013_songs VALUES (1,1,'L1'),(2,1,'L2'),(3,2,'O1'),(4,3,'P1'),(5,3,'P2'),(6,4,'Q1'),(7,5,'R1'),(8,6,'S1'),(9,7,'T1'),(10,2,'O2');
CREATE TABLE d1013_chart (chart_day TEXT, pos INTEGER, song_id INTEGER);
INSERT INTO d1013_chart VALUES
('2026-09-01',1,1),('2026-09-01',2,3),('2026-09-01',3,4),('2026-09-01',4,2),('2026-09-01',5,6),('2026-09-01',11,9),
('2026-09-02',1,1),('2026-09-02',2,4),('2026-09-02',3,5),('2026-09-02',4,10),('2026-09-02',5,7),('2026-09-02',12,8),
('2026-09-03',1,1),('2026-09-03',2,3),('2026-09-03',3,6),('2026-09-03',4,7),('2026-09-03',5,2),('2026-09-03',15,9),
('2026-09-04',1,2),('2026-09-04',2,4),('2026-09-04',3,3),('2026-09-04',4,8),('2026-09-04',14,6);
CREATE TABLE d1013_plays (play_id INTEGER, song TEXT, country TEXT, play_date TEXT);
INSERT INTO d1013_plays VALUES
(1,'Wave','IL','2026-10-04'),(2,'Wave','IL','2026-10-05'),(3,'Wave','IL','2026-10-10'),(4,'Pulse','IL','2026-10-06'),(5,'Pulse','IL','2026-10-07'),
(6,'Drift','IL','2026-10-08'),(7,'Drift','IL','2026-10-09'),(8,'Haze','IL','2026-10-09'),(9,'Haze','IL','2026-10-10'),(10,'Old','IL','2026-10-03'),
(11,'Old','IL','2026-10-03'),(12,'Old','IL','2026-10-02'),(13,'Neon','IL','2026-10-10'),
(14,'Wave','US','2026-10-05'),(15,'Neon','US','2026-10-05'),(16,'Neon','US','2026-10-06'),(17,'Haze','US','2026-10-07'),(18,'Pulse','US','2026-10-08'),
(19,'Pulse','US','2026-10-08'),(20,'Pulse','US','2026-10-11'),(21,'Drift','US','2026-10-03'),
(22,'Wave','FR','2026-10-06'),(23,'Wave','FR','2026-10-07'),(24,'Neon','FR','2026-10-08');
CREATE TABLE d1013_cinema (seat_id INTEGER, free INTEGER);
INSERT INTO d1013_cinema VALUES (1,1),(2,0),(3,1),(4,1),(5,1),(6,0),(7,1),(9,1),(10,0),(11,1),(12,1),(14,1);

-- 2026-10-14
CREATE TABLE d1014_customer (id INTEGER, name TEXT, referee_id INTEGER);
INSERT INTO d1014_customer VALUES (1,'Will',NULL),(2,'Jane',NULL),(3,'Alex',2),(4,'Bill',NULL),(5,'Zack',1),(6,'Mark',2),(7,'Dana',3),(8,'Omer',2),(9,'Lior',NULL);
CREATE TABLE d1014_nums (num INTEGER);
INSERT INTO d1014_nums VALUES (8),(8),(3),(3),(1),(5),(6),(6),(4);
CREATE TABLE d1014_cust_orders (order_id INTEGER, customer_number INTEGER);
INSERT INTO d1014_cust_orders VALUES (1,3),(2,1),(3,3),(4,2),(5,3),(6,2),(7,3),(8,4);
CREATE TABLE d1014_queries (query_name TEXT, result TEXT, position INTEGER, rating INTEGER);
INSERT INTO d1014_queries VALUES ('Dog','Golden Retriever',1,5),('Dog','German Shepherd',2,5),('Dog','Mule',200,1),('Cat','Shirazi',5,2),('Cat','Siamese',3,3),('Cat','Sphynx',7,4),('Bird','Owl',1,4),('Bird','Eagle',4,2);
CREATE TABLE d1014_fees (txn_id INTEGER, currency TEXT, amount REAL, fee REAL);
INSERT INTO d1014_fees VALUES (1,'USD',100,2.5),(2,'USD',250,NULL),(3,'USD',40,1),(4,'EUR',80,NULL),(5,'EUR',300,4.5),(6,'EUR',20,NULL),(7,'ILS',500,7),(8,'ILS',120,NULL),(9,'USD',60,0);
CREATE TABLE d1014_catalog (product_key INTEGER);
INSERT INTO d1014_catalog VALUES (1),(2),(3);
CREATE TABLE d1014_purchases (customer_id INTEGER, product_key INTEGER);
INSERT INTO d1014_purchases VALUES (1,1),(1,2),(1,3),(2,1),(2,2),(3,1),(3,2),(3,3),(3,1),(4,3);
CREATE TABLE d1014_neighborhoods (neighborhood_id INTEGER, name TEXT);
INSERT INTO d1014_neighborhoods VALUES (1,'Old Town'),(2,'Harbor'),(3,'Hills'),(4,'Market'),(5,'Park');
CREATE TABLE d1014_nb_users (user_id INTEGER, neighborhood_id INTEGER);
INSERT INTO d1014_nb_users VALUES (101,1),(102,1),(103,2),(104,2),(105,2),(106,4),(107,NULL);
CREATE TABLE d1014_emp (employee_id INTEGER, name TEXT, manager_id INTEGER, salary INTEGER);
INSERT INTO d1014_emp VALUES (1,'Kalinda',NULL,40000),(2,'Joziah',11,25000),(3,'Henry',9,12000),(4,'Ayelet',1,20000),(5,'Roi',12,28000),(6,'Neta',1,35000),(7,'Gil',NULL,29000),(8,'Tal',10,31000),(9,'Yoav',6,27000),(13,'Eden',14,30000);
CREATE TABLE d1014_wm_users (user_id INTEGER, primary_address TEXT);
INSERT INTO d1014_wm_users VALUES (1,'A1'),(2,'B1'),(3,'C1'),(4,'D1'),(5,'E1');
CREATE TABLE d1014_wm_txns (txn_id INTEGER, user_id INTEGER, ship_address TEXT);
INSERT INTO d1014_wm_txns VALUES (1,1,'A1'),(2,1,'A1'),(3,1,'A1'),(4,1,'X9'),(5,2,'B1'),(6,2,'Y8'),(7,2,'Y8'),(8,3,'C1'),(9,3,'Z7'),(10,5,'E1'),(11,5,'E1');
CREATE TABLE d1014_models (model_code TEXT, release_year INTEGER, discontinued INTEGER);
INSERT INTO d1014_models VALUES ('M1',2020,0),('M2',2021,0),('M3',2021,1),('M4',2022,0),('M5',2020,0);
CREATE TABLE d1014_gadgets (gadget_id INTEGER, model_code TEXT, price INTEGER, speed INTEGER);
INSERT INTO d1014_gadgets VALUES (1,'M1',50,5),(2,'M2',40,5),(3,'M3',10,5),(4,'M5',45,5),(5,'M4',90,7),(6,'M4',80,7),(7,'M1',70,7),(8,'M2',95,3);
CREATE TABLE d1014_plays (player_id INTEGER, device_id INTEGER, event_date TEXT, games_played INTEGER);
INSERT INTO d1014_plays VALUES (1,1,'2026-03-01',5),(1,1,'2026-03-02',6),(2,2,'2026-06-25',1),(2,2,'2026-07-03',3),(3,3,'2026-03-02',1),(3,4,'2026-03-02',4),(4,5,'2026-02-28',2),(4,5,'2026-03-01',3),(5,6,'2026-01-10',1),(5,6,'2026-01-11',2),(5,6,'2026-01-12',9),(6,7,'2026-05-01',1),(6,7,'2026-05-02',1),(6,7,'2026-05-09',1),(7,8,'2026-04-05',2),(7,8,'2026-04-07',2);
CREATE TABLE d1014_notif_variants (user_id INTEGER, variant TEXT);
INSERT INTO d1014_notif_variants VALUES (1,'control'),(2,'control'),(3,'control'),(4,'test'),(5,'test'),(6,'test'),(7,'test');
CREATE TABLE d1014_notif_events (user_id INTEGER, created_at TEXT, action TEXT);
INSERT INTO d1014_notif_events VALUES
(1,'2026-08-03','login'),(1,'2026-08-10','login'),(1,'2026-09-02','login'),(1,'2026-09-12','nologin'),
(2,'2026-08-05','login'),(2,'2026-08-20','nologin'),(2,'2026-09-03','login'),(2,'2026-09-15','login'),
(3,'2026-08-07','nologin'),(3,'2026-09-09','login'),
(4,'2026-08-04','login'),(4,'2026-08-18','login'),(4,'2026-09-05','nologin'),(4,'2026-09-06','unsubscribe'),
(5,'2026-08-06','login'),(5,'2026-08-21','nologin'),(5,'2026-09-07','nologin'),(5,'2026-09-20','nologin'),
(6,'2026-08-09','nologin'),(6,'2026-09-10','login'),(6,'2026-09-11','unsubscribe'),
(7,'2026-08-12','login'),(7,'2026-09-13','nologin'),(7,'2026-09-14','nologin'),(7,'2026-09-22','unsubscribe');
CREATE TABLE d1014_ppl (id INTEGER, name TEXT);
INSERT INTO d1014_ppl VALUES (1,'Ben'),(2,'Sara'),(3,'Moshe'),(4,'Dana'),(5,'Yael'),(6,'Omri'),(7,'Noa'),(8,'Eli');
CREATE TABLE d1014_ppl_buddy (id INTEGER, buddy_id INTEGER);
INSERT INTO d1014_ppl_buddy VALUES (1,2),(2,3),(3,4),(4,5),(5,1),(6,7),(7,8),(8,6);
CREATE TABLE d1014_ppl_pay (id INTEGER, salary INTEGER);
INSERT INTO d1014_ppl_pay VALUES (1,60),(2,75),(3,70),(4,90),(5,85),(6,50),(7,55),(8,55);
CREATE TABLE d1014_policies (pid INTEGER, tiv_2015 REAL, tiv_2016 REAL, lat REAL, lon REAL);
INSERT INTO d1014_policies VALUES (1,10,5.5,10,10),(2,20,20,20,20),(3,10,30,20,20),(4,10,40,40,40),(5,50,25,30,30),(6,20,15.25,50,50);
CREATE TABLE d1014_clicks (user_id INTEGER, ts TEXT);
INSERT INTO d1014_clicks VALUES
(1,'2026-10-05 09:00:00'),(1,'2026-10-05 09:10:00'),(1,'2026-10-05 09:40:00'),(1,'2026-10-05 10:30:00'),(1,'2026-10-05 10:35:00'),
(2,'2026-10-01 08:00:00'),(2,'2026-10-01 08:31:00'),(2,'2026-10-01 20:00:00'),
(3,'2026-10-02 12:00:00'),(3,'2026-10-02 12:20:00'),(3,'2026-10-02 12:45:00'),(3,'2026-10-02 13:10:00'),(3,'2026-10-02 13:30:00');
-- 2026-10-15
CREATE TABLE d1015_ms_events (event_id INTEGER, customer_id INTEGER, client_id TEXT, user_id INTEGER, event_date TEXT);
INSERT INTO d1015_ms_events VALUES (1,1,'mobile',101,'2026-08-03'),(2,1,'mobile',101,'2026-08-20'),(3,1,'mobile',102,'2026-09-01'),(4,1,'mobile',103,'2026-09-15'),(5,1,'desktop',101,'2026-08-05'),(6,2,'mobile',201,'2026-08-11'),(7,2,'desktop',201,'2026-08-12'),(8,2,'desktop',202,'2026-09-02'),(9,2,'web',202,'2026-09-03'),(10,3,'mobile',301,'2026-09-09'),(11,3,'desktop',302,'2026-08-30'),(12,3,'desktop',302,'2026-09-30'),(13,4,'mobile',401,'2026-08-14'),(14,4,'mobile',402,'2026-09-14'),(15,4,'web',401,'2026-09-20'),(16,5,'mobile',501,'2026-08-01'),(17,5,'mobile',502,'2026-08-01'),(18,5,'mobile',501,'2026-09-05'),(19,6,'desktop',601,'2026-09-06'),(20,6,'web',602,'2026-09-07'),(21,1,'web',104,'2026-08-31');
CREATE TABLE d1015_station (id INTEGER, city TEXT);
INSERT INTO d1015_station VALUES (1,'Rome'),(2,'Oslo'),(3,'Lima'),(4,'Jerusalem'),(5,'Amsterdam'),(6,'Johannesburg'),(7,'Kuala Lumpur'),(8,'Tel Aviv'),(9,'Haifa');
CREATE TABLE d1015_shop_orders (order_id INTEGER, customer TEXT, category TEXT, amount INTEGER, status TEXT, order_date TEXT);
INSERT INTO d1015_shop_orders VALUES (1,'Dan','books',45,'completed','2026-09-01'),(2,'Dan','toys',80,'cancelled','2026-09-02'),(3,'Eve','books',60,'completed','2026-09-03'),(4,'Eve','toys',120,'completed','2026-09-04'),(5,'Gal','garden',30,'completed','2026-09-05'),(6,'Gal','garden',25,'returned','2026-09-06'),(7,'Hen','toys',55,'completed','2026-09-07'),(8,'Hen','books',20,'completed','2026-09-08'),(9,'Ivy','garden',70,'completed','2026-09-09'),(10,'Ivy','kitchen',90,'completed','2026-09-10'),(11,'Jon','kitchen',15,'cancelled','2026-09-11'),(12,'Jon','books',10,'completed','2026-09-12'),(13,'Mor','toys',35,'cancelled','2026-09-13');
CREATE TABLE d1015_cust (name TEXT, city TEXT);
INSERT INTO d1015_cust VALUES ('Dan','Haifa'),('Eve','Eilat'),('Gal','Haifa'),('Hen','Tel Aviv'),('Ivy','Eilat'),('Jon','Haifa'),('Kai','Tel Aviv'),('Lia','Eilat'),('Mor','Haifa');
CREATE TABLE d1015_emps (emp_id INTEGER, name TEXT, dept TEXT, salary INTEGER, bonus INTEGER);
INSERT INTO d1015_emps VALUES (1,'Avi','Sales',4000,1500),(2,'Bat','Sales',3500,NULL),(3,'Cal','Support',4800,300),(4,'Dor','Support',4200,NULL),(5,'Eli','Dev',9000,500),(6,'Fay','Sales',3000,2000),(7,'Gil','Support',5000,NULL),(8,'Hod','Sales',4500,500);
CREATE TABLE d1015_products (pid INTEGER, name TEXT, price REAL);
INSERT INTO d1015_products VALUES (1,'Cable',12.5),(2,'Mouse',39.99),(3,'Keyboard',40),(4,'Monitor',199),(5,'Dock',100),(6,'Hub',99.99),(7,'Pad',5),(8,'Webcam',65),(9,'Lamp',25);
CREATE TABLE d1015_company (company_code TEXT, founder TEXT);
INSERT INTO d1015_company VALUES ('C1','Lorence'),('C2','Mira'),('C3','Noam');
CREATE TABLE d1015_lead (lead_code TEXT, company_code TEXT);
INSERT INTO d1015_lead VALUES ('L1','C1'),('L2','C1'),('L3','C2');
CREATE TABLE d1015_senior (senior_code TEXT, lead_code TEXT, company_code TEXT);
INSERT INTO d1015_senior VALUES ('S1','L1','C1'),('S2','L1','C1'),('S3','L2','C1'),('S4','L3','C2'),('S4','L3','C2');
CREATE TABLE d1015_mgr (manager_code TEXT, senior_code TEXT, lead_code TEXT, company_code TEXT);
INSERT INTO d1015_mgr VALUES ('M1','S1','L1','C1'),('M2','S1','L1','C1'),('M3','S2','L1','C1'),('M4','S3','L2','C1'),('M5','S4','L3','C2');
CREATE TABLE d1015_emp (employee_code TEXT, manager_code TEXT, senior_code TEXT, lead_code TEXT, company_code TEXT);
INSERT INTO d1015_emp VALUES ('E1','M1','S1','L1','C1'),('E2','M1','S1','L1','C1'),('E3','M2','S1','L1','C1'),('E4','M3','S2','L1','C1'),('E5','M4','S3','L2','C1'),('E6','M4','S3','L2','C1'),('E7','M5','S4','L3','C2');
CREATE TABLE d1015_reports (emp_name TEXT, mgr_name TEXT);
INSERT INTO d1015_reports VALUES ('Tali','Boaz'),('Tali','Cohen'),('Udi','Boaz'),('Udi','Boaz'),('Vera','Cohen'),('Vera','Dina'),('Vera','Boaz'),('Waz',NULL),('Waz','Dina'),('Xen',NULL);
CREATE TABLE d1015_players (player_id INTEGER, group_id INTEGER);
INSERT INTO d1015_players VALUES (1,1),(2,1),(3,1),(4,2),(5,2),(6,2),(7,3),(8,3);
CREATE TABLE d1015_matches (match_id INTEGER, first_player INTEGER, second_player INTEGER, first_score INTEGER, second_score INTEGER);
INSERT INTO d1015_matches VALUES (1,1,2,15,20),(2,1,3,30,5),(3,2,3,10,40),(4,4,5,8,8),(5,6,4,12,2),(6,5,6,5,7),(7,7,8,0,0);
CREATE TABLE d1015_pmatches (player_id INTEGER, match_no INTEGER, result TEXT);
INSERT INTO d1015_pmatches VALUES (1,1,'W'),(1,2,'W'),(1,3,'L'),(1,4,'W'),(1,5,'W'),(1,6,'W'),(1,7,'L'),(2,1,'W'),(2,2,'W'),(2,3,'W'),(2,4,'W'),(2,5,'L'),(2,6,'W'),(3,1,'L'),(3,2,'L'),(3,3,'W'),(4,1,'W'),(4,2,'L'),(4,3,'W'),(4,4,'W'),(5,1,'L');
CREATE TABLE d1015_txn (txn_id INTEGER, user_id INTEGER, txn_date TEXT, status TEXT);
INSERT INTO d1015_txn VALUES (1,1,'2026-10-01','success'),(2,1,'2026-10-01','success'),(3,1,'2026-10-02','success'),(4,1,'2026-10-03','success'),(5,1,'2026-10-04','failed'),(6,1,'2026-10-05','success'),(7,1,'2026-10-06','success'),(8,2,'2026-09-28','success'),(9,2,'2026-09-29','success'),(10,2,'2026-09-30','success'),(11,2,'2026-10-01','success'),(12,2,'2026-10-02','failed'),(13,3,'2026-10-01','success'),(14,3,'2026-10-03','success'),(15,3,'2026-10-05','success'),(16,4,'2026-10-01','failed'),(17,4,'2026-10-02','failed');
CREATE TABLE d1015_views (view_id INTEGER, user_id INTEGER, country TEXT, genre TEXT, watched_at TEXT);
INSERT INTO d1015_views VALUES
(1,101,'IL','drama','2026-09-05'),
(2,102,'IL','drama','2026-09-08'),
(3,103,'IL','drama','2026-09-11'),
(4,104,'IL','drama','2026-09-14'),
(5,105,'IL','comedy','2026-09-17'),
(6,106,'IL','comedy','2026-09-20'),
(7,107,'IL','comedy','2026-09-23'),
(8,108,'IL','thriller','2026-09-26'),
(9,100,'IL','thriller','2026-09-02'),
(10,101,'IL','documentary','2026-09-05'),
(11,102,'IL','documentary','2026-09-08'),
(12,103,'IL','anime','2026-09-11'),
(13,104,'US','action','2026-09-14'),
(14,105,'US','action','2026-09-17'),
(15,106,'US','action','2026-09-20'),
(16,107,'US','comedy','2026-09-23'),
(17,108,'US','comedy','2026-09-26'),
(18,100,'US','drama','2026-09-02'),
(19,101,'US','drama','2026-09-05'),
(20,102,'US','horror','2026-09-08'),
(21,103,'FR','drama','2026-09-11'),
(22,104,'FR','drama','2026-09-14'),
(23,105,'FR','romance','2026-09-17'),
(24,150,'FR','comedy','2026-08-31'),
(25,151,'FR','comedy','2026-08-31'),
(26,152,'FR','comedy','2026-10-01'),
(27,153,'IL','anime','2026-10-01'),
(28,154,'IL','anime','2026-08-30');
CREATE TABLE d1015_sub_events (user_id INTEGER, event_type TEXT, event_date TEXT);
INSERT INTO d1015_sub_events VALUES (1,'start','2026-06-03'),(1,'pause','2026-06-20'),(1,'resume','2026-07-05'),(2,'start','2026-06-10'),(2,'cancel','2026-07-10'),(3,'start','2026-06-15'),(4,'start','2026-06-28'),(4,'pause','2026-07-30'),(5,'start','2026-07-02'),(5,'cancel','2026-08-02'),(5,'start','2026-09-15'),(6,'start','2026-07-12'),(6,'cancel','2026-07-30'),(7,'start','2026-07-20'),(8,'start','2026-08-05'),(8,'cancel','2026-09-05'),(9,'start','2026-08-18'),(9,'pause','2026-09-01'),(9,'cancel','2026-09-20'),(10,'start','2026-08-25');
-- 2026-10-16
CREATE TABLE d1016_staff (id INTEGER, name TEXT, months INTEGER, salary INTEGER);
INSERT INTO d1016_staff VALUES (1,'Ada',12,3000),(2,'Ben',24,1500),(3,'Cy',10,4000),(4,'Dana',20,2000),(5,'Eli',5,7000),(6,'Fay',36,1000),(7,'Gil',3,5000),(8,'Hod',18,2200);
CREATE TABLE d1016_units (id INTEGER, units INTEGER);
INSERT INTO d1016_units VALUES (1,1050),(2,2000),(3,340),(4,700),(5,1203),(6,50),(7,909),(8,15);
CREATE TABLE d1016_regions (name TEXT, population INTEGER, area_sqkm REAL);
INSERT INTO d1016_regions VALUES ('Galilee',1200000,4500),('Negev',650000,12000),('Sharon',1800000,1100),('Dan',3900000,700),('Jerusalem Hills',1100000,650),('Arava',20000,3000);
CREATE TABLE d1016_support (ticket_id INTEGER, channel TEXT, priority TEXT, resolved_hours REAL);
INSERT INTO d1016_support VALUES (1,'email','low',5.5),(2,'email','high',2.0),(3,'email','low',NULL),(4,'email','medium',9.0),(5,'email','low',12.0),(6,'chat','high',0.5),(7,'chat','medium',1.5),(8,'chat','low',NULL),(9,'chat','low',1.0),(10,'phone','high',0.75),(11,'phone','medium',NULL),(12,'phone','low',3.0),(13,'social','low',20.0),(14,'social','high',NULL);
CREATE TABLE d1016_devices (device_id INTEGER, model TEXT, battery_pct INTEGER);
INSERT INTO d1016_devices VALUES (1,'A1',95),(2,'A1',12),(3,'B2',49),(4,'B2',50),(5,'B2',NULL),(6,'C3',19),(7,'C3',20),(8,'C3',77),(9,'A1',3),(10,'B2',NULL),(11,'C3',64),(12,'A1',35);
CREATE TABLE d1016_depts (id INTEGER, name TEXT);
INSERT INTO d1016_depts VALUES (1,'Sales'),(2,'Dev'),(3,'HR'),(4,'Legal');
CREATE TABLE d1016_workers (id INTEGER, name TEXT, salary INTEGER, dept_id INTEGER, manager_id INTEGER);
INSERT INTO d1016_workers VALUES (1,'Noa',12000,2,NULL),(2,'Omer',9000,2,1),(3,'Pia',9500,2,2),(4,'Ron',7000,1,NULL),(5,'Shai',7000,1,4),(6,'Tal',7600,1,4),(7,'Uri',5000,3,NULL),(8,'Vered',4000,1,5),(9,'Yoni',7600,1,4);
CREATE TABLE d1016_pay (emp TEXT, salary INTEGER);
INSERT INTO d1016_pay VALUES ('a',5000),('b',8000),('c',8000),('d',6500),('e',9000),('f',9000),('g',4000),('h',6500),('i',7000);
CREATE TABLE d1016_cust (id INTEGER, name TEXT, city TEXT);
INSERT INTO d1016_cust VALUES (1,'Alma','Haifa'),(2,'Bar','Eilat'),(3,'Chen','Haifa'),(4,'Dvir','Tel Aviv'),(5,'Efrat','Eilat'),(6,'Gadi','Haifa'),(7,'Hila','Tel Aviv');
CREATE TABLE d1016_ord (id INTEGER, cust_id INTEGER, amount INTEGER);
INSERT INTO d1016_ord VALUES (1,1,120),(2,1,80),(3,3,45),(4,NULL,300),(5,5,60),(6,7,15),(7,3,90);
CREATE TABLE d1016_ppl (name TEXT, occupation TEXT);
INSERT INTO d1016_ppl VALUES ('Samantha','Doctor'),('Julia','Actor'),('Maria','Actor'),('Meera','Singer'),('Ashley','Professor'),('Ketty','Professor'),('Christeen','Professor'),('Jane','Actor'),('Jenny','Doctor'),('Priya','Singer'),('Dan','Professor'),('Zed','Doctor');
CREATE TABLE d1016_gameplay (player_id INTEGER, event_date TEXT, games_played INTEGER);
INSERT INTO d1016_gameplay VALUES (1,'2026-06-25',1),(1,'2026-05-01',5),(1,'2026-05-02',6),(2,'2026-03-01',0),(2,'2026-07-03',5),(3,'2026-03-02',1),(3,'2026-03-03',0),(3,'2026-03-04',4),(3,'2026-03-10',2);
CREATE TABLE d1016_deliv_times (city TEXT, minutes INTEGER);
INSERT INTO d1016_deliv_times VALUES ('Haifa',22),('Haifa',35),('Haifa',28),('Haifa',41),('Haifa',30),('Eilat',18),('Eilat',25),('Eilat',31),('Eilat',40),('Tel Aviv',20),('Tel Aviv',20),('Tel Aviv',25),('Tel Aviv',33),('Tel Aviv',33),('Tel Aviv',50),('Ashdod',15),('Ashdod',22),('Kfar Saba',44);
CREATE TABLE d1016_rest_rev (restaurant_id INTEGER, name TEXT, revenue INTEGER);
INSERT INTO d1016_rest_rev VALUES (1,'Pita Palace',41000),(2,'Sushi Bar',56000),(3,'Burger Barn',33500),(4,'Falafel King',29800),(5,'Pasta Casa',47200),(6,'Taco Town',38800),(7,'Grill House',87500),(8,'Salad Stop',21000),(9,'Noodle Nest',52300),(10,'Steak Spot',98000),(11,'Pizza Pit',61000),(12,'Shawarma Shack',87500),(13,'Vegan Vibes',27400),(14,'Curry Corner',44100),(15,'Bagel Bay',19900),(16,'Hummus Hub',35600),(17,'Kebab Kingdom',50500),(18,'Dim Sum Den',58900),(19,'Wrap World',24300),(20,'Soup Stop',31200);
CREATE TABLE d1016_params (rows_n INTEGER);
INSERT INTO d1016_params VALUES (6);
CREATE TABLE d1016_clicks (user_id INTEGER, ts TEXT);
INSERT INTO d1016_clicks VALUES (1,'2026-10-01 10:00:00'),(1,'2026-10-01 10:10:00'),(1,'2026-10-01 10:40:00'),(1,'2026-10-01 11:11:00'),(1,'2026-10-01 11:20:00'),(1,'2026-10-01 15:00:00'),(2,'2026-10-01 09:00:00'),(2,'2026-10-01 09:05:00'),(2,'2026-10-01 09:50:00'),(2,'2026-10-01 09:55:00'),(2,'2026-10-01 10:00:00'),(2,'2026-10-01 10:20:00'),(3,'2026-10-01 23:50:00'),(3,'2026-10-02 00:10:00'),(3,'2026-10-02 12:00:00');
-- 2026-10-17
CREATE TABLE d1017_customers (customer_id INTEGER, name TEXT, signup_date TEXT, country TEXT, email TEXT);
INSERT INTO d1017_customers VALUES (1,'Noa','2026-01-05','IL','noa@gmail.com'),(2,'Omer','2026-01-12','IL','omer@walla.co.il'),(3,'Dana','2026-02-03','US','dana@gmail.com'),(4,'Eli','2026-02-20','IL','eli@walla.co.il'),(5,'Maya','2026-03-08','US','maya@yahoo.com'),(6,'Tal','2026-03-15','IL','tal@gmail.com'),(7,'Yoav','2026-04-01','DE','yoav@gmx.de'),(8,'Lior','2026-04-22','IL','lior@gmail.com');
CREATE TABLE d1017_orders (order_id INTEGER, customer_id INTEGER, order_date TEXT, status TEXT, channel TEXT, amount REAL);
INSERT INTO d1017_orders VALUES (1,1,'2026-01-10','delivered','web',120),(2,1,'2026-02-14','delivered','app',80),(3,2,'2026-01-20','delivered','web',200),(4,2,'2026-02-02','cancelled','web',150),(5,3,'2026-02-10','delivered','app',60),(6,3,'2026-03-05','delivered','app',90),(7,3,'2026-03-25','returned','web',70),(8,4,'2026-03-02','delivered','store',300),(9,5,'2026-03-18','delivered','web',110),(10,5,'2026-04-04','delivered','app',130),(11,6,'2026-03-30','cancelled','app',40),(12,1,'2026-03-12','delivered','web',100),(13,2,'2026-04-09','delivered','store',250),(14,8,'2026-04-28','cancelled','web',55);
CREATE TABLE d1017_sales (sale_id INTEGER, product TEXT, category TEXT, qty INTEGER, price REAL);
INSERT INTO d1017_sales VALUES (1,'Cable','Accessories',30,10),(2,'Case','Accessories',12,25),(3,'Charger','Accessories',8,40),(4,'Phone','Devices',3,500),(5,'Tablet','Devices',2,400),(6,'Watch','Devices',2,600),(7,'Novel','Books',20,15),(8,'Atlas','Books',4,60),(9,'Comics','Books',40,10);
CREATE TABLE d1017_emp (emp_id INTEGER, name TEXT, dept TEXT, salary INTEGER, bonus INTEGER);
INSERT INTO d1017_emp VALUES (1,'Avi','Eng',20000,2000),(2,'Bar','Eng',24000,NULL),(3,'Gal','Eng',18000,1000),(4,'Dor','Sales',15000,3000),(5,'Hila','Sales',14000,NULL),(6,'Ido','HR',13000,NULL),(7,'Keren','Data',22000,4000),(8,'Lev','Data',21000,NULL);
CREATE TABLE d1017_tickets (ticket_id INTEGER, priority TEXT, opened_at TEXT, closed_at TEXT);
INSERT INTO d1017_tickets VALUES (1,'high','2026-05-01','2026-05-03'),(2,'high','2026-05-02',NULL),(3,'low','2026-05-02','2026-05-09'),(4,'low','2026-05-04',NULL),(5,'low','2026-05-05',NULL),(6,'med','2026-05-03','2026-05-04'),(7,'med','2026-05-06','2026-05-10'),(8,'high','2026-05-07','2026-05-08');
CREATE TABLE d1017_fr_sent (sender_id INTEGER, send_to_id INTEGER, request_date TEXT);
INSERT INTO d1017_fr_sent VALUES (1,2,'2026-06-01'),(1,3,'2026-06-01'),(1,3,'2026-06-02'),(2,3,'2026-06-03'),(3,4,'2026-06-03'),(4,1,'2026-06-04'),(5,1,'2026-06-05'),(5,2,'2026-06-05');
CREATE TABLE d1017_fr_acc (requester_id INTEGER, accepter_id INTEGER, accept_date TEXT);
INSERT INTO d1017_fr_acc VALUES (1,2,'2026-06-02'),(1,3,'2026-06-03'),(1,3,'2026-06-04'),(2,3,'2026-06-05'),(5,1,'2026-06-06');
CREATE TABLE d1017_accounts (id INTEGER, name TEXT);
INSERT INTO d1017_accounts VALUES (1,'Ana'),(2,'Ben'),(3,'Cal'),(4,'Dina'),(5,'Eyal');
CREATE TABLE d1017_acct_logins (id INTEGER, login_date TEXT);
INSERT INTO d1017_acct_logins VALUES (1,'2026-06-01'),(1,'2026-06-02'),(1,'2026-06-02'),(1,'2026-06-03'),(1,'2026-06-04'),(2,'2026-06-01'),(2,'2026-06-02'),(2,'2026-06-03'),(2,'2026-06-05'),(2,'2026-06-06'),(2,'2026-06-07'),(3,'2026-06-10'),(3,'2026-06-11'),(3,'2026-06-12'),(3,'2026-06-13'),(3,'2026-06-20'),(4,'2026-06-01'),(4,'2026-06-03'),(4,'2026-06-05'),(4,'2026-06-07'),(5,'2026-05-29'),(5,'2026-05-30'),(5,'2026-05-31'),(5,'2026-06-01'),(5,'2026-06-02');
CREATE TABLE d1017_plays (player_id INTEGER, event_date TEXT, games INTEGER);
INSERT INTO d1017_plays VALUES (1,'2026-07-01',3),(1,'2026-07-02',2),(1,'2026-07-05',1),(2,'2026-07-01',4),(2,'2026-07-03',2),(3,'2026-07-01',1),(3,'2026-07-02',5),(4,'2026-07-02',2),(4,'2026-07-03',3),(5,'2026-07-02',1),(6,'2026-07-03',2),(7,'2026-07-03',1),(7,'2026-07-04',2);
-- 2026-10-18
CREATE TABLE d1018_courses (course_id INTEGER, title TEXT, category TEXT, price INTEGER, rating REAL, published TEXT);
INSERT INTO d1018_courses VALUES (1,'SQL Basics','data',0,4.5,'2026-01-10'),(2,'Advanced SQL Window Functions','data',120,4.8,'2026-02-15'),(3,'Python for Analysts','data',80,NULL,'2026-03-01'),(4,'UX Fundamentals','design',60,4.2,'2025-11-20'),(5,'Figma Masterclass','design',45,4.0,'2026-04-05'),(6,'Intro to Marketing','business',30,3.9,'2025-09-12'),(7,'Negotiation Skills','business',90,NULL,'2026-05-18'),(8,'Data Storytelling','data',70,4.6,'2026-06-01'),(9,'Brand Design','design',110,4.4,'2026-02-02'),(10,'Excel Sql Tricks','data',0,3.7,'2025-12-30');
CREATE TABLE d1018_enroll (course_id INTEGER, student TEXT, enrolled_on TEXT, paid INTEGER);
INSERT INTO d1018_enroll VALUES (1,'Ari','2026-02-01',0),(1,'Bella','2026-02-03',0),(2,'Ari','2026-03-01',120),(2,'Cody','2026-03-04',120),(2,'Cody','2026-03-20',120),(3,'Dana','2026-04-01',80),(4,'Bella','2026-01-15',60),(4,'Eli','2026-01-20',55),(5,'Eli','2026-05-01',45),(8,'Ari','2026-07-01',70),(8,'Dana','2026-07-02',70),(8,'Bella','2026-07-09',63),(9,'Cody','2026-05-05',110);
CREATE TABLE d1018_wands (id INTEGER, code INTEGER, coins_needed INTEGER, power INTEGER);
INSERT INTO d1018_wands VALUES (1,1,3688,8),(2,1,3010,8),(3,1,5000,9),(4,2,1500,5),(5,2,1200,5),(6,2,900,3),(7,3,100,5),(8,3,200,3),(9,4,700,9),(10,4,650,9),(11,4,800,2),(12,5,50,9),(13,6,400,7),(14,6,350,7),(15,6,500,2);
CREATE TABLE d1018_wand_props (code INTEGER, age INTEGER, is_evil INTEGER);
INSERT INTO d1018_wand_props VALUES (1,45,0),(2,40,0),(3,40,1),(4,10,0),(5,10,1),(6,25,0);
CREATE TABLE d1018_visits (visit_id INTEGER, customer_id INTEGER, visit_date TEXT);
INSERT INTO d1018_visits VALUES (1,101,'2026-03-01'),(2,102,'2026-03-01'),(3,101,'2026-03-02'),(4,103,'2026-03-03'),(5,104,'2026-03-03'),(6,104,'2026-03-04'),(7,104,'2026-03-05'),(8,102,'2026-03-06'),(9,105,'2026-03-06');
CREATE TABLE d1018_txns (txn_id INTEGER, visit_id INTEGER, amount INTEGER);
INSERT INTO d1018_txns VALUES (1,1,50),(2,2,0),(3,5,120),(4,8,15),(5,9,40),(6,5,20);
CREATE TABLE d1018_friends (user1 INTEGER, user2 INTEGER);
INSERT INTO d1018_friends VALUES (1,2),(3,1),(1,4),(2,5),(6,1);
CREATE TABLE d1018_likes (user_id INTEGER, page_id INTEGER);
INSERT INTO d1018_likes VALUES (1,88),(1,23),(2,88),(2,23),(2,24),(3,24),(3,56),(4,23),(4,77),(5,99),(6,77),(6,12),(7,50);
CREATE TABLE d1018_user_visits (user_id INTEGER, visit_date TEXT);
INSERT INTO d1018_user_visits VALUES (1,'2026-05-01'),(1,'2026-05-09'),(1,'2026-06-20'),(2,'2026-06-01'),(2,'2026-06-30'),(3,'2026-02-14'),(4,'2026-06-10'),(4,'2026-06-10'),(4,'2026-06-25');
CREATE TABLE d1018_hackers (hacker_id INTEGER, name TEXT);
INSERT INTO d1018_hackers VALUES (1,'Ana'),(2,'Ben'),(3,'Cy'),(4,'Dor'),(5,'Eli'),(6,'Fay'),(7,'Gil'),(8,'Hod'),(9,'Ivy');
CREATE TABLE d1018_chals (challenge_id INTEGER, hacker_id INTEGER);
INSERT INTO d1018_chals VALUES (1,1),(2,1),(3,1),(4,1),(5,1),(6,1),(7,2),(8,2),(9,2),(10,2),(11,2),(12,2),(13,3),(14,3),(15,3),(16,3),(17,3),(18,4),(19,4),(20,4),(21,4),(22,4),(23,5),(24,5),(25,5),(26,5),(27,6),(28,6),(29,6),(30,7),(31,7),(32,7),(33,8),(34,8),(35,9);
CREATE TABLE d1018_logs (log_id INTEGER);
INSERT INTO d1018_logs VALUES (1),(2),(3),(7),(8),(10),(11),(12),(15),(20),(21);
CREATE TABLE d1018_acct_events (account_id TEXT, user_id INTEGER, event_date TEXT);
INSERT INTO d1018_acct_events VALUES ('A1',1,'2026-03-05'),('A1',1,'2026-04-10'),('A1',2,'2026-03-12'),('A1',3,'2026-03-20'),('A1',3,'2026-04-02'),('A1',3,'2026-04-28'),('A1',4,'2026-04-03'),('A2',5,'2026-03-01'),('A2',5,'2026-03-31'),('A2',6,'2026-04-15'),('A2',7,'2026-03-15'),('A3',8,'2026-02-10'),('A3',8,'2026-04-05'),('A4',9,'2026-03-09'),('A4',9,'2026-04-30');
CREATE TABLE d1018_clicks (user_id INTEGER, ts TEXT);
INSERT INTO d1018_clicks VALUES (1,'2026-09-01 09:00:00'),(1,'2026-09-01 09:10:00'),(1,'2026-09-01 09:40:00'),(1,'2026-09-01 10:20:00'),(1,'2026-09-01 10:25:00'),(1,'2026-09-02 08:00:00'),(2,'2026-09-01 23:50:00'),(2,'2026-09-02 00:10:00'),(3,'2026-09-01 12:00:00');
CREATE TABLE d1018_user_activity (username TEXT, activity TEXT, start_date TEXT, end_date TEXT);
INSERT INTO d1018_user_activity VALUES ('Alice','Travel','2026-02-12','2026-02-20'),('Alice','Dancing','2026-02-21','2026-02-23'),('Alice','Travel','2026-02-24','2026-02-28'),('Bob','Travel','2026-02-11','2026-02-18'),('Cara','Swim','2026-01-05','2026-01-06'),('Cara','Run','2026-01-10','2026-01-11'),('Dan','Read','2026-03-01','2026-03-02'),('Dan','Read','2026-03-05','2026-03-06'),('Dan','Chess','2026-03-09','2026-03-09');
CREATE TABLE d1018_gscores (player_name TEXT, gender TEXT, day TEXT, score_points INTEGER);
INSERT INTO d1018_gscores VALUES ('Ayala','F','2026-04-01',3),('Bella','F','2026-04-03',7),('Cora','F','2026-04-04',2),('Dina','F','2026-04-09',5),('Omer','M','2026-04-02',6),('Noam','M','2026-04-03',4),('Ron','M','2026-04-05',9),('Tal','M','2026-04-07',1);
-- 2026-10-19
CREATE TABLE d1019_biz_trips (trip_id INTEGER, driver_id INTEGER, purpose TEXT, miles REAL);
INSERT INTO d1019_biz_trips VALUES (1,11,'Meeting',12.5),(2,11,'Meeting',8),(3,12,'Airport',30.2),(4,12,'Airport',NULL),(5,13,'Meeting',5.5),(6,13,'Training',20),(7,14,'Client Visit',14),(8,14,'Client Visit',16),(9,15,'Training',10),(10,15,'Errand',3.4);
CREATE TABLE d1019_pay (emp_id INTEGER, dept TEXT, salary INTEGER, bonus INTEGER);
INSERT INTO d1019_pay VALUES (1,'Sales',8000,500),(2,'Sales',7000,NULL),(3,'Sales',9000,1000),(4,'Dev',15000,NULL),(5,'Dev',14000,2000),(6,'HR',6000,NULL),(7,'Ops',7500,300),(8,'Ops',7200,NULL),(9,'Ops',6800,200);
CREATE TABLE d1019_customers (cust_id INTEGER, name TEXT, email TEXT, city TEXT, signup_date TEXT);
INSERT INTO d1019_customers VALUES (1,'Dana','dana@gmail.com','Haifa','2026-01-10'),(2,'Eli','eli@walla.co.il','Tel Aviv','2026-02-14'),(3,'Gal','gal@mail.com',NULL,'2026-03-02'),(4,'Hila','hila@bezeq.co.il','Haifa','2025-12-30'),(5,'Itay','itay@corp.co.il',NULL,'2026-05-20'),(6,'Lior','lior@gmail.com','Eilat','2026-06-01'),(7,'Maya','maya@co.il.example.com','Tel Aviv','2026-07-07'),(8,'Noa','noa@yahoo.co.il','Eilat','2026-08-15');
CREATE TABLE d1019_orders (order_id INTEGER, cust_id INTEGER, status TEXT, amount INTEGER, order_date TEXT);
INSERT INTO d1019_orders VALUES (1,1,'delivered',150,'2026-02-01'),(2,1,'delivered',200,'2026-03-01'),(3,1,'cancelled',500,'2026-03-05'),(4,2,'delivered',100,'2026-03-10'),(5,2,'delivered',120,'2026-04-10'),(6,2,'delivered',90,'2026-05-10'),(7,3,'returned',300,'2026-04-01'),(8,5,'delivered',900,'2026-06-01'),(9,6,'cancelled',80,'2026-06-15'),(10,8,'delivered',60,'2026-09-01'),(11,8,'delivered',50,'2026-09-20');
CREATE TABLE d1019_weather (id INTEGER, record_date TEXT, temp INTEGER);
INSERT INTO d1019_weather VALUES (1,'2026-03-01',10),(2,'2026-03-02',15),(3,'2026-03-03',12),(4,'2026-03-04',14),(5,'2026-03-06',20),(6,'2026-03-07',19),(7,'2026-03-08',25);
CREATE TABLE d1019_prod_sales (sale_id INTEGER, product_id INTEGER, year INTEGER, quantity INTEGER, price INTEGER);
INSERT INTO d1019_prod_sales VALUES (1,100,2024,10,500),(2,100,2025,12,600),(3,200,2025,5,800),(4,200,2026,7,800),(5,300,2023,3,100),(6,300,2023,4,110),(7,300,2024,9,120);
CREATE TABLE d1019_seq_log (id INTEGER, num INTEGER);
INSERT INTO d1019_seq_log VALUES (1,5),(2,5),(3,5),(4,7),(5,5),(6,8),(7,8),(8,8),(9,8),(10,5),(11,7),(12,7);
CREATE TABLE d1019_basket (txn_id INTEGER, product TEXT);
INSERT INTO d1019_basket VALUES (1,'Milk'),(1,'Bread'),(1,'Eggs'),(2,'Milk'),(2,'Bread'),(3,'Bread'),(3,'Eggs'),(4,'Milk'),(4,'Eggs'),(4,'Bread'),(5,'Tea');
CREATE TABLE d1019_user_tx (tx_id INTEGER, user_id INTEGER, spend REAL, tx_date TEXT);
INSERT INTO d1019_user_tx VALUES (1,111,100.5,'2026-01-08'),(2,111,55,'2026-01-12'),(3,111,89.6,'2026-02-05'),(4,111,20,'2026-03-01'),(5,222,40,'2026-01-03'),(6,222,60,'2026-01-03'),(7,222,15.25,'2026-01-03'),(8,333,70,'2026-02-02'),(9,333,30,'2026-02-09'),(10,444,12,'2026-02-11'),(11,444,18,'2026-02-12'),(12,444,22,'2026-02-12');
CREATE TABLE d1019_charge_log (session_id INTEGER, station_id INTEGER, day TEXT, minutes INTEGER);
INSERT INTO d1019_charge_log VALUES (1,1,'2026-05-01',40),(2,1,'2026-05-01',35),(3,1,'2026-05-02',50),(4,1,'2026-05-04',90),(5,1,'2026-05-04',10),(6,2,'2026-05-01',60),(7,2,'2026-05-03',20),(8,2,'2026-05-03',45),(9,3,'2026-05-02',30);
CREATE TABLE d1019_rest_visits (customer_id INTEGER, visited_on TEXT, amount INTEGER);
INSERT INTO d1019_rest_visits VALUES (1,'2026-06-01',100),(2,'2026-06-01',50),(3,'2026-06-02',120),(4,'2026-06-03',80),(5,'2026-06-04',200),(1,'2026-06-05',90),(6,'2026-06-06',110),(7,'2026-06-07',60),(2,'2026-06-07',40),(8,'2026-06-08',150),(3,'2026-06-09',70),(9,'2026-06-10',130);
CREATE TABLE d1019_mail (id INTEGER, sender TEXT, receiver TEXT, sent_day INTEGER);
INSERT INTO d1019_mail VALUES (1,'avi','dana',1),(2,'avi','eli',1),(3,'avi','gal',2),(4,'dana','avi',2),(5,'dana','eli',3),(6,'dana','gal',3),(7,'eli','avi',3),(8,'gal','eli',4),(9,'gal','dana',4),(10,'hila','avi',5),(11,'bar','avi',5),(12,'bar','dana',6),(13,'eli','gal',6);
CREATE TABLE d1019_driver_trips (trip_id INTEGER, driver_id INTEGER, trip_date TEXT, earnings INTEGER);
INSERT INTO d1019_driver_trips VALUES (1,1,'2026-01-10',100),(2,2,'2026-01-15',150),(3,1,'2026-02-03',50),(4,2,'2026-02-20',120),(5,3,'2026-02-25',90),(6,1,'2026-03-09',200),(7,3,'2026-03-14',400),(8,2,'2026-04-02',300),(9,3,'2026-04-18',10);
-- 2026-10-20
CREATE TABLE d1020_acct_tx (tx_id INTEGER, account_id INTEGER, amount REAL, tx_type TEXT);
INSERT INTO d1020_acct_tx VALUES (1,101,100.5,'Deposit'),(2,101,40,'Withdrawal'),(3,102,300,'Deposit'),(4,101,25,'Deposit'),(5,102,350,'Withdrawal'),(6,103,80,'Deposit'),(7,103,80,'Withdrawal'),(8,104,15.25,'Deposit'),(9,102,120,'Deposit'),(10,105,60,'Withdrawal'),(11,105,10,'Deposit');
CREATE TABLE d1020_jobs (job_id INTEGER, company_id INTEGER, title TEXT, description TEXT);
INSERT INTO d1020_jobs VALUES (1,10,'Data Analyst','Analyze sales data'),(2,10,'Data Analyst','Analyze sales data'),(3,10,'Data Analyst','Build dashboards'),(4,20,'Data Analyst','Analyze sales data'),(5,30,'Engineer','Write backend code'),(6,30,'Engineer','Write backend code'),(7,30,'Engineer','Write backend code'),(8,40,'Designer','Design UI'),(9,40,'Designer','Design logos'),(10,50,'Engineer','Write backend code'),(11,50,'Analyst','Write backend code');
CREATE TABLE d1020_orders (order_id INTEGER, customer TEXT, amount REAL, discount REAL, status TEXT);
INSERT INTO d1020_orders VALUES (1,'noa',120,20,'completed'),(2,'noa',80,NULL,'completed'),(3,'noa',60,NULL,'cancelled'),(4,'avi',200,50,'completed'),(5,'dana',45,NULL,'completed'),(6,'dana',90,10,'completed'),(7,'dana',30,NULL,'completed'),(8,'lior',150,NULL,'completed'),(9,'lior',70,5,'cancelled'),(10,'maya',40,NULL,'completed'),(11,'maya',35,5,'completed');
CREATE TABLE d1020_products (product_id INTEGER, name TEXT, category TEXT, price REAL, stock INTEGER);
INSERT INTO d1020_products VALUES (1,'lamp','home',60,5),(2,'sofa','home',900,0),(3,'mug','home',12,40),(4,'pen','office',3,200),(5,'desk','office',250,0),(6,'chair','office',120,8),(7,'cable','tech',10,0),(8,'mouse','tech',25,60),(9,'laptop','tech',1500,3),(10,'monitor','tech',400,0),(11,'tape','office',2,0),(12,'vase','home',55,0);
CREATE TABLE d1020_members (member_id INTEGER, email TEXT, plan TEXT, joined TEXT);
INSERT INTO d1020_members VALUES (1,'noa@mail.co.il','free','2026-01-05'),(2,'avi@gmail.com','free','2026-01-09'),(3,'dana@walla.co.il','pro','2026-02-01'),(4,'lior@corp.com','pro','2026-02-14'),(5,'maya@mail.co.il','pro','2026-03-03'),(6,'tal@proton.me','team','2026-03-20'),(7,'gal@gmail.com','team','2026-04-02'),(8,'ron@uni.ac.il','free','2026-04-11'),(9,'eli@x.co.il','free','2026-05-01'),(10,'hila@co.il.example.com','pro','2026-05-09');
CREATE TABLE d1020_trans (trans_id INTEGER, country TEXT, state TEXT, amount INTEGER, trans_date TEXT);
INSERT INTO d1020_trans VALUES (1,'US','approved',1000,'2026-07-18'),(2,'US','declined',2000,'2026-07-19'),(3,'US','approved',2000,'2026-08-02'),(4,'IL','approved',300,'2026-08-05'),(5,'IL','declined',150,'2026-08-31'),(6,'IL','declined',500,'2026-08-31'),(7,'US','approved',500,'2026-08-31'),(8,NULL,'approved',70,'2026-08-10'),(9,NULL,'declined',30,'2026-08-11'),(10,'IL','approved',400,'2026-09-01'),(11,'US','declined',90,'2026-07-01');
CREATE TABLE d1020_snap_users (user_id INTEGER, age_bucket TEXT);
INSERT INTO d1020_snap_users VALUES (1,'21-25'),(2,'21-25'),(3,'26-30'),(4,'26-30'),(5,'31-35'),(6,'31-35'),(7,'36-40');
CREATE TABLE d1020_snap_activity (activity_id INTEGER, user_id INTEGER, activity_type TEXT, time_spent REAL, activity_date TEXT);
INSERT INTO d1020_snap_activity VALUES (1,1,'send',4.5,'2026-08-01'),(2,1,'open',3.5,'2026-08-01'),(3,2,'send',2.2,'2026-08-02'),(4,2,'chat',30,'2026-08-02'),(5,2,'open',6,'2026-08-03'),(6,3,'send',10,'2026-08-01'),(7,3,'open',5,'2026-08-02'),(8,4,'open',5,'2026-08-03'),(9,4,'chat',12,'2026-08-03'),(10,5,'send',7,'2026-08-01'),(11,6,'send',5,'2026-08-02'),(12,6,'open',9,'2026-08-02'),(13,6,'chat',3,'2026-08-03'),(14,7,'chat',20,'2026-08-03'),(15,7,'chat',5,'2026-08-04');
CREATE TABLE d1020_user_activity (user_id INTEGER, activity_month TEXT);
INSERT INTO d1020_user_activity VALUES (1,'2026-07'),(1,'2026-08'),(1,'2026-09'),(1,'2026-09'),(2,'2026-08'),(2,'2026-09'),(3,'2026-09'),(3,'2026-09'),(4,'2026-06'),(4,'2026-09'),(5,'2026-07'),(5,'2026-08'),(6,'2026-09'),(7,'2026-10'),(8,'2026-08'),(8,'2026-09'),(9,'2026-09'),(10,'2026-05');
CREATE TABLE d1020_call_events (event_id INTEGER, user_id INTEGER, client_id TEXT, event_type TEXT);
INSERT INTO d1020_call_events VALUES (1,1,'ios','call_start'),(2,1,'ios','call_end'),(3,1,'ios','message'),(4,2,'ios','call_start'),(5,2,'ios','message'),(6,2,'ios','message'),(7,3,'web','call_drop'),(8,3,'web','call_start'),(9,4,'web','message'),(10,4,'web','call_end'),(11,5,'android','call_start'),(12,5,'android','call_end'),(13,6,'android','call_end'),(14,6,'android','message'),(15,7,'android','call_end'),(16,8,'web','call_start'),(17,8,'web','message'),(18,8,'web','message'),(19,9,'ios','search'),(20,9,'ios','call_start');
CREATE TABLE d1020_staff (staff_id INTEGER, name TEXT, dept TEXT, salary INTEGER, manager_id INTEGER);
INSERT INTO d1020_staff VALUES (1,'Orit','eng',30000,NULL),(2,'Boaz','eng',22000,1),(3,'Chen','eng',18000,2),(4,'Dor','eng',18000,2),(5,'Efrat','sales',15000,NULL),(6,'Fadi','sales',9000,5),(7,'Gili','sales',12000,5),(8,'Hadar','ops',11000,1),(9,'Itay','ops',11000,8),(10,'Yael','ops',14000,1);
CREATE TABLE d1020_meas (measurement_id INTEGER, measurement_value REAL, measurement_time TEXT);
INSERT INTO d1020_meas VALUES (9001,115.5,'2026-07-10 09:00:00'),(9002,300.25,'2026-07-10 08:00:00'),(9003,1,'2026-07-10 11:00:00'),(9004,2.5,'2026-07-10 10:30:00'),(9005,20,'2026-07-10 14:00:00'),(9006,35.75,'2026-07-10 12:15:00'),(9007,10,'2026-07-11 07:00:00'),(9008,7.5,'2026-07-11 06:00:00'),(9009,100,'2026-07-12 13:00:00'),(9010,4,'2026-07-12 05:00:00'),(9011,6,'2026-07-12 22:00:00');
CREATE TABLE d1020_spend (txn_id INTEGER, product_id INTEGER, spend REAL, txn_date TEXT);
INSERT INTO d1020_spend VALUES (1,1,100,'2023-03-01'),(2,1,50,'2023-11-20'),(3,1,200,'2024-01-15'),(4,1,100,'2025-06-30'),(5,1,160,'2025-09-09'),(6,2,500,'2023-05-05'),(7,2,250,'2025-02-02'),(8,2,300,'2025-12-12'),(9,3,80,'2024-04-04'),(10,3,40,'2024-08-08'),(11,3,60,'2025-01-01'),(12,1,40,'2024-12-31');
CREATE TABLE d1020_tweets (user_id INTEGER, tweet_date TEXT, tweet_count INTEGER);
INSERT INTO d1020_tweets VALUES (111,'2026-06-01',2),(111,'2026-06-02',1),(111,'2026-06-03',3),(111,'2026-06-04',4),(111,'2026-06-07',5),(111,'2026-06-08',2),(112,'2026-06-02',6),(112,'2026-06-03',2),(112,'2026-06-05',4),(113,'2026-06-04',7);
CREATE TABLE d1020_sessions (session_id INTEGER, user_id INTEGER, start_sec INTEGER, end_sec INTEGER);
INSERT INTO d1020_sessions VALUES (1,1,0,100),(2,1,0,60),(3,2,0,200),(4,2,0,50);
CREATE TABLE d1020_views (view_id INTEGER, session_id INTEGER, post_id INTEGER, view_start INTEGER, view_end INTEGER);
INSERT INTO d1020_views VALUES (1,1,10,5,30),(2,1,11,20,45),(3,1,12,45,50),(4,1,13,70,90),(5,2,10,0,10),(6,2,14,10,20),(7,3,15,10,190),(8,3,16,50,100),(9,3,17,60,70);
CREATE TABLE d1020_wallet (tx_id INTEGER, user_name TEXT, tx_date TEXT, amount INTEGER);
INSERT INTO d1020_wallet VALUES (1,'noa','2026-09-01',100),(2,'noa','2026-09-03',-60),(3,'noa','2026-09-05',-70),(4,'noa','2026-09-07',200),(5,'noa','2026-09-09',-300),(6,'avi','2026-09-02',50),(7,'avi','2026-09-04',-50),(8,'avi','2026-09-06',20),(9,'dana','2026-09-01',-10),(10,'dana','2026-09-01',30),(11,'dana','2026-09-02',-5),(12,'lior','2026-09-03',10),(13,'lior','2026-09-03',-20),(14,'lior','2026-09-08',40);
-- 2026-10-21
CREATE TABLE d1021_payments (id INTEGER, user_email TEXT, amount INTEGER, discount INTEGER, payment_method TEXT);
INSERT INTO d1021_payments VALUES (1,'a@x.com',1200,200,'card'),(2,'b@x.com',1000,NULL,'card'),(3,'c@x.com',500,50,'paypal'),(4,'d@x.com',800,NULL,NULL),(5,'e@x.com',2000,300,NULL),(6,'f@x.com',650,0,'bank'),(7,'g@x.com',900,100,'paypal');
CREATE TABLE d1021_subs (id INTEGER, user_email TEXT, plan TEXT, status TEXT, monthly_price INTEGER);
INSERT INTO d1021_subs VALUES (1,'a@x.com','Basic','active',10),(2,'b@x.com','Basic','canceled',10),(3,'c@x.com','Basic','paused',10),(4,'d@x.com','Premium','canceled',40),(5,'e@x.com','Premium','canceled',40),(6,'f@x.com','Pro','active',25),(7,'g@x.com','Pro','active',25),(8,'h@x.com','Pro','paused',25),(9,'i@x.com','Basic','active',10);
CREATE TABLE d1021_lines (id INTEGER, category TEXT, quantity INTEGER, unit_price REAL);
INSERT INTO d1021_lines VALUES (1,'Electronics',4,1500.0),(2,'Electronics',2,2000.0),(3,'Books',50,19.9),(4,'Books',30,35.0),(5,'Home',10,500.0),(6,'Home',5,1000.0),(7,'Toys',20,45.5),(8,'Clothing',100,99.9),(9,'Clothing',5,100.0),(10,'Toys',3,120.0);
CREATE TABLE d1021_items (id INTEGER, name TEXT, category TEXT, price INTEGER);
INSERT INTO d1021_items VALUES (1,'Coffee Beans 1kg','Grocery',890),(2,'Iced Coffee Bottle','Grocery',15),(3,'Coffee Table','Furniture',7500),(4,'Manual Grinder','Kitchen',1290),(5,'Coffee Maker Deluxe','Kitchen',5990),(6,NULL,'Kitchen',100),(7,'Coffee Filters','Grocery',890),(8,'Tea Bags','Grocery',20),(9,'Coffee Mug','Kitchen',45);
CREATE TABLE d1021_catalog (id INTEGER, title TEXT, price INTEGER, in_stock INTEGER);
INSERT INTO d1021_catalog VALUES (1,'Laptop X',89990,1),(2,'Laptop Y',89990,0),(3,'Phone',49990,1),(4,'Cable',NULL,1),(5,'Mouse',150,1),(6,'Dock',89990,1);
CREATE TABLE d1021_prod (product_id INTEGER, name TEXT, price INTEGER, stock INTEGER);
INSERT INTO d1021_prod VALUES (1,'Notebook',20,100),(2,'Pen',5,500),(3,'Stapler',35,40),(4,'Marker',8,0),(5,'Folder',12,70),(6,'Tape',9,15);
CREATE TABLE d1021_oi (order_item_id INTEGER, order_id INTEGER, product_id INTEGER, qty INTEGER);
INSERT INTO d1021_oi VALUES (1,100,1,2),(2,100,2,10),(3,101,2,5),(4,102,NULL,1),(5,103,4,3),(6,103,1,1);
CREATE TABLE d1021_posts (post_id INTEGER, user_id INTEGER, likes INTEGER);
INSERT INTO d1021_posts VALUES (1,100,10),(2,100,40),(3,100,10),(4,200,20),(5,200,20),(6,200,50),(7,300,5),(8,400,8),(9,400,8),(10,100,22);
CREATE TABLE d1021_usage (usage_date TEXT, account_id INTEGER, api_calls INTEGER);
INSERT INTO d1021_usage VALUES ('2026-06-01',100,100),('2026-06-02',100,100),('2026-06-03',100,400),('2026-06-04',100,100),('2026-06-05',100,100),('2026-06-01',200,50),('2026-06-02',200,60),('2026-06-03',200,40),('2026-06-04',200,50),('2026-06-01',400,100),('2026-06-02',400,100),('2026-06-03',400,300),('2026-06-04',400,300),('2026-06-05',400,100),('2026-06-06',400,100);
CREATE TABLE d1021_custs (customer_id INTEGER, name TEXT);
INSERT INTO d1021_custs VALUES (1,'Anna'),(2,'Boris'),(3,'Vera'),(4,'Gleb'),(5,'Dina');
CREATE TABLE d1021_ords (order_id INTEGER, customer_id INTEGER, ordered_at TEXT, amount INTEGER);
INSERT INTO d1021_ords VALUES (1,1,'2026-07-10',100),(2,1,'2026-01-05',50),(3,2,'2026-06-16',70),(4,2,NULL,30),(5,3,'2026-06-17',90),(6,5,'2026-05-01',10),(7,5,'2026-07-18',40);
CREATE TABLE d1021_users2 (id INTEGER, name TEXT, city TEXT);
INSERT INTO d1021_users2 VALUES (1,'Anna','Moscow'),(2,'Boris','Moscow'),(3,'Viktor','Moscow'),(4,'Galina','Kazan'),(5,'Dmitry','Kazan'),(6,'Igor','Sochi'),(7,'Lena',NULL),(8,'Oleg',NULL);
CREATE TABLE d1021_funnel (user_id INTEGER, step TEXT, event_date TEXT);
INSERT INTO d1021_funnel VALUES (1,'view','2026-05-01'),(1,'cart','2026-05-01'),(1,'checkout','2026-05-02'),(1,'purchase','2026-05-02'),(2,'view','2026-05-01'),(2,'view','2026-05-03'),(2,'cart','2026-05-03'),(3,'view','2026-05-02'),(3,'cart','2026-05-02'),(3,'checkout','2026-05-02'),(3,'checkout','2026-05-04'),(4,'view','2026-05-04'),(5,'view','2026-05-05'),(5,'cart','2026-05-05'),(5,'checkout','2026-05-06'),(5,'purchase','2026-05-06'),(6,'view','2026-05-06'),(6,'cart','2026-05-06'),(6,'cart','2026-05-07');
CREATE TABLE d1021_pay (segment TEXT, amount INTEGER);
INSERT INTO d1021_pay VALUES ('retail',100),('retail',200),('retail',900),('retail',150),('retail',200),('vip',1000),('vip',2000),('vip',3000),('vip',9000),('smb',500),('smb',500),('smb',700),('smb',300),('smb',2500),('smb',400),('solo',75);
CREATE TABLE d1021_cust_changes (customer_id INTEGER, segment TEXT, changed_at TEXT);
INSERT INTO d1021_cust_changes VALUES (1,'Bronze','2026-01-01'),(1,'Bronze','2026-02-10'),(1,'Silver','2026-04-01'),(1,'Gold','2026-10-01'),(2,'Silver','2026-03-15'),(3,'Bronze','2026-01-20'),(3,NULL,'2026-05-01'),(3,NULL,'2026-06-01'),(3,'Gold','2026-08-01'),(3,'Gold','2026-09-01');
CREATE TABLE d1021_touches (touch_id INTEGER, user_id INTEGER, touch_time TEXT, channel TEXT);
INSERT INTO d1021_touches VALUES (1,10,'2026-03-01 09:00','email'),(2,10,'2026-03-05 10:00','paid_social'),(3,20,'2026-03-02 12:00','paid_social'),(4,30,'2026-03-03 08:00','organic'),(5,30,'2026-03-03 08:00','email'),(6,40,'2026-03-04 14:00','organic'),(7,40,'2026-03-01 14:00','organic'),(8,60,'2026-03-06 11:00','email');
CREATE TABLE d1021_convs (conv_id INTEGER, user_id INTEGER, conv_time TEXT, revenue INTEGER);
INSERT INTO d1021_convs VALUES (1,10,'2026-03-10',300),(2,20,'2026-03-11',200),(3,30,'2026-03-12',90),(4,40,'2026-03-13',50),(5,40,'2026-03-14',60),(6,50,'2026-03-15',50),(7,70,'2026-03-16',120);
CREATE TABLE d1021_sessions (player_id INTEGER, play_date TEXT);
INSERT INTO d1021_sessions VALUES (1,'2026-03-01'),(2,'2026-03-01'),(1,'2026-03-02'),(3,'2026-03-03'),(4,'2026-03-03'),(4,'2026-03-04'),(5,'2026-03-07'),(1,'2026-03-07'),(2,'2026-03-10'),(3,'2026-03-10'),(6,'2026-03-12'),(1,'2026-03-12');
-- 2026-10-22
CREATE TABLE d1022_listings (listing_id INTEGER, host_id INTEGER, city TEXT, beds INTEGER);
INSERT INTO d1022_listings VALUES (1,101,'Paris',2),(2,101,'Paris',1),(3,102,'Rome',4),(4,103,'Rome',2),(5,103,'Milan',NULL),(6,103,'Milan',2),(7,104,'Paris',3),(8,104,'Berlin',1),(9,105,'Berlin',4),(10,106,'Rome',1),(11,102,'Rome',NULL),(12,107,'Paris',3);
CREATE TABLE d1022_messages (msg_id INTEGER, sender_id INTEGER, receiver_id INTEGER, sent_at TEXT);
INSERT INTO d1022_messages VALUES (1,1,2,'2026-08-09 23:59'),(2,1,3,'2026-08-10 00:00'),(3,1,2,'2026-08-12 10:15'),(4,2,1,'2026-08-12 10:20'),(5,3,1,'2026-08-15 09:00'),(6,1,4,'2026-08-20 23:59'),(7,2,3,'2026-08-21 00:00'),(8,2,4,'2026-08-18 18:00'),(9,4,1,'2026-08-19 12:00'),(10,2,1,'2026-08-19 12:30'),(11,3,2,'2026-08-11 08:00'),(12,3,4,'2026-08-13 08:00'),(13,3,1,'2026-08-14 08:00');
CREATE TABLE d1022_calls (call_id INTEGER, caller_id INTEGER, callee_id INTEGER, duration INTEGER);
INSERT INTO d1022_calls VALUES (1,1,2,70),(2,2,1,30),(3,1,3,20),(4,3,1,45),(5,3,1,10),(6,2,3,60),(7,4,2,15),(8,2,4,25);
CREATE TABLE d1022_rides (ride_id INTEGER, city TEXT, fare REAL, status TEXT);
INSERT INTO d1022_rides VALUES (1,'Tel Aviv',25.5,'completed'),(2,'Tel Aviv',30,'completed'),(3,'Tel Aviv',19.5,'completed'),(4,'Tel Aviv',40,'cancelled'),(5,'Haifa',18,'completed'),(6,'Haifa',22,'completed'),(7,'Haifa',50,'cancelled'),(8,'Jerusalem',35,'completed'),(9,'Jerusalem',28.5,'completed'),(10,'Jerusalem',31,'completed'),(11,'Jerusalem',29.5,'completed'),(12,'Beer Sheva',15,'completed'),(13,'Beer Sheva',17,'completed'),(14,'Beer Sheva',16,'completed');
CREATE TABLE d1022_tickets (ticket_id INTEGER, priority TEXT, created_at TEXT, resolved_at TEXT);
INSERT INTO d1022_tickets VALUES (1,'high','2026-09-01','2026-09-02'),(2,'high','2026-09-02',NULL),(3,'high','2026-09-03','2026-09-03'),(4,'high','2026-09-04','2026-09-06'),(5,'medium','2026-09-01',NULL),(6,'medium','2026-09-02','2026-09-05'),(7,'medium','2026-09-03',NULL),(8,'medium','2026-09-04','2026-09-04'),(9,'medium','2026-09-05',NULL),(10,'low','2026-09-01','2026-09-09'),(11,'low','2026-09-02','2026-09-03'),(12,'low','2026-09-03','2026-09-07');
CREATE TABLE d1022_users (user_id INTEGER, city TEXT);
INSERT INTO d1022_users VALUES (1,'Boston'),(2,'Boston'),(3,'Denver'),(4,'Austin'),(5,'Austin'),(6,'Seattle'),(7,'Seattle'),(8,'Miami'),(9,'San Francisco'),(10,'San Francisco');
CREATE TABLE d1022_trades (order_id INTEGER, user_id INTEGER, status TEXT);
INSERT INTO d1022_trades VALUES (1,9,'Completed'),(2,10,'Completed'),(3,9,'Completed'),(4,10,'Completed'),(5,9,'Cancelled'),(6,1,'Completed'),(7,2,'Completed'),(8,1,'Completed'),(9,2,'Cancelled'),(10,4,'Completed'),(11,5,'Completed'),(12,4,'Cancelled'),(13,6,'Completed'),(14,7,'Cancelled'),(15,3,'Completed'),(16,8,'Cancelled'),(17,8,'Cancelled');
CREATE TABLE d1022_accounts (account_id INTEGER, income INTEGER);
INSERT INTO d1022_accounts VALUES (1,19999),(2,20000),(3,35000),(4,50000),(5,8000),(6,48000),(7,12000),(8,20001);
CREATE TABLE d1022_customers (customer_id INTEGER, name TEXT);
INSERT INTO d1022_customers VALUES (1,'Noa'),(2,'Omer'),(3,'Pnina'),(4,'Roni'),(5,'Shai'),(6,'Tal');
CREATE TABLE d1022_orders (order_id INTEGER, customer_id INTEGER, order_date TEXT, amount INTEGER);
INSERT INTO d1022_orders VALUES (1,1,'2026-08-31',120),(2,1,'2026-08-15',80),(3,2,'2026-09-01',60),(4,3,'2026-07-04',200),(5,3,'2026-06-01',90),(6,4,'2026-09-20',45),(7,5,'2026-08-01',70);
CREATE TABLE d1022_dlv (delivery_id INTEGER, restaurant TEXT, promised_min INTEGER, actual_min INTEGER);
INSERT INTO d1022_dlv VALUES (1,'Pizza Roma',30,25),(2,'Pizza Roma',30,35),(3,'Pizza Roma',30,30),(4,'Pizza Roma',30,40),(5,'Pizza Roma',30,NULL),(6,'Sushi Bar',40,38),(7,'Sushi Bar',40,45),(8,'Sushi Bar',40,36),(9,'Falafel King',20,25),(10,'Falafel King',20,NULL),(11,'Burger Hub',25,20),(12,'Burger Hub',25,22),(13,'Burger Hub',25,24),(14,'Burger Hub',25,25),(15,'Burger Hub',25,18);
CREATE TABLE d1022_web_signups (email TEXT, signup_date TEXT);
INSERT INTO d1022_web_signups VALUES ('Dana@Mail.com','2026-03-05'),('eli@mail.com','2026-03-07'),('Fay@mail.com','2026-03-09'),('eli@mail.com','2026-03-20'),('gil@mail.com','2026-04-01');
CREATE TABLE d1022_app_signups (email TEXT, signup_date TEXT);
INSERT INTO d1022_app_signups VALUES ('dana@mail.com','2026-03-02'),('hen@mail.com','2026-03-10'),('FAY@mail.com','2026-03-09'),('ido@mail.com','2026-04-05');
CREATE TABLE d1022_dd (delivery_id INTEGER, driver_id INTEGER, start_time TEXT, end_time TEXT);
INSERT INTO d1022_dd VALUES (1,1,'2026-03-01 10:00:00','2026-03-01 10:30:00'),(2,1,'2026-03-01 12:00:00','2026-03-01 12:20:00'),(3,1,'2026-03-02 09:00:00','2026-03-02 09:40:00'),(4,2,'2026-03-01 10:00:00','2026-03-01 10:25:00'),(5,2,'2026-03-01 14:00:00','2026-03-01 14:25:00'),(6,2,'2026-03-02 11:00:00','2026-03-02 11:30:00'),(7,3,'2026-03-01 08:00:00','2026-03-01 08:15:00'),(8,3,'2026-03-02 08:00:00','2026-03-02 08:30:00'),(9,3,'2026-03-02 09:00:00',NULL);
CREATE TABLE d1022_members (member_id INTEGER, name TEXT);
INSERT INTO d1022_members VALUES (1,'a'),(2,'b'),(5,'c'),(6,'d'),(9,'e'),(12,'f');
CREATE TABLE d1022_salary (emp_id INTEGER, dept TEXT, pay_month TEXT, amount INTEGER);
INSERT INTO d1022_salary VALUES (1,'A','2026-01',3000),(2,'A','2026-01',5000),(3,'B','2026-01',4000),(4,'B','2026-01',4000),(5,'C','2026-01',6000),(1,'A','2026-02',5000),(2,'A','2026-02',3000),(3,'B','2026-02',6000),(4,'B','2026-02',4000),(5,'C','2026-02',2000),(1,'A','2026-03',5000),(3,'B','2026-03',3000);
CREATE TABLE d1022_guest_msgs (guest_id INTEGER, host_id INTEGER, n_messages INTEGER);
INSERT INTO d1022_guest_msgs VALUES (1,10,5),(1,11,3),(2,10,8),(3,12,4),(3,10,3),(4,11,2),(5,13,8),(6,12,1),(7,10,2),(5,10,0);
CREATE TABLE d1022_no1 (chart_date TEXT, song TEXT);
INSERT INTO d1022_no1 VALUES ('2026-03-01','A'),('2026-03-02','A'),('2026-03-03','A'),('2026-03-04','B'),('2026-03-05','B'),('2026-03-06','A'),('2026-03-07','A'),('2026-03-09','A'),('2026-03-10','A'),('2026-03-11','A'),('2026-03-12','A'),('2026-03-13','C');
-- 2026-10-23
CREATE TABLE d1023_watch (user_id INTEGER, series TEXT, episode INTEGER, watched_at TEXT);
INSERT INTO d1023_watch VALUES (1,'Dark Harbor',1,'2026-04-01'),(1,'Dark Harbor',2,'2026-04-02'),(1,'Pixel Kings',1,'2026-04-02'),(1,'Salt Road',1,'2026-04-03'),(1,'Salt Road',2,'2026-04-04'),(2,'Dark Harbor',1,'2026-04-01'),(2,'Dark Harbor',2,'2026-04-01'),(2,'Dark Harbor',3,'2026-04-02'),(2,'Pixel Kings',1,'2026-04-03'),(3,'Dark Harbor',1,'2026-04-02'),(3,'Pixel Kings',1,'2026-04-02'),(3,'Salt Road',1,'2026-04-05'),(3,'Last Orchard',1,'2026-04-06'),(3,'Last Orchard',2,'2026-04-07'),(4,'Salt Road',1,'2026-04-01'),(4,'Salt Road',2,'2026-04-02'),(4,'Salt Road',3,'2026-04-03'),(5,'Pixel Kings',1,'2026-04-04'),(5,'Last Orchard',1,'2026-04-04'),(5,'Salt Road',1,'2026-04-05'),(6,'Dark Harbor',1,'2026-04-06');
CREATE TABLE d1023_apple_events (event_id INTEGER, user_id INTEGER, device TEXT, event_name TEXT);
INSERT INTO d1023_apple_events VALUES (1,101,'MacBook Pro','play'),(2,101,'MacBook Pro','pause'),(3,102,'iPhone','play'),(4,103,'MacBook Pro','play'),(5,103,'MacBook Pro','like'),(6,104,'MacBook Air','play'),(7,101,'MacBook Pro','play'),(8,105,'MacBook Pro','share'),(9,105,'MacBook Pro','like'),(10,103,'MacBook Pro','like'),(11,106,'iPad','like'),(12,102,'iPhone','pause'),(13,107,'MacBook Pro','pause'),(14,107,'MacBook Pro','play'),(15,104,'MacBook Air','like');
CREATE TABLE d1023_speakers (country TEXT, region TEXT, language TEXT, speakers INTEGER);
INSERT INTO d1023_speakers VALUES ('Spain','Madrid','Spanish',6500000),('Spain','Catalonia','Catalan',4200000),('Spain','Catalonia','Spanish',3100000),('Mexico','North','Spanish',31000000),('Mexico','South','Spanish',45000000),('Mexico','South','Nahuatl',1500000),('Canada','Quebec','French',6900000),('Canada','Ontario','English',11000000),('Canada','Quebec','English',650000),('USA','West','English',90000000),('USA','South','Spanish',20000000),('USA','South','English',70000000),('France','North','French',40000000),('France','South','Occitan',500000),('Belgium','Wallonia','French',3400000),('Belgium','Flanders','Dutch',6300000);
CREATE TABLE d1023_inventory (sku TEXT, warehouse TEXT, qty INTEGER, reorder_level INTEGER);
INSERT INTO d1023_inventory VALUES ('A100','North',5,10),('A100','South',12,10),('B200','North',0,NULL),('B200','South',3,NULL),('C300','North',10,10),('C300','South',9,10),('D400','North',0,5),('E500','South',7,NULL),('F600','North',2,3);
CREATE TABLE d1023_visits (visit_id INTEGER, clinic TEXT, patient_id INTEGER, visit_date TEXT, fee REAL, status TEXT);
INSERT INTO d1023_visits VALUES (1,'Haifa',11,'2026-05-02',200,'done'),(2,'Haifa',12,'2026-05-03',350,'done'),(3,'Haifa',11,'2026-05-09',150,'cancelled'),(4,'Haifa',13,'2026-05-11',NULL,'done'),(5,'Eilat',14,'2026-05-02',400,'done'),(6,'Eilat',15,'2026-05-04',100,'no_show'),(7,'Eilat',14,'2026-05-20',250,'done'),(8,'Eilat',16,'2026-05-21',300,'done'),(9,'Tel Aviv',17,'2026-05-05',500,'done'),(10,'Tel Aviv',18,'2026-05-06',120,'cancelled'),(11,'Tel Aviv',19,'2026-05-07',90,'cancelled'),(12,'Beer Sheva',20,'2026-05-08',180,'done'),(13,'Beer Sheva',21,'2026-05-09',220,'done');
CREATE TABLE d1023_signups (user_id INTEGER, signup_date TEXT);
INSERT INTO d1023_signups VALUES (1,'2026-06-01'),(2,'2026-06-02'),(3,'2026-06-03'),(4,'2026-06-05'),(5,'2026-06-08'),(6,'2026-06-10'),(7,'2026-06-11');
CREATE TABLE d1023_purchases (user_id INTEGER, purchase_date TEXT, amount REAL);
INSERT INTO d1023_purchases VALUES (1,'2026-06-01',20),(1,'2026-06-20',35),(2,'2026-06-09',15),(3,'2026-06-11',40),(3,'2026-06-04',10),(4,'2026-06-13',22),(5,'2026-06-07',18),(5,'2026-06-30',60),(6,'2026-06-25',12),(9,'2026-06-02',50);
CREATE TABLE d1023_tx (tx_id INTEGER, customer_id INTEGER, tx_date TEXT, amount REAL);
INSERT INTO d1023_tx VALUES (1,1,'2026-02-01',80),(2,1,'2026-02-10',20),(3,2,'2026-02-03',30),(4,2,'2026-02-04',90),(5,3,'2026-02-05',50),(6,3,'2026-02-05',10),(7,3,'2026-03-01',70),(8,4,'2026-02-07',49.99),(9,5,'2026-02-08',120),(10,4,'2026-02-09',200),(11,6,'2026-01-30',60),(12,6,'2026-02-15',65),(13,6,'2026-03-02',5);
CREATE TABLE d1023_views (user_id INTEGER, title TEXT, minutes INTEGER, view_date TEXT);
INSERT INTO d1023_views VALUES (1,'Dark Harbor',120,'2026-03-02'),(1,'Pixel Kings',300,'2026-03-15'),(1,'Salt Road',90,'2026-04-01'),(2,'Dark Harbor',500,'2026-03-10'),(2,'Salt Road',100,'2026-02-28'),(3,'Last Orchard',200,'2026-03-31'),(3,'Pixel Kings',250,'2026-03-01'),(4,'Salt Road',410,'2026-03-20'),(5,'Dark Harbor',60,'2026-03-05'),(5,'Pixel Kings',45,'2026-03-06'),(6,'Last Orchard',450,'2026-03-12'),(7,'Salt Road',600,'2026-04-02'),(7,'Dark Harbor',30,'2026-03-30'),(8,'Pixel Kings',410,'2026-03-25');
CREATE TABLE d1023_cust (customer_id INTEGER, name TEXT);
INSERT INTO d1023_cust VALUES (1,'Dana'),(2,'Omer'),(3,'Noa'),(4,'Yossi'),(5,'Lior');
CREATE TABLE d1023_prod (product_id INTEGER, price INTEGER);
INSERT INTO d1023_prod VALUES (10,20),(20,25),(30,30),(40,100);
CREATE TABLE d1023_ord (order_id INTEGER, customer_id INTEGER, product_id INTEGER, order_date TEXT, quantity INTEGER);
INSERT INTO d1023_ord VALUES (1,1,10,'2026-06-10',5),(2,1,20,'2026-07-01',4),(3,2,10,'2026-06-12',2),(4,2,20,'2026-07-02',3),(5,3,30,'2026-06-30',4),(6,3,30,'2026-07-31',3),(7,4,40,'2026-06-05',1),(8,4,40,'2026-08-01',2),(9,5,20,'2026-06-01',2),(10,5,20,'2026-06-15',2),(11,5,10,'2026-07-20',5),(12,2,10,'2026-07-15',2);
CREATE TABLE d1023_hr_emp (emp_id INTEGER, name TEXT, dept TEXT, salary INTEGER, manager_id INTEGER);
INSERT INTO d1023_hr_emp VALUES (1,'Avi','Management',30000,NULL),(2,'Bat','Eng',22000,1),(3,'Gil','Eng',16000,2),(4,'Dor','Eng',9000,2),(5,'Hila','Eng',16000,6),(6,'Tal','Sales',18000,1),(7,'Yair','Sales',10000,6),(8,'Keren','Sales',12000,6),(9,'Lia','Sales',17000,2),(10,'Mor','Support',8000,6),(11,'Nir','Support',9500,1);
CREATE TABLE d1023_cust_years (customer_id INTEGER, industry TEXT, active_year INTEGER);
INSERT INTO d1023_cust_years VALUES (1,'Retail',2023),(1,'Retail',2024),(1,'Retail',2025),(2,'Retail',2023),(2,'Retail',2024),(3,'Retail',2023),(3,'Retail',2025),(4,'Retail',2024),(4,'Retail',2025),(5,'Retail',2024),(6,'Food',2023),(6,'Food',2024),(7,'Food',2023),(8,'Food',2023),(8,'Food',2024),(8,'Food',2025),(9,'Food',2024),(10,'Food',2025);
CREATE TABLE d1023_shop_orders (customer_id INTEGER, order_date TEXT);
INSERT INTO d1023_shop_orders VALUES (1,'2026-01-05'),(1,'2026-01-20'),(1,'2026-02-11'),(1,'2026-04-02'),(2,'2026-01-15'),(2,'2026-02-02'),(2,'2026-02-25'),(3,'2026-01-30'),(4,'2026-02-03'),(4,'2026-03-04'),(4,'2026-04-04'),(5,'2026-02-10'),(5,'2026-04-15'),(6,'2026-02-20'),(6,'2026-03-01'),(7,'2026-03-05'),(8,'2026-03-10'),(8,'2026-04-01'),(9,'2026-03-22');
CREATE TABLE d1023_cust_orders (order_id INTEGER, customer_id INTEGER, order_date TEXT, amount REAL);
INSERT INTO d1023_cust_orders VALUES (1,1,'2026-01-03',100),(2,1,'2026-01-15',150),(3,1,'2026-02-01',90),(4,1,'2026-02-20',200),(5,2,'2026-01-10',50),(6,2,'2026-01-10',70),(7,2,'2026-01-22',60),(8,3,'2026-01-05',300),(9,4,'2026-01-06',40),(10,4,'2026-02-06',40),(11,4,'2026-03-06',45),(12,3,'2026-03-01',310);
CREATE TABLE d1023_daily_rev (day TEXT, revenue INTEGER);
INSERT INTO d1023_daily_rev VALUES ('2026-05-01',100),('2026-05-02',200),('2026-05-04',300),('2026-05-05',150),('2026-05-08',90),('2026-05-09',60),('2026-05-10',240),('2026-05-12',120);
CREATE TABLE d1023_ad_events (user_id INTEGER, campaign TEXT, event_type TEXT, event_ts TEXT);
INSERT INTO d1023_ad_events VALUES (1,'spring','impression','2026-04-01 10:00'),(1,'spring','click','2026-04-01 10:05'),(1,'spring','purchase','2026-04-01 11:00'),(2,'spring','impression','2026-04-01 12:00'),(2,'spring','click','2026-04-01 12:30'),(3,'spring','click','2026-04-02 09:00'),(3,'spring','impression','2026-04-02 09:10'),(3,'spring','purchase','2026-04-02 09:20'),(4,'spring','impression','2026-04-03 08:00'),(4,'spring','impression','2026-04-03 08:30'),(5,'spring','impression','2026-04-03 15:00'),(5,'spring','click','2026-04-03 15:10'),(5,'spring','purchase','2026-04-04 10:00'),(6,'summer','impression','2026-07-01 10:00'),(6,'summer','click','2026-07-01 10:02'),(6,'summer','click','2026-07-01 10:03'),(7,'summer','impression','2026-07-01 11:00'),(7,'summer','purchase','2026-07-01 11:05'),(8,'summer','impression','2026-07-02 12:00'),(8,'summer','click','2026-07-02 12:01'),(8,'summer','purchase','2026-07-02 12:09'),(1,'summer','impression','2026-07-03 09:00'),(1,'summer','click','2026-07-03 09:10');
-- 2026-10-24
CREATE TABLE d1024_stations (id INTEGER, city TEXT, lat_n REAL, long_w REAL);
INSERT INTO d1024_stations VALUES (1,'Aville',38.7891,70.2145),(2,'Bburg',45.1263,121.8307),(3,'Cton',32.4417,88.5521),(4,'Dford',40.9054,66.3379),(5,'Eport',35.6620,101.9183),(6,'Fdale',44.3318,75.0046);
CREATE TABLE d1024_receipts (receipt_id INTEGER, user_id INTEGER, store TEXT, total INTEGER, receipt_date TEXT);
INSERT INTO d1024_receipts VALUES (1,101,'FreshMart',54,'2026-10-01'),(2,101,'FreshMart',54,'2026-10-01'),(3,101,'FreshMart',54,'2026-10-02'),(4,102,'CornerShop',20,'2026-10-03'),(5,102,'CornerShop',20,'2026-10-03'),(6,102,'CornerShop',20,'2026-10-03'),(7,103,'FreshMart',54,'2026-10-01'),(8,103,'CornerShop',20,'2026-10-03'),(9,104,'MegaStore',210,'2026-10-05'),(10,104,'MegaStore',210,'2026-10-05'),(11,104,'MegaStore',180,'2026-10-05');
CREATE TABLE d1024_products (product_id INTEGER, name TEXT, category TEXT, price INTEGER, stock INTEGER);
INSERT INTO d1024_products VALUES (1,'Desk Lamp','home',45,12),(2,'Sofa','home',899,0),(3,'Rug','home',120,5),(4,'Mug','kitchen',12,100),(5,'Pan','kitchen',35,0),(6,'Knife Set','kitchen',89,8),(7,'Kettle','kitchen',49,20),(8,'Pen','office',3,500),(9,'Notebook','office',9,0),(10,'Chair','office',250,4),(11,'Stapler','office',15,30),(12,'Candle','home',18,60),(13,'Hose','garden',30,7),(14,'Shovel','garden',40,0);
CREATE TABLE d1024_tasks (task_id INTEGER, assignee TEXT, due_date TEXT, done_date TEXT);
INSERT INTO d1024_tasks VALUES (1,'Dana','2026-09-10',NULL),(2,'Dana','2026-09-20','2026-09-18'),(3,'Dana','2026-09-25',NULL),(4,'Eli','2026-09-15',NULL),(5,'Eli','2026-10-15',NULL),(6,NULL,'2026-08-30',NULL),(7,NULL,'2026-09-02',NULL),(8,'Noa','2026-09-28','2026-10-02'),(9,'Noa','2026-09-30',NULL),(10,'Gil','2026-10-01',NULL);
CREATE TABLE d1024_country (code TEXT, name TEXT, continent TEXT);
INSERT INTO d1024_country VALUES ('EG','Egypt','Africa'),('KE','Kenya','Africa'),('FR','France','Europe'),('JP','Japan','Asia'),('NG','Nigeria','Africa'),('BR','Brazil','South America');
CREATE TABLE d1024_city (id INTEGER, name TEXT, country_code TEXT, population INTEGER);
INSERT INTO d1024_city VALUES (1,'Cairo','EG',9500000),(2,'Alexandria','EG',5200000),(3,'Nairobi','KE',4400000),(4,'Mombasa','KE',1200000),(5,'Nakuru','KE',570000),(6,'Paris','FR',2100000),(7,'Lyon','FR',520000),(8,'Tokyo','JP',13900000),(9,'Lagos','NG',14800000),(10,'Sao Paulo','BR',12300000),(11,'Atlantis','XX',3000000);
CREATE TABLE d1024_members (member_id INTEGER, join_date TEXT);
INSERT INTO d1024_members VALUES (1,'2024-03-12'),(2,'2025-01-05'),(3,'2025-06-20'),(4,'2023-11-30'),(5,'2025-09-01');
CREATE TABLE d1024_mkt_orders (order_id INTEGER, order_date TEXT, member_id INTEGER);
INSERT INTO d1024_mkt_orders VALUES (1,'2025-02-10',1),(2,'2025-08-15',1),(3,'2024-12-31',1),(4,'2025-12-31',2),(5,'2026-01-01',2),(6,'2025-06-21',3),(7,'2025-07-01',3),(8,'2025-07-02',3),(9,'2024-05-05',4);
CREATE TABLE d1024_submissions (sub_id INTEGER, parent_id INTEGER);
INSERT INTO d1024_submissions VALUES (10,NULL),(20,NULL),(10,NULL),(30,NULL),(40,NULL),(11,10),(12,10),(12,10),(13,10),(21,20),(22,20),(23,21),(31,30);
CREATE TABLE d1024_flights (flight_id INTEGER, origin TEXT, destination TEXT);
INSERT INTO d1024_flights VALUES (1,'Dallas','Seattle'),(2,'Seattle','Dallas'),(3,'Dallas','Seattle'),(4,'Boston','Miami'),(5,'Denver','Boston'),(6,'Miami','Boston'),(7,'Austin','Denver');
CREATE TABLE d1024_user_moods (user_id INTEGER, mood TEXT, ts TEXT);
INSERT INTO d1024_user_moods VALUES (1,'Bored','2026-10-01 10:00:00'),(1,'Excited','2026-10-05 10:00:00'),(2,'Neutral','2026-10-01 11:00:00'),(2,'Excited','2026-10-03 09:00:00'),(3,'Excited','2026-10-01 08:00:00'),(3,'Neutral','2026-10-04 08:00:00'),(4,'Excited','2026-10-02 12:00:00'),(5,'Excited','2026-10-02 13:00:00'),(5,'Excited','2026-10-06 13:00:00'),(6,'Bored','2026-10-01 14:00:00');
CREATE TABLE d1024_friend_pairs (user_a INTEGER, user_b INTEGER);
INSERT INTO d1024_friend_pairs VALUES (1,2),(5,3);
CREATE TABLE d1024_rsvp (user_id INTEGER, event_id INTEGER, event_type TEXT, status TEXT);
INSERT INTO d1024_rsvp VALUES (1,100,'private','going'),(2,100,'private','going'),(3,100,'private','maybe'),(4,100,'private','not_going'),(5,100,'private','going'),(1,101,'private','going'),(2,101,'private','maybe'),(3,101,'private','going'),(5,101,'private','going'),(1,102,'public','going'),(2,102,'public','going'),(3,102,'public','going'),(1,103,'private','going'),(3,103,'private','going'),(3,103,'private','going'),(2,104,'private','going'),(4,104,'private','going');
CREATE TABLE d1024_web_log (user_id INTEGER, ts TEXT, action TEXT);
INSERT INTO d1024_web_log VALUES (1,'2026-10-01 09:00:00','page_load'),(1,'2026-10-01 09:30:00','page_load'),(1,'2026-10-01 09:45:00','page_exit'),(1,'2026-10-01 10:00:00','page_exit'),(1,'2026-10-02 12:00:00','page_load'),(1,'2026-10-02 12:01:40','page_exit'),(2,'2026-10-01 08:00:00','page_load'),(2,'2026-10-01 07:50:00','page_exit'),(2,'2026-10-03 14:00:00','page_load'),(2,'2026-10-03 14:10:00','page_exit'),(3,'2026-10-01 11:00:00','page_load'),(3,'2026-10-02 11:05:00','page_exit'),(4,'2026-10-04 20:00:00','page_load'),(4,'2026-10-04 20:00:30','page_exit'),(5,'2026-10-05 10:00:00','page_load'),(5,'2026-10-05 10:20:00','page_load'),(5,'2026-10-05 10:10:00','page_exit'),(5,'2026-10-05 10:30:00','page_exit');
CREATE TABLE d1024_signups (user_id INTEGER, created_at TEXT);
INSERT INTO d1024_signups VALUES (1,'2026-09-29 08:10:00'),(2,'2026-09-29 17:45:00'),(3,'2026-09-30 09:00:00'),(4,'2026-10-01 07:30:00'),(5,'2026-10-01 12:00:00'),(6,'2026-10-01 23:59:00'),(7,'2026-10-03 10:15:00'),(8,'2026-10-04 06:00:00'),(9,'2026-10-04 18:20:00'),(10,'2026-10-31 13:00:00'),(11,'2026-11-01 00:05:00'),(12,'2026-11-01 15:00:00'),(13,'2026-11-02 09:30:00');
CREATE TABLE d1024_prod (product_id INTEGER, price INTEGER);
INSERT INTO d1024_prod VALUES (1,100),(2,50),(3,25),(4,10);
CREATE TABLE d1024_sales (sale_id INTEGER, product_id INTEGER, user_id INTEGER, quantity INTEGER);
INSERT INTO d1024_sales VALUES (1,1,1,1),(2,2,1,1),(3,2,1,1),(4,3,1,2),(5,3,2,4),(6,4,2,3),(7,4,3,2),(8,4,3,1),(9,3,3,1),(10,1,4,2),(11,2,4,1);
CREATE TABLE d1024_invoices (invoice_id INTEGER, customer TEXT, amount INTEGER);
INSERT INTO d1024_invoices VALUES (1,'Alpha',100),(2,'Alpha',200),(3,'Beta',120),(4,'Beta',80),(5,'Gamma',200),(6,'Delta',50),(7,'Delta',100),(8,'Epsilon',150);

-- 2026-10-25
CREATE TABLE d1025_city (id INTEGER, name TEXT, countrycode TEXT, population INTEGER);
INSERT INTO d1025_city VALUES (1,'Osaka','JPN',2600000),(2,'Kyoto','JPN',1470000),(3,'Lyon','FRA',520000),(4,'Nice','FRA',343000),(5,'Paris','FRA',2100000),(6,'Haifa','ISR',285700),(7,'Eilat','ISR',52403),(8,'Lagos','NGA',15000000),(9,'Kano','NGA',4100000),(10,'Tokyo','JPN',9700000),(11,'Atlantis','XXX',1000);
CREATE TABLE d1025_country (code TEXT, continent TEXT);
INSERT INTO d1025_country VALUES ('JPN','Asia'),('FRA','Europe'),('ISR','Asia'),('NGA','Africa'),('ITA','Europe');
CREATE TABLE d1025_user_sessions (session_id INTEGER, created_at TEXT, user_id INTEGER);
INSERT INTO d1025_user_sessions VALUES (1,'2020-01-05',1),(2,'2020-03-10',1),(3,'2020-11-30',1),(4,'2019-12-01',2),(5,'2020-02-02',2),(6,'2020-02-20',2),(7,'2021-01-01',2),(8,'2020-07-07',3),(9,'2019-05-05',4),(10,'2021-06-06',4),(11,'2020-12-31',5),(12,'2020-01-01',5);
CREATE TABLE d1025_cust_sales (sale_id INTEGER, customer TEXT, amount INTEGER, status TEXT);
INSERT INTO d1025_cust_sales VALUES (1,'Avi',120,'paid'),(2,'Bina',300,'paid'),(3,'Avi',250,'paid'),(4,'Gil',500,'refunded'),(5,'Dana',90,'paid'),(6,'Bina',60,'paid'),(7,'Gil',200,'paid'),(8,'Dana',280,'paid'),(9,'Eli',380,'paid'),(10,'Eli',10,'cancelled'),(11,'Gil',100,'paid');
CREATE TABLE d1025_games (game_id INTEGER, title TEXT, genre TEXT, rating REAL);
INSERT INTO d1025_games VALUES (1,'A','puzzle',8.5),(2,'B','puzzle',7.0),(3,'C','puzzle',NULL),(4,'D','action',9.0),(5,'E','action',NULL),(6,'F','racing',6.5),(7,'G','racing',7.5),(8,'H','racing',8.0),(9,'I','rpg',NULL),(10,'J','rpg',NULL);
CREATE TABLE d1025_contacts (contact_id INTEGER, email TEXT);
INSERT INTO d1025_contacts VALUES (1,'dan@gmail.com'),(2,'Ruth@GMAIL.com'),(3,'yael@walla.co.il'),(4,'omer@walla.co.il'),(5,'noa@corp.io'),(6,'tal@gmail.com'),(7,'lior@Walla.co.il'),(8,NULL),(9,'x@yahoo.com'),(10,'y@yahoo.com');
CREATE TABLE d1025_customers (customer_id INTEGER, customer_name TEXT);
INSERT INTO d1025_customers VALUES (1,'Daniel'),(2,'Diana'),(3,'Elizabeth'),(4,'Jhon'),(5,'Maya'),(6,'Noa'),(7,'Ofir');
CREATE TABLE d1025_orders (order_id INTEGER, customer_id INTEGER, product_name TEXT);
INSERT INTO d1025_orders VALUES (10,1,'A'),(20,1,'B'),(30,1,'D'),(40,1,'C'),(50,2,'A'),(60,3,'A'),(70,3,'B'),(80,3,'D'),(90,4,'C'),(100,5,'A'),(110,5,'B'),(120,5,'B'),(130,6,'B'),(140,6,'A'),(150,6,'A');
CREATE TABLE d1025_emp_dept (employee_id INTEGER, department_id INTEGER, primary_flag TEXT);
INSERT INTO d1025_emp_dept VALUES (1,1,'N'),(2,1,'Y'),(2,2,'N'),(3,3,'N'),(4,2,'N'),(4,3,'Y'),(4,4,'N'),(5,5,'Y');
CREATE TABLE d1025_plans (plan_id INTEGER, billing_cycle TEXT);
INSERT INTO d1025_plans VALUES (1,'monthly'),(2,'quarterly'),(3,'annual');
CREATE TABLE d1025_signups (signup_id INTEGER, plan_id INTEGER, start_date TEXT);
INSERT INTO d1025_signups VALUES (1,1,'2025-01-15'),(2,1,'2025-11-30'),(3,2,'2025-12-01'),(4,2,'2025-06-10'),(5,3,'2024-09-09'),(6,3,'2026-03-01'),(7,1,'2025-02-02'),(8,3,'2025-05-05');
CREATE TABLE d1025_signup_txns (txn_id INTEGER, signup_id INTEGER, amount REAL);
INSERT INTO d1025_signup_txns VALUES (1,1,9.99),(2,1,9.99),(3,1,12.0),(4,2,10.0),(5,2,15.5),(6,3,50.0),(7,4,45.0),(8,4,55.0),(9,5,199.0),(10,5,210.0),(11,6,199.0),(12,7,9.99),(13,7,11.5);
CREATE TABLE d1025_web_events (user_id INTEGER, event_date TEXT);
INSERT INTO d1025_web_events VALUES (1,'2026-10-01'),(1,'2026-10-02'),(2,'2026-10-03'),(3,'2026-10-03'),(3,'2026-10-04'),(5,'2026-10-05');
CREATE TABLE d1025_app_events (user_id INTEGER, event_date TEXT);
INSERT INTO d1025_app_events VALUES (2,'2026-10-01'),(3,'2026-10-02'),(4,'2026-10-02'),(4,'2026-10-06'),(6,'2026-10-07');
CREATE TABLE d1025_bookings_log (booking_id INTEGER, booking_date TEXT, status TEXT);
INSERT INTO d1025_bookings_log VALUES (1,'2026-07-03','confirmed'),(2,'2026-07-15','cancelled'),(3,'2026-07-20','confirmed'),(4,'2026-08-01','confirmed'),(5,'2026-08-09','confirmed'),(6,'2026-08-30','confirmed'),(7,'2026-09-02','cancelled'),(8,'2026-09-02','cancelled'),(9,'2026-09-14','confirmed'),(10,'2026-09-28','confirmed'),(11,'2026-09-29','confirmed'),(12,'2026-10-01','cancelled');
CREATE TABLE d1025_numbers (num INTEGER, frequency INTEGER);
INSERT INTO d1025_numbers VALUES (1,3),(2,2),(4,3),(7,2);
CREATE TABLE d1025_visits (user_id INTEGER, visit_date TEXT);
INSERT INTO d1025_visits VALUES (1,'2026-01-01'),(2,'2026-01-02'),(3,'2026-01-03'),(1,'2026-01-04'),(4,'2026-01-05'),(5,'2026-01-06'),(3,'2026-01-10'),(2,'2026-01-11');
CREATE TABLE d1025_visit_txns (user_id INTEGER, transaction_date TEXT, amount INTEGER);
INSERT INTO d1025_visit_txns VALUES (1,'2026-01-01',10),(1,'2026-01-01',20),(1,'2026-01-01',5),(3,'2026-01-03',40),(4,'2026-01-05',15),(4,'2026-01-05',15),(4,'2026-01-05',30),(5,'2026-01-06',8),(5,'2026-01-06',9),(5,'2026-01-06',10),(5,'2026-01-06',11),(5,'2026-01-06',12),(3,'2026-01-10',25);
CREATE TABLE d1025_dd_orders (order_id INTEGER, user_id INTEGER, city TEXT, order_date TEXT, order_value INTEGER);
INSERT INTO d1025_dd_orders VALUES (1,101,'Haifa','2026-09-01',50),(2,102,'Haifa','2026-09-02',80),(3,101,'Haifa','2026-09-05',80),(4,103,'TLV','2026-09-01',120),(5,101,'TLV','2026-09-07',40),(6,104,'TLV','2026-09-08',120),(7,102,'Haifa','2026-09-09',30),(8,103,'TLV','2026-09-10',60),(9,105,'Haifa','2026-09-10',65);
CREATE TABLE d1025_consumer_orders (order_id INTEGER, consumer_id INTEGER, order_date TEXT);
INSERT INTO d1025_consumer_orders VALUES (1,1,'2026-09-08'),(2,1,'2026-09-09'),(3,1,'2026-09-16'),(4,1,'2026-09-30'),(5,2,'2026-09-10'),(6,2,'2026-09-24'),(7,3,'2026-09-15'),(8,3,'2026-09-22'),(9,3,'2026-09-29'),(10,4,'2026-09-16'),(11,5,'2026-09-17'),(12,5,'2026-09-25'),(13,6,'2026-09-02'),(14,6,'2026-09-03'),(15,7,'2026-09-02');
CREATE TABLE d1025_referrals (user_id INTEGER, referred_by INTEGER);
INSERT INTO d1025_referrals VALUES (1,NULL),(2,1),(3,1),(4,2),(5,2),(6,4),(7,3),(8,NULL),(9,8);
-- 2026-10-26
CREATE TABLE d1026_cities (city_id INTEGER, city TEXT, country TEXT);
INSERT INTO d1026_cities VALUES (1,'Haifa','IL'),(2,'Haifa','LB'),(3,'Eilat','IL'),(4,'Tel Aviv','IL'),(5,'Tel Aviv','IL'),(6,'Tel Aviv','US'),(7,'Safed','IL'),(8,'Akko','IL'),(9,'Akko','IL'),(10,'Eilat','JO');
CREATE TABLE d1026_sessions (session_id INTEGER, username TEXT, started_at TEXT);
INSERT INTO d1026_sessions VALUES (1,'dana','2026-10-02 8:00:00'),(2,'dana','2026-10-06 9:00:00'),(3,'dana','2026-10-10 10:00:00'),(4,'dana','2026-10-14 11:00:00'),(5,'dana','2026-10-18 12:00:00'),(6,'dana','2026-10-22 13:00:00'),(7,'avi','2026-10-08 8:00:00'),(8,'avi','2026-10-12 9:00:00'),(9,'avi','2026-10-16 10:00:00'),(10,'avi','2026-10-20 11:00:00'),(11,'avi','2026-10-24 12:00:00'),(12,'noa','2026-10-13 8:00:00'),(13,'noa','2026-10-17 9:00:00'),(14,'noa','2026-10-21 10:00:00'),(15,'noa','2026-10-25 11:00:00'),(16,'lior','2026-10-17 8:00:00'),(17,'lior','2026-10-21 9:00:00'),(18,'lior','2026-10-25 10:00:00'),(19,'lior','2026-10-01 11:00:00'),(20,'lior','2026-10-05 12:00:00'),(21,'yoni','2026-10-22 8:00:00'),(22,'yoni','2026-10-26 9:00:00'),(23,'maya','2026-10-24 8:00:00'),(24,'maya','2026-10-28 9:00:00'),(25,'maya','2026-10-04 10:00:00'),(26,'maya','2026-10-08 11:00:00'),(27,'maya','2026-10-12 12:00:00'),(28,'omer','2026-10-01 8:00:00');
CREATE TABLE d1026_posts (post_id INTEGER, user_id INTEGER, post_date TEXT);
INSERT INTO d1026_posts VALUES (1,10,'2026-01-05'),(2,10,'2026-03-20'),(3,10,'2026-12-31'),(4,11,'2026-06-01'),(5,12,'2025-12-31'),(6,12,'2026-02-14'),(7,13,'2026-05-05'),(8,13,'2026-05-05'),(9,14,'2026-01-01'),(10,14,'2027-01-01'),(11,15,'2026-04-10'),(12,15,'2026-04-25');
CREATE TABLE d1026_products (sku TEXT, name TEXT, category TEXT, price REAL, stock INTEGER);
INSERT INTO d1026_products VALUES ('A1','Kettle','kitchen',120.5,10),('A2','Toaster','kitchen',NULL,4),('A3','Blender','kitchen',200,0),('A4','Mixer','kitchen',90,7),('B1','Lamp','home',60,3),('B2','Rug','home',NULL,2),('B3','Vase','home',NULL,5),('C1','Drill','tools',310,1),('C2','Saw','tools',45.25,0),('C3','Hammer','tools',30,12),('C4','Level','tools',NULL,0);
CREATE TABLE d1026_loans (loan_id INTEGER, borrower TEXT, amount INTEGER, status TEXT);
INSERT INTO d1026_loans VALUES (1,'Ron',5000,'approved'),(2,'Sara',9999,'approved'),(3,'Gal',10000,'approved'),(4,'Tal',49999,'approved'),(5,'Eli',50000,'approved'),(6,'Mor',120000,'approved'),(7,'Yael',70000,'rejected'),(8,'Dor',3000,'rejected'),(9,'Nir',25000,'approved'),(10,'Ofir',800,'approved'),(11,'Lee',15000,'pending');
CREATE TABLE d1026_staff (emp_id INTEGER, name TEXT, gender TEXT, dept TEXT, salary INTEGER);
INSERT INTO d1026_staff VALUES (1,'Avi','M','eng',20000),(2,'Bat','F','eng',19000),(3,'Gil','M','eng',22000),(4,'Dina','F','eng',21000),(5,'Eran','M','sales',14000),(6,'Fay','F','sales',15000),(7,'Gad','M','ops',11000),(8,'Hila','F','hr',12000),(9,'Ido','M','hr',12500),(10,'Jo','F','hr',13000),(11,'Kfir','M','ops',11500);
CREATE TABLE d1026_gr_orders (order_id INTEGER, user_id INTEGER, order_date TEXT, rating INTEGER);
INSERT INTO d1026_gr_orders VALUES (1,1,'2026-09-01',5),(2,1,'2026-09-01',4),(3,1,'2026-09-02',NULL),(4,1,'2026-09-03',3),(5,1,'2026-09-03',5),(6,2,'2026-09-01',2),(7,2,'2026-09-02',1),(8,3,'2026-09-02',5),(9,3,'2026-09-02',4),(10,3,'2026-09-04',4),(11,3,'2026-09-04',NULL),(12,3,'2026-09-05',3),(13,3,'2026-09-05',3),(14,4,'2026-09-03',2),(15,4,'2026-09-03',2),(16,4,'2026-09-04',1),(17,4,'2026-09-05',NULL),(18,5,'2026-09-01',NULL),(19,5,'2026-09-01',NULL),(20,5,'2026-09-02',NULL),(21,5,'2026-09-06',NULL),(22,5,'2026-09-06',NULL),(23,2,'2026-09-06',5);
CREATE TABLE d1026_members (user_id INTEGER, signup_date TEXT);
INSERT INTO d1026_members VALUES (1,'2026-01-01'),(2,'2026-01-10'),(3,'2026-02-01'),(4,'2026-02-15'),(5,'2026-03-01'),(6,'2026-03-05');
CREATE TABLE d1026_buys (buy_id INTEGER, user_id INTEGER, buy_date TEXT, amount INTEGER);
INSERT INTO d1026_buys VALUES (1,1,'2026-01-02',50),(2,1,'2026-01-31',20),(3,2,'2026-01-12',30),(4,2,'2026-02-20',30),(5,3,'2026-01-25',15),(6,3,'2026-02-03',15),(7,3,'2026-02-04',15),(8,4,'2026-02-15',10),(9,4,'2026-02-15',10),(10,4,'2026-03-30',10),(11,5,'2026-03-02',70),(12,5,'2026-04-01',70),(13,5,'2026-04-02',70),(14,6,'2026-03-20',5);
CREATE TABLE d1026_cust_buys (customer_id INTEGER, buy_date TEXT, item TEXT);
INSERT INTO d1026_cust_buys VALUES (1,'2026-05-01','pen'),(1,'2026-05-01','ink'),(1,'2026-05-09','pad'),(1,'2026-06-01','pen'),(2,'2026-04-04','cup'),(3,'2026-03-03','cup'),(3,'2026-03-03','mug'),(4,'2026-02-02','bag'),(4,'2026-01-15','hat'),(4,'2026-03-30','hat'),(5,'2026-07-07','pen'),(5,'2026-07-08','pen');
CREATE TABLE d1026_user_orders (order_id INTEGER, user_id INTEGER, order_date TEXT);
INSERT INTO d1026_user_orders VALUES (1,1,'2026-08-01'),(2,1,'2026-08-05'),(3,1,'2026-09-01'),(4,2,'2026-08-02'),(5,2,'2026-08-10'),(6,3,'2026-08-03'),(7,4,'2026-08-04'),(8,4,'2026-08-04'),(9,5,'2026-08-05'),(10,5,'2026-08-20'),(11,6,'2026-08-06'),(12,7,'2026-08-07'),(13,7,'2026-08-14'),(14,8,'2026-08-09');
CREATE TABLE d1026_bank (user_id INTEGER, amount INTEGER, created_at TEXT);
INSERT INTO d1026_bank VALUES (1,100,'2026-03-01 09:00:00'),(2,50,'2026-03-01 15:30:00'),(1,-40,'2026-03-01 18:00:00'),(3,200,'2026-03-02 10:00:00'),(2,-90,'2026-03-02 12:00:00'),(1,300,'2026-03-03 11:11:00'),(3,60,'2026-03-03 23:59:59'),(2,-10,'2026-03-04 08:00:00'),(1,80,'2026-03-06 07:00:00'),(3,120,'2026-03-06 20:00:00'),(2,40,'2026-03-07 13:00:00'),(1,-200,'2026-03-07 14:00:00'),(3,500,'2026-03-09 10:00:00');
CREATE TABLE d1026_spree_log (user_id INTEGER, order_date TEXT);
INSERT INTO d1026_spree_log VALUES (1,'2026-06-01'),(1,'2026-06-02'),(1,'2026-06-02'),(1,'2026-06-03'),(2,'2026-06-01'),(2,'2026-06-02'),(2,'2026-06-04'),(2,'2026-06-05'),(3,'2026-06-10'),(3,'2026-06-11'),(3,'2026-06-12'),(3,'2026-06-13'),(4,'2026-06-30'),(4,'2026-07-01'),(4,'2026-07-02'),(5,'2026-06-07'),(5,'2026-06-07'),(5,'2026-06-07'),(6,'2026-06-20'),(6,'2026-06-22'),(6,'2026-06-24');
CREATE TABLE d1026_user_purchases (purchase_id INTEGER, user_id INTEGER, purchase_date TEXT, amount INTEGER);
INSERT INTO d1026_user_purchases VALUES (1,1,'2026-01-01',10),(2,1,'2026-01-08',20),(3,2,'2026-01-01',10),(4,2,'2026-01-09',10),(5,3,'2026-02-01',5),(6,3,'2026-02-01',5),(7,4,'2026-02-10',7),(8,4,'2026-03-10',7),(9,4,'2026-03-30',7),(10,5,'2026-04-01',9),(11,5,'2026-04-05',9),(12,5,'2026-05-01',9),(13,6,'2026-04-20',3),(14,7,'2026-04-01',3),(15,7,'2026-04-20',3),(16,7,'2026-04-27',3);
CREATE TABLE d1026_month_buys (customer_id INTEGER, buy_date TEXT);
INSERT INTO d1026_month_buys VALUES (1,'2025-12-15'),(1,'2026-01-03'),(1,'2026-01-20'),(1,'2026-02-11'),(1,'2026-04-02'),(2,'2026-03-01'),(2,'2026-03-30'),(3,'2026-01-31'),(3,'2026-02-01'),(4,'2026-01-10'),(4,'2026-03-10'),(4,'2026-05-10'),(5,'2026-06-06'),(5,'2026-07-07'),(5,'2026-08-08'),(5,'2026-10-10'),(5,'2026-11-11');
CREATE TABLE d1026_monthly_rev (product TEXT, month TEXT, revenue INTEGER);
INSERT INTO d1026_monthly_rev VALUES ('widget','2026-01',100),('widget','2026-02',120),('widget','2026-03',130),('widget','2026-04',130),('widget','2026-05',140),('widget','2026-06',150),('widget','2026-07',160),('gadget','2026-01',90),('gadget','2026-02',80),('gadget','2026-03',70),('gadget','2026-04',60),('gizmo','2026-01',10),('gizmo','2026-02',20),('gizmo','2026-03',30),('gizmo','2026-05',40),('gizmo','2026-06',50),('gizmo','2026-07',45),('thing','2026-02',5);
-- 2026-10-27
CREATE TABLE d1027_didi_rides (ride_id INTEGER, user_id INTEGER, ride_date TEXT, km REAL, cost REAL);
INSERT INTO d1027_didi_rides VALUES (1,1,'2022-01-03',5.2,12.5),(2,1,'2022-01-10',8.0,18.0),(3,1,'2022-01-15',3.1,9.5),(4,1,'2022-01-28',12.4,27.0),(5,1,'2022-02-02',6.0,14.0),(6,2,'2022-01-05',4.4,11.0),(7,2,'2022-03-01',7.5,16.5),(8,2,'2022-03-02',2.0,7.0),(9,2,'2022-03-09',9.9,21.0),(10,2,'2022-03-15',5.5,13.0),(11,2,'2022-03-30',6.1,15.0),(12,3,'2021-12-31',10.0,22.0),(13,3,'2022-02-14',3.3,8.5),(14,3,'2022-02-15',3.4,8.5),(15,3,'2022-02-16',4.0,10.0),(16,3,'2022-02-17',4.2,10.5),(17,4,'2022-03-05',15.0,30.0),(18,4,'2023-01-01',2.5,7.5),(19,4,'2022-12-31',6.5,14.5),(20,5,'2022-12-01',5.0,12.0),(21,5,'2022-12-02',5.0,12.0),(22,5,'2022-12-03',5.0,12.0),(23,5,'2022-12-04',5.0,12.0),(24,5,'2022-12-05',5.0,12.0);
CREATE TABLE d1027_biz_trips (trip_id INTEGER, purpose TEXT, miles REAL);
INSERT INTO d1027_biz_trips VALUES (1,'Meeting',20.5),(2,'Meeting',25.0),(3,'Customer Visit',30.3),(4,'Customer Visit',32.0),(5,'Commute',15.0),(6,'Commute',15.0),(7,'Airport',50.0),(8,'Airport',38.1),(9,'Errand',12.4),(10,'Temp Site',20.0),(11,NULL,200.0),(12,NULL,150.0);
CREATE TABLE d1027_pp_tx (tx_id INTEGER, user_id INTEGER, amount REAL, status TEXT);
INSERT INTO d1027_pp_tx VALUES (1,1,120,'completed'),(2,1,80,'completed'),(3,1,250,'completed'),(4,1,900,'failed'),(5,2,300,'completed'),(6,3,100,'completed'),(7,3,100,'completed'),(8,4,99.99,'completed'),(9,4,200.5,'completed'),(10,4,150.25,'completed'),(11,5,700,'failed'),(12,5,50,'failed'),(13,6,500,'completed'),(14,6,50,'completed'),(15,6,70,'completed');
CREATE TABLE d1027_staff (emp_id INTEGER, dept TEXT, salary INTEGER, bonus INTEGER);
INSERT INTO d1027_staff VALUES (1,'Eng',20000,2000),(2,'Eng',24000,NULL),(3,'Eng',18000,1000),(4,'Sales',15000,5000),(5,'Sales',14000,NULL),(6,'Legal',30000,NULL),(7,'Ops',12000,500),(8,'Ops',13000,NULL),(9,'Ops',11000,1500);
CREATE TABLE d1027_visits (visit_id INTEGER, patient_id INTEGER, clinic TEXT, visit_date TEXT);
INSERT INTO d1027_visits VALUES (1,1,'North','2026-01-04'),(2,1,'North','2026-02-04'),(3,1,'South','2026-03-04'),(4,2,'North','2026-01-10'),(5,2,'North','2026-01-17'),(6,2,'North','2026-01-24'),(7,3,'South','2026-02-01'),(8,3,'East','2026-02-08'),(9,3,'North','2026-02-15'),(10,4,'East','2026-03-01'),(11,5,'South','2026-03-02'),(12,5,'East','2026-03-09');
CREATE TABLE d1027_signups (user_id INTEGER, signup_date TEXT);
INSERT INTO d1027_signups VALUES (1,'2022-03-01'),(2,'2022-03-05'),(3,'2022-03-10'),(4,'2022-03-12'),(5,'2022-03-15'),(6,'2022-03-20'),(7,'2022-03-22'),(8,'2022-01-31'),(9,'2022-02-28');
CREATE TABLE d1027_confirms (user_id INTEGER, confirm_date TEXT);
INSERT INTO d1027_confirms VALUES (1,'2022-03-02'),(2,'2022-03-06'),(3,'2022-03-11'),(3,'2022-03-11'),(4,'2022-03-12'),(5,'2022-03-17'),(7,'2022-03-23'),(7,'2022-03-24'),(8,'2022-02-01'),(9,'2022-03-02');
CREATE TABLE d1027_customers (customer_id INTEGER, signup_date TEXT);
INSERT INTO d1027_customers VALUES (1,'2020-01-05'),(2,'2020-01-20'),(3,'2020-01-31'),(4,'2020-02-01'),(5,'2019-12-31'),(6,'2020-01-15');
CREATE TABLE d1027_transfers (transfer_id INTEGER, sender_id INTEGER, receiver_id INTEGER, amount INTEGER, status TEXT, transfer_date TEXT);
INSERT INTO d1027_transfers VALUES (1,1,2,60,'success','2020-01-10'),(2,2,1,50,'success','2020-02-03'),(3,1,3,40,'failed','2020-01-12'),(4,3,4,70,'success','2020-02-15'),(5,6,1,30,'success','2020-02-05'),(6,3,6,25,'success','2020-01-31'),(7,5,2,10,'success','2020-01-25');
CREATE TABLE d1027_products (product_id INTEGER, name TEXT, category TEXT);
INSERT INTO d1027_products VALUES (1,'Novel','Books'),(2,'Atlas','Books'),(3,'Comic','Books'),(4,'Blocks','Toys'),(5,'Puppet','Toys'),(6,'Chess','Games'),(7,'Poker Set','Games'),(8,'Puzzle','Games'),(9,'Cocoa','Food');
CREATE TABLE d1027_orderlines (order_id INTEGER, product_id INTEGER, qty INTEGER);
INSERT INTO d1027_orderlines VALUES (1,1,2),(1,4,1),(2,1,1),(3,2,3),(4,6,1),(5,7,2),(6,8,1);
CREATE TABLE d1027_games (game_id INTEGER, home_player TEXT, away_player TEXT, home_score INTEGER, away_score INTEGER);
INSERT INTO d1027_games VALUES (1,'ann','bob',2,1),(2,'bob','cat',0,0),(3,'cat','ann',1,3),(4,'dan','ann',2,2),(5,'bob','dan',1,4),(6,'cat','dan',0,1),(7,'eli','dan',3,0);
CREATE TABLE d1027_tenure (emp_id INTEGER, hired TEXT, end_date TEXT);
INSERT INTO d1027_tenure VALUES (1,'2020-01-01',NULL),(2,'2020-02-01','2020-06-01'),(3,'2020-03-01','2020-04-01'),(4,'2020-03-01','2020-09-01'),(5,'2020-06-01','2020-12-01'),(6,'2021-01-01',NULL),(7,'2020-10-01','2020-11-01');
CREATE TABLE d1027_acc (user_id INTEGER, signup_date TEXT);
INSERT INTO d1027_acc VALUES (1,'2026-01-05'),(2,'2026-01-20'),(3,'2026-01-31'),(4,'2026-02-03'),(5,'2026-02-14'),(6,'2026-03-01');
CREATE TABLE d1027_act (user_id INTEGER, act_date TEXT);
INSERT INTO d1027_act VALUES (1,'2026-01-05'),(1,'2026-01-12'),(1,'2026-01-12'),(2,'2026-01-21'),(2,'2026-01-27'),(3,'2026-02-07'),(3,'2026-02-08'),(4,'2026-02-03'),(4,'2026-02-10'),(4,'2026-02-11'),(5,'2026-02-15'),(5,'2026-02-22'),(6,'2026-03-02'),(6,'2026-03-05'),(6,'2026-03-12'),(1,'2026-01-30');
CREATE TABLE d1027_pay (user_id INTEGER, pay_date TEXT, amount INTEGER);
INSERT INTO d1027_pay VALUES (1,'2026-01-05',30),(1,'2026-02-04',20),(1,'2026-02-05',99),(2,'2026-01-25',10),(2,'2026-01-25',15),(3,'2026-03-02',40),(3,'2026-02-10',50),(4,'2026-02-03',25),(4,'2026-03-06',60),(4,'2026-03-05',5),(6,'2026-03-31',70),(6,'2026-04-01',80);
CREATE TABLE d1027_clicks (user_id INTEGER, ts TEXT);
INSERT INTO d1027_clicks VALUES (1,'2026-05-01 09:00:00'),(1,'2026-05-01 09:20:00'),(1,'2026-05-01 09:50:00'),(1,'2026-05-01 10:21:00'),(1,'2026-05-01 10:25:00'),(1,'2026-05-02 08:00:00'),(2,'2026-05-01 23:50:00'),(2,'2026-05-02 00:10:00'),(2,'2026-05-02 00:40:00'),(3,'2026-05-03 12:00:00'),(2,'2026-05-02 03:00:00');
-- 2026-10-28
CREATE TABLE d1028_emp (emp_id INTEGER, name TEXT, dept TEXT, salary INTEGER);
INSERT INTO d1028_emp VALUES (1,'Dana','Sales',9000),(2,'Eli','Sales',12000),(3,'Noa','Eng',18000),(4,'Omer','Eng',15000),(5,'Lior','Eng',21000),(6,'Maya','HR',8000),(7,'Yoav','HR',9500),(8,'Tal','Ops',7000),(9,'Roni','Ops',13000),(10,'Shir','Eng',12000);
CREATE TABLE d1028_sales (sale_id INTEGER, product TEXT, units INTEGER);
INSERT INTO d1028_sales VALUES (1,'Mouse',5),(2,'Mouse',8),(3,'Mouse',4),(4,'Keyboard',10),(5,'Keyboard',6),(6,'Monitor',3),(7,'Monitor',2),(8,'Monitor',9),(9,'Cable',20),(10,'Webcam',7),(11,'Webcam',7),(12,'Dock',6),(13,'Dock',6),(14,'Dock',2),(15,'Hub',4),(16,'Hub',3);
CREATE TABLE d1028_users (user_id INTEGER, user_name TEXT);
INSERT INTO d1028_users VALUES (1,'Ann'),(2,'Ben'),(3,'Cat'),(4,'Dan'),(5,'Eve'),(6,'Fred'),(7,'Gus'),(8,'Hana'),(9,'Ivy');
CREATE TABLE d1028_register (contest_id INTEGER, user_id INTEGER);
INSERT INTO d1028_register VALUES (100,1),(100,2),(100,3),(100,4),(100,5),(100,6),(101,1),(101,2),(101,3),(102,2),(102,3),(102,4),(102,5),(102,6),(102,7),(102,8),(103,1),(104,4),(104,5),(104,8);
CREATE TABLE d1028_cust (cust_id INTEGER, name TEXT, country TEXT, phone TEXT, signup_date TEXT);
INSERT INTO d1028_cust VALUES (1,'Avi','IL','050-1111111','2025-11-02'),(2,'Beni','IL',NULL,'2025-12-14'),(3,'Carla','US',NULL,'2026-01-09'),(4,'Dov','IL',NULL,'2026-01-20'),(5,'Eden','US','212-5550101','2026-02-03'),(6,'Fay','FR','01-4444','2026-02-18'),(7,'Gil','IL',NULL,'2026-03-01'),(8,'Hank','US',NULL,'2026-03-12'),(9,'Ines','FR',NULL,'2026-04-02'),(10,'Jan','DE','030-9999','2026-04-15');
CREATE TABLE d1028_orders (order_id INTEGER, cust_id INTEGER, status TEXT, amount REAL, order_date TEXT);
INSERT INTO d1028_orders VALUES (1,1,'paid',45.00,'2026-01-05'),(2,1,'paid',320.00,'2026-02-10'),(3,1,'paid',99.90,'2026-03-20'),(4,2,'paid',200.00,'2026-01-15'),(5,2,'refunded',60.00,'2026-02-01'),(6,3,'paid',49.99,'2026-01-30'),(7,3,'paid',150.00,'2026-05-02'),(8,4,'paid',75.00,'2026-03-03'),(9,4,'cancelled',500.00,'2026-05-20'),(10,5,'paid',210.00,'2026-02-20'),(11,5,'paid',30.00,'2026-04-18'),(12,5,'paid',50.00,'2026-06-30'),(13,6,'paid',120.00,'2026-01-10'),(14,6,'paid',20.00,'2026-05-01'),(15,7,'paid',199.99,'2026-04-01'),(16,8,'cancelled',80.00,'2026-03-15'),(17,10,'paid',250.00,'2026-06-15'),(18,1,'paid',60.00,'2026-06-01'),(19,3,'paid',50.00,'2026-03-05');
CREATE TABLE d1028_accounts (account_id INTEGER, name TEXT, employees INTEGER);
INSERT INTO d1028_accounts VALUES (1,'Acme',120),(2,'Bolt',480),(3,'Cora',500),(4,'Delta',501),(5,'Echo',4000),(6,'Fox',5000),(7,'Gala',5001),(8,'Helix',40000);
CREATE TABLE d1028_contracts (contract_id INTEGER, account_id INTEGER, seats INTEGER, seat_price INTEGER);
INSERT INTO d1028_contracts VALUES (1,1,10,300),(2,2,25,300),(3,3,40,250),(4,4,100,200),(5,5,300,180),(6,6,150,220),(7,7,500,150),(8,8,2000,140);
CREATE TABLE d1028_machine_ops (machine_id INTEGER, process_id INTEGER, activity_type TEXT, ts REAL);
INSERT INTO d1028_machine_ops VALUES (0,0,'start',0.712),(0,0,'end',1.520),(0,1,'start',3.140),(0,1,'end',4.120),(1,0,'start',0.550),(1,0,'end',1.550),(1,1,'start',0.430),(1,1,'end',1.420),(2,0,'start',4.100),(2,0,'end',4.512),(2,1,'start',2.000),(2,1,'end',2.500);
CREATE TABLE d1028_staff (staff_id INTEGER, name TEXT, manager_id INTEGER);
INSERT INTO d1028_staff VALUES (1,'Ruth',NULL),(2,'Sam',1),(3,'Tia',1),(4,'Uri',1),(5,'Vera',2),(6,'Walt',2),(7,'Xena',2),(8,'Yan',2),(9,'Zed',3),(10,'Amir',3),(11,'Bella',4),(12,'Cobi',1);
CREATE TABLE d1028_signups (user_id INTEGER);
INSERT INTO d1028_signups VALUES (1),(2),(3),(4),(5),(6);
CREATE TABLE d1028_confirms (user_id INTEGER, action_time TEXT, action TEXT);
INSERT INTO d1028_confirms VALUES (1,'2026-02-01 10:00:00','confirmed'),(1,'2026-02-02 10:00:00','timeout'),(2,'2026-02-03 09:00:00','confirmed'),(2,'2026-02-04 09:00:00','confirmed'),(2,'2026-02-05 09:00:00','timeout'),(4,'2026-02-06 12:00:00','timeout'),(4,'2026-02-07 12:00:00','timeout'),(5,'2026-02-08 08:00:00','confirmed'),(6,'2026-02-09 08:00:00','confirmed'),(6,'2026-02-10 08:00:00','timeout'),(6,'2026-02-11 08:00:00','timeout'),(6,'2026-02-12 08:00:00','timeout');
CREATE TABLE d1028_sf_tx (tx_id INTEGER, created_at TEXT, value INTEGER);
INSERT INTO d1028_sf_tx VALUES (1,'2018-12-20',500),(2,'2019-01-04',100),(3,'2019-01-19',200),(4,'2019-02-02',250),(5,'2019-02-27',150),(6,'2019-03-15',600),(7,'2019-04-01',450),(8,'2019-05-09',300),(9,'2019-05-30',195),(10,'2019-06-11',330),(11,'2020-01-05',700);
CREATE TABLE d1028_shop_events (shop_id INTEGER, event_date TEXT);
INSERT INTO d1028_shop_events VALUES (1,'2026-02-28'),(1,'2026-03-01'),(1,'2026-03-01'),(1,'2026-03-03'),(1,'2026-03-03'),(1,'2026-03-03'),(1,'2026-03-06'),(1,'2026-03-07'),(1,'2026-03-07'),(1,'2026-03-07'),(1,'2026-03-07'),(2,'2026-03-01'),(2,'2026-03-02'),(2,'2026-03-04'),(2,'2026-03-04'),(2,'2026-03-04'),(2,'2026-03-04'),(2,'2026-03-04'),(2,'2026-03-05'),(3,'2026-03-10');
CREATE TABLE d1028_prices (item TEXT, price_date TEXT, price REAL);
INSERT INTO d1028_prices VALUES ('A','2026-03-28',10.00),('A','2026-04-03',12.00),('A','2026-04-06',11.00),('B','2026-04-03',50.00),('B','2026-04-05',55.00),('C','2026-04-09',7.00);
CREATE TABLE d1028_shop_funnel (user_id INTEGER, step TEXT, ts TEXT);
INSERT INTO d1028_shop_funnel VALUES (1,'view','2026-06-10 09:00:00'),(1,'cart','2026-06-10 09:05:00'),(1,'purchase','2026-06-10 09:10:00'),(2,'view','2026-06-10 09:00:00'),(2,'cart','2026-06-10 09:30:00'),(3,'cart','2026-06-10 10:00:00'),(3,'view','2026-06-10 10:05:00'),(3,'purchase','2026-06-10 10:10:00'),(4,'view','2026-06-10 11:00:00'),(4,'purchase','2026-06-10 11:05:00'),(4,'cart','2026-06-10 11:10:00'),(5,'view','2026-06-10 12:00:00'),(5,'cart','2026-06-10 12:00:00'),(6,'view','2026-06-10 08:00:00'),(6,'view','2026-06-10 08:30:00'),(6,'cart','2026-06-10 08:40:00'),(6,'purchase','2026-06-10 08:50:00'),(6,'purchase','2026-06-10 09:50:00'),(7,'purchase','2026-06-10 13:00:00'),(8,'view','2026-06-10 13:00:00'),(8,'cart','2026-06-10 13:05:00'),(8,'cart','2026-06-10 13:07:00'),(8,'purchase','2026-06-10 13:06:00'),(9,'view','2026-06-10 14:00:00');
-- 2026-10-29
CREATE TABLE d1029_contacts (contact_id INTEGER, name TEXT, email TEXT);
INSERT INTO d1029_contacts VALUES (1,'Adi','adi@mail.com'),(2,'Boaz','boaz@mail.com'),(3,'Adi K','adi@mail.com'),(4,'Cali','cali@mail.com'),(5,'Dor',NULL),(6,'Dorit',NULL),(7,'Boaz L','boaz@mail.com'),(8,'Adi M','adi@mail.com'),(9,'Eyal','eyal@mail.com'),(10,'Fanny','Boaz@mail.com');
CREATE TABLE d1029_bookings (booking_id INTEGER, user_id INTEGER, city TEXT, status TEXT, nights INTEGER, price_per_night INTEGER, created_at TEXT);
INSERT INTO d1029_bookings VALUES (1,1,'Paris','completed',3,120,'2026-08-15'),(2,2,'Paris','completed',2,150,'2026-08-31'),(3,3,'Rome','completed',4,90,'2026-09-01'),(4,1,'Rome','cancelled',5,100,'2026-09-05'),(5,4,'Tokyo','completed',6,80,'2026-09-10'),(6,5,'Tokyo','upcoming',3,85,'2026-09-30'),(7,2,'Lisbon','completed',2,70,'2026-09-12'),(8,6,'Paris','upcoming',4,130,'2026-09-30'),(9,3,'Lisbon','completed',5,65,'2026-07-20'),(10,1,'Tokyo','completed',1,200,'2026-10-01'),(11,7,'Rome','completed',3,95,'2026-09-12'),(12,4,'Paris','cancelled',2,140,'2026-09-20');
CREATE TABLE d1029_user_activity (user_id INTEGER, sessions_30d INTEGER);
INSERT INTO d1029_user_activity VALUES (1,0),(2,1),(3,4),(4,5),(5,12),(6,NULL),(7,2),(8,0),(9,5),(10,30),(11,NULL);
CREATE TABLE d1029_players (player_id INTEGER, name TEXT, guild TEXT, level INTEGER, score INTEGER);
INSERT INTO d1029_players VALUES (1,'Aria','Phoenix',25,4200),(2,'Bram',NULL,12,3900),(3,'Cleo','Phoenix',9,5000),(4,'Dax',NULL,30,3900),(5,'Eve','Wolves',10,4800),(6,'Finn','Wolves',31,6000),(7,'Gus',NULL,18,2500),(8,'Hana','Phoenix',22,3100),(9,'Ido',NULL,15,4200),(10,'Jade','Wolves',11,1000);
CREATE TABLE d1029_prices (product_id INTEGER, start_date TEXT, end_date TEXT, price INTEGER);
INSERT INTO d1029_prices VALUES (1,'2026-01-01','2026-01-31',10),(1,'2026-02-01','2026-02-28',14),(2,'2026-01-01','2026-02-28',20),(3,'2026-01-01','2026-01-15',7),(3,'2026-01-16','2026-02-28',9);
CREATE TABLE d1029_units (product_id INTEGER, purchase_date TEXT, units INTEGER);
INSERT INTO d1029_units VALUES (1,'2026-01-10',5),(1,'2026-01-10',5),(1,'2026-02-05',3),(2,'2026-02-20',4),(2,'2026-01-02',1),(3,'2026-01-16',6),(3,'2026-01-15',2);
CREATE TABLE d1029_customers (customer_id INTEGER, name TEXT, email TEXT);
INSERT INTO d1029_customers VALUES (1,'Alice','alice@x.com'),(2,'Bob','bob@x.com'),(3,'Carol','carol@x.com'),(4,'Dave','dave@x.com'),(5,'Erin','erin@x.com');
CREATE TABLE d1029_contact_list (owner_id INTEGER, contact_name TEXT, contact_email TEXT);
INSERT INTO d1029_contact_list VALUES (1,'Bob','bob@x.com'),(1,'Carol','carol@x.com'),(1,'Zoe','zoe@z.com'),(2,'Alice','alice@x.com'),(3,'Yan','yan@z.com'),(4,'Erin','erin@x.com'),(4,'Alice','alice@x.com'),(4,'Bob','bob@x.com'),(4,'Dave2','dave2@z.com');
CREATE TABLE d1029_invoices (invoice_id INTEGER, price INTEGER, user_id INTEGER);
INSERT INTO d1029_invoices VALUES (77,100,1),(88,200,2),(99,300,3),(66,400,4),(55,500,5),(44,60,1);
CREATE TABLE d1029_metrics (store TEXT, metric TEXT, value INTEGER);
INSERT INTO d1029_metrics VALUES ('TLV','revenue',5000),('TLV','cost',3200),('TLV','visits',900),('HFA','revenue',2100),('HFA','visits',450),('JLM','cost',800),('JLM','visits',300),('BSV','revenue',1500),('BSV','cost',1700);
CREATE TABLE d1029_card_tx (tx_id INTEGER, merchant TEXT, card TEXT, amount INTEGER, tx_time TEXT);
INSERT INTO d1029_card_tx VALUES (1,'cafe','c1',30,'2026-09-01 12:00:00'),(2,'cafe','c1',30,'2026-09-01 12:08:00'),(3,'cafe','c1',30,'2026-09-01 12:28:00'),(4,'cafe','c1',40,'2026-09-01 12:09:00'),(5,'shop','c1',30,'2026-09-01 12:05:00'),(6,'cafe','c2',30,'2026-09-01 12:05:00'),(7,'gym','c3',90,'2026-09-02 08:00:00'),(8,'gym','c3',90,'2026-09-02 08:10:00'),(9,'gym','c3',90,'2026-09-02 08:21:00'),(10,'gym','c3',90,'2026-09-02 08:25:00'),(11,'cafe','c1',30,'2026-09-01 12:15:00');
CREATE TABLE d1029_drivers (driver_id INTEGER, name TEXT);
INSERT INTO d1029_drivers VALUES (1,'Yossi'),(2,'Dana'),(3,'Omri'),(4,'Rina'),(5,'Tomer'),(6,'Lea');
CREATE TABLE d1029_rides (ride_id INTEGER, driver_id INTEGER, ride_date TEXT);
INSERT INTO d1029_rides VALUES (1,1,'2026-09-30'),(2,1,'2026-09-01'),(3,2,'2026-09-16'),(4,2,'2026-08-20'),(5,3,'2026-09-17'),(6,4,'2026-10-01'),(7,4,'2026-09-05'),(8,5,'2026-08-01');
CREATE TABLE d1029_earnings (user_id INTEGER, tx_date TEXT, amount INTEGER);
INSERT INTO d1029_earnings VALUES (1,'2026-05-01',10),(1,'2026-05-01',5),(1,'2026-05-02',20),(1,'2026-05-04',7),(1,'2026-05-05',3),(1,'2026-05-09',50),(2,'2026-05-01',100),(2,'2026-05-03',40),(2,'2026-05-04',60),(3,'2026-05-02',8);
CREATE TABLE d1029_spending (user_id INTEGER, spend_date TEXT, platform TEXT, amount INTEGER);
INSERT INTO d1029_spending VALUES (1,'2026-07-01','mobile',100),(1,'2026-07-01','desktop',100),(2,'2026-07-01','mobile',100),(2,'2026-07-02','mobile',100),(3,'2026-07-02','desktop',300),(4,'2026-07-03','desktop',50),(4,'2026-07-03','mobile',70),(5,'2026-07-03','mobile',20),(6,'2026-07-02','desktop',10);
CREATE TABLE d1029_shop_customers (customer_id INTEGER, name TEXT);
INSERT INTO d1029_shop_customers VALUES (1,'Alice'),(2,'Bob'),(3,'Tom'),(4,'Jerry'),(5,'John');
CREATE TABLE d1029_shop_products (product_id INTEGER, product_name TEXT, price INTEGER);
INSERT INTO d1029_shop_products VALUES (1,'keyboard',120),(2,'mouse',80),(3,'screen',600),(4,'hdmi',10);
CREATE TABLE d1029_shop_orders (order_id INTEGER, order_date TEXT, customer_id INTEGER, product_id INTEGER);
INSERT INTO d1029_shop_orders VALUES (1,'2026-03-01',1,1),(2,'2026-03-02',2,2),(3,'2026-03-03',1,2),(4,'2026-03-04',1,1),(5,'2026-03-05',2,1),(6,'2026-03-06',2,2),(7,'2026-03-07',3,3),(8,'2026-03-08',3,3),(9,'2026-03-09',3,4),(10,'2026-03-10',3,4),(11,'2026-03-11',4,1),(12,'2026-03-12',1,3);
CREATE TABLE d1029_deliveries (delivery_id INTEGER, city TEXT, minutes INTEGER);
INSERT INTO d1029_deliveries VALUES (1,'Haifa',30),(2,'Haifa',45),(3,'Haifa',20),(4,'Haifa',NULL),(5,'Eilat',25),(6,'Eilat',60),(7,'Eilat',35),(8,'Eilat',50),(9,'Eilat',10),(10,'Eilat',40),(11,'Ashdod',33),(12,'Ashdod',33),(13,'Ashdod',90),(14,'Ashdod',12);
CREATE TABLE d1029_forum_users (user_id INTEGER, country TEXT);
INSERT INTO d1029_forum_users VALUES (1,'US'),(2,'US'),(3,'IL'),(4,'US'),(5,'US'),(6,'UK');
CREATE TABLE d1029_forum_posts (post_id INTEGER, user_id INTEGER, forum TEXT);
INSERT INTO d1029_forum_posts VALUES (1,1,'sql'),(2,1,'sql'),(3,1,'python'),(4,2,'python'),(5,2,'sql'),(6,2,'memes'),(7,3,'sql'),(8,4,'memes'),(9,4,'memes'),(10,4,'python'),(11,6,'sql'),(12,1,'python'),(13,1,'python');
-- 2026-10-30
CREATE TABLE d1030_salaries (depname TEXT, empno INTEGER, salary INTEGER);
INSERT INTO d1030_salaries VALUES ('sales',1,5000),('sales',2,6500),('dev',3,6500),('dev',4,4200),('hr',5,3900),('hr',6,NULL);
CREATE TABLE d1030_cafe (order_id INTEGER, item TEXT, category TEXT, price INTEGER, qty INTEGER, discount_pct INTEGER);
INSERT INTO d1030_cafe VALUES (1,'latte','drinks',18,2,NULL),(2,'espresso','drinks',12,3,10),(3,'croissant','bakery',15,4,NULL),(4,'bagel','bakery',14,1,50),(5,'cake','dessert',30,1,NULL),(6,'tea','drinks',10,2,20),(7,'brownie','dessert',16,2,25),(8,'sandwich','food',32,1,NULL),(9,'salad','food',38,1,10);
CREATE TABLE d1030_clinic_visits (visit_id INTEGER, patient TEXT, doctor TEXT, visit_date TEXT, fee INTEGER);
INSERT INTO d1030_clinic_visits VALUES (1,'Dana','Katz','2026-09-01',200),(2,'Eli','Katz','2026-09-02',180),(3,'Dana','Katz','2026-09-09',160),(4,'Gal','Levi','2026-09-03',120),(5,'Hila','Levi','2026-09-04',140),(6,'Ron','Levi','2026-09-05',100),(7,'Dana','Mor','2026-09-06',300),(8,'Eli','Azulay','2026-09-07',150),(9,'Gal','Azulay','2026-09-08',151),(10,'Ron','Cohen','2026-09-10',150),(11,'Hila','Cohen','2026-09-11',150);
CREATE TABLE d1030_players (player TEXT, team TEXT, points INTEGER, minutes INTEGER);
INSERT INTO d1030_players VALUES ('Amit','Red',28,34),('Ben','Red',12,20),('Gil','Red',NULL,5),('Dor','Blue',25,30),('Eyal','Blue',11,15),('Yoav','Blue',9,22),('Tal','Green',31,38),('Uri','Green',NULL,NULL),('Nir','Green',24,28);
CREATE TABLE d1030_flights (flight_id INTEGER, origin TEXT, dest TEXT, dep_date TEXT, seats INTEGER, sold INTEGER);
INSERT INTO d1030_flights VALUES (1,'TLV','ATH','2026-11-02',180,150),(2,'TLV','ROM','2026-11-10',180,90),(3,'TLV','ATH','2026-10-31',180,170),(4,'HFA','ATH','2026-11-05',100,60),(5,'HFA','LCA','2026-11-30',100,80),(6,'ETM','LCA','2026-12-01',120,100),(7,'TLV','LCA','2026-11-15',150,NULL);
CREATE TABLE d1030_sessions (session_id INTEGER, length_seconds INTEGER);
INSERT INTO d1030_sessions VALUES (1,2),(2,4),(3,5),(4,7),(5,9),(6,12),(7,13),(8,15),(9,15),(10,19),(11,21),(12,3),(13,44),(14,45);
CREATE TABLE d1030_logins (user_id INTEGER, login_date TEXT);
INSERT INTO d1030_logins VALUES (1,'2026-07-03'),(1,'2026-08-04'),(1,'2026-09-10'),(2,'2026-07-15'),(2,'2026-09-02'),(3,'2026-07-20'),(3,'2026-08-21'),(3,'2026-08-22'),(3,'2026-09-30'),(4,'2026-08-05'),(4,'2026-09-06'),(4,'2026-09-07'),(5,'2026-09-15');
CREATE TABLE d1030_students (student_id INTEGER, name TEXT);
INSERT INTO d1030_students VALUES (1,'Noa'),(2,'Omer'),(3,'Shir'),(4,'Yair'),(5,'Lior'),(6,'Tamar');
CREATE TABLE d1030_results (student_id INTEGER, exam_id INTEGER, score INTEGER);
INSERT INTO d1030_results VALUES (1,1,90),(1,2,75),(2,1,55),(2,2,95),(3,1,60),(3,2,88),(4,2,40),(6,2,100),(6,1,59);
CREATE TABLE d1030_web_orders (order_id INTEGER, customer TEXT, amount INTEGER);
INSERT INTO d1030_web_orders VALUES (1,'Rina',300),(2,'Rina',250),(3,'Sami',120),(4,'Tomer',900),(5,'Yuval',50);
CREATE TABLE d1030_store_orders (order_id INTEGER, customer TEXT, amount INTEGER);
INSERT INTO d1030_store_orders VALUES (1,'Rina',100),(2,'Tomer',200),(3,'Yuval',400),(4,'Lea',700);
CREATE TABLE d1030_tickets (ticket_id INTEGER, priority TEXT, opened_at TEXT, closed_at TEXT);
INSERT INTO d1030_tickets VALUES (1,'high','2026-10-01 09:00','2026-10-02 08:00'),(2,'high','2026-10-03 10:00','2026-10-06 10:00'),(3,'high','2026-10-05 12:00',NULL),(4,'low','2026-10-01 08:00','2026-10-01 18:00'),(5,'low','2026-10-02 08:00','2026-10-09 08:00'),(6,'low','2026-10-04 08:00',NULL),(7,'low','2026-10-06 08:00','2026-10-08 08:00'),(8,'medium','2026-10-02 09:00','2026-10-04 09:00'),(9,'medium','2026-10-03 09:00','2026-10-03 12:00');
CREATE TABLE d1030_emails (id INTEGER, subject TEXT, sender TEXT, recipient TEXT, sent_at TEXT);
INSERT INTO d1030_emails VALUES (1,'invoice','client@a.com','support@x.com','2026-10-01 09:00'),(2,'invoice','support@x.com','client@a.com','2026-10-01 09:45'),(3,'invoice','client@a.com','support@x.com','2026-10-01 10:30'),(4,'invoice','support@x.com','client@a.com','2026-10-01 13:00'),(5,'login bug','client@b.com','support@x.com','2026-10-02 08:00'),(6,'refund','client@c.com','support@x.com','2026-10-02 11:00'),(7,'refund','support@x.com','client@c.com','2026-10-03 11:30'),(8,'refund','support@x.com','client@c.com','2026-10-03 12:00'),(9,'login bug','support@x.com','client@a.com','2026-10-02 09:00');
CREATE TABLE d1030_sensor (reading_id INTEGER, device TEXT, status TEXT);
INSERT INTO d1030_sensor VALUES (1,'A','up'),(2,'A','down'),(3,'A','down'),(4,'A','down'),(5,'A','up'),(6,'A','down'),(7,'A','down'),(8,'A','down'),(9,'A','down'),(10,'A','up'),(11,'B','down'),(12,'B','down'),(13,'B','up'),(14,'B','down'),(15,'B','down'),(16,'B','down'),(17,'B','down'),(18,'B','down');
CREATE TABLE d1030_org (emp_id INTEGER, name TEXT, manager_id INTEGER);
INSERT INTO d1030_org VALUES (1,'Hadar',NULL),(2,'Idan',1),(3,'Jonah',1),(4,'Karin',2),(5,'Lior',2),(6,'Maya',3),(7,'Nadav',4),(8,'Orly',4);
CREATE TABLE d1030_ads (campaign TEXT, day TEXT, spend INTEGER);
INSERT INTO d1030_ads VALUES ('Alpha','2026-10-01',200),('Alpha','2026-10-02',150),('Alpha','2026-10-03',100),('Alpha','2026-10-04',250),('Beta','2026-10-01',600),('Beta','2026-10-02',100),('Gamma','2026-10-01',100),('Gamma','2026-10-02',100),('Gamma','2026-10-03',100),('Delta','2026-10-03',300),('Delta','2026-10-01',150),('Delta','2026-10-02',50);
-- 2026-10-31
CREATE TABLE d1031_bike_rides (ride_id INTEGER, bike_number TEXT, end_time TEXT);
INSERT INTO d1031_bike_rides VALUES (1,'B101','2026-10-01 08:10'),(2,'B101','2026-10-05 17:40'),(3,'B102','2026-10-03 09:15'),(4,'B103','2026-10-02 12:00'),(5,'B103','2026-10-04 18:30'),(6,'B103','2026-10-04 07:00'),(7,'B102','2026-09-28 20:05'),(8,'B104','2026-09-30 13:45');
CREATE TABLE d1031_charts (chart_date TEXT, artist TEXT, song TEXT, position INTEGER);
INSERT INTO d1031_charts VALUES ('2026-10-01','Lumen','Glow',1),('2026-10-08','Lumen','Glow',2),('2026-10-15','Lumen','Glow',4),('2026-10-15','Lumen','Haze',9),('2026-10-01','Orbit','Moon',3),('2026-10-08','Orbit','Moon',6),('2026-10-15','Orbit','Sun',5),('2026-10-01','Delta Rose','Petal',5),('2026-10-08','Delta Rose','Petal',5),('2026-10-15','Delta Rose','Bloom',2),('2026-10-22','Delta Rose','Bloom',7),('2026-10-29','Delta Rose','Bloom',3),('2026-10-22','Kai','Wave',1),('2026-10-22','Orbit','Sun',8);
CREATE TABLE d1031_subs (sub_id INTEGER, plan TEXT, monthly_fee INTEGER, canceled_at TEXT);
INSERT INTO d1031_subs VALUES (1,'basic',10,NULL),(2,'basic',10,'2026-09-01'),(3,'basic',10,NULL),(4,'pro',30,NULL),(5,'pro',30,NULL),(6,'pro',30,NULL),(7,'team',100,NULL),(8,'team',100,'2026-08-15'),(9,'basic',10,NULL),(10,'pro',30,'2026-10-02');
CREATE TABLE d1031_players (player_id INTEGER, country TEXT, last_login TEXT, score INTEGER);
INSERT INTO d1031_players VALUES (1,'IL','2026-10-20',500),(2,'IL',NULL,NULL),(3,'IL','2026-10-25',300),(4,'US',NULL,NULL),(5,'US','2026-10-01',800),(6,'US','2026-10-02',NULL),(7,'DE',NULL,NULL),(8,'DE','2026-10-10',250),(9,'DE','2026-10-12',350),(10,'DE','2026-10-14',400);
CREATE TABLE d1031_requests (request_id INTEGER, region TEXT, status TEXT);
INSERT INTO d1031_requests VALUES (1,'North','accepted'),(2,'North','accepted'),(3,'North','declined'),(4,'North','expired'),(5,'North','accepted'),(6,'North','declined'),(7,'South','accepted'),(8,'South','accepted'),(9,'South','accepted'),(10,'South','declined'),(11,'East','declined'),(12,'East','expired'),(13,'East','accepted'),(14,'West','expired'),(15,'West','expired');
CREATE TABLE d1031_drivers (driver_id INTEGER, home_region TEXT);
INSERT INTO d1031_drivers VALUES (1,'North'),(2,'South'),(3,'East'),(4,'North');
CREATE TABLE d1031_rides (ride_id INTEGER, driver_id INTEGER, ride_region TEXT, is_completed INTEGER);
INSERT INTO d1031_rides VALUES (1,1,'North',1),(2,1,'South',1),(3,1,'South',1),(4,1,'East',0),(5,2,'South',1),(6,2,'South',1),(7,3,'North',1),(8,3,'East',1),(9,3,'East',1),(10,3,'West',1),(11,4,'North',0);
CREATE TABLE d1031_purchases (customer_id TEXT, purchase_date TEXT);
INSERT INTO d1031_purchases VALUES ('c1','2026-10-01'),('c1','2026-10-02'),('c2','2026-10-01'),('c2','2026-10-03'),('c3','2026-10-05'),('c3','2026-10-05'),('c3','2026-10-06'),('c4','2026-10-31'),('c4','2026-11-01'),('c5','2026-10-10'),('c6','2026-10-09'),('c6','2026-10-09'),('c7','2026-10-01'),('c7','2026-10-02'),('c7','2026-10-03'),('c7','2026-10-04'),('c7','2026-10-08'),('c7','2026-10-09'),('c8','2026-10-12'),('c8','2026-10-13'),('c8','2026-10-14'),('c8','2026-10-16'),('c8','2026-10-17');
CREATE TABLE d1031_riders (user_id INTEGER, name TEXT);
INSERT INTO d1031_riders VALUES (1,'Dana'),(2,'Eli'),(3,'Fay'),(4,'Gil'),(5,'Hen');
CREATE TABLE d1031_trips (trip_id INTEGER, user_id INTEGER, distance_km REAL);
INSERT INTO d1031_trips VALUES (1,1,12.5),(2,1,7.5),(3,2,20.0),(4,3,5.0),(5,3,9.0),(6,3,6.0),(7,4,20.0),(8,1,1.0);
CREATE TABLE d1031_emps (emp_id INTEGER, name TEXT, dept TEXT);
INSERT INTO d1031_emps VALUES (1,'Amit','eng'),(2,'Bar','eng'),(3,'Chen','ops'),(4,'Dor','ops'),(5,'Eden','hr');
CREATE TABLE d1031_reviews (review_id INTEGER, emp_id INTEGER, review_date TEXT, rating INTEGER);
INSERT INTO d1031_reviews VALUES (1,1,'2026-03-01',4),(2,1,'2025-03-01',3),(3,2,'2025-12-31',5),(4,3,'2026-01-01',2),(5,4,'2025-06-01',4);
CREATE TABLE d1031_ship_air (shipment_id INTEGER, destination TEXT, weight_kg INTEGER);
INSERT INTO d1031_ship_air VALUES (1,'Paris',20),(2,'Tokyo',35),(3,'Paris',15),(4,'Berlin',10);
CREATE TABLE d1031_ship_sea (shipment_id INTEGER, destination TEXT, weight_kg INTEGER);
INSERT INTO d1031_ship_sea VALUES (1,'Tokyo',500),(2,'Paris',80),(3,'Rome',60),(4,'Berlin',10),(5,'Tokyo',120);
CREATE TABLE d1031_hdrivers (driver_id INTEGER, join_date TEXT);
INSERT INTO d1031_hdrivers VALUES (1,'2025-11-20'),(2,'2026-01-10'),(3,'2026-02-05'),(4,'2026-03-15'),(5,'2026-05-01'),(6,'2026-07-01');
CREATE TABLE d1031_hrides (ride_id INTEGER, requested_at TEXT);
INSERT INTO d1031_hrides VALUES (1,'2026-01-12'),(2,'2026-01-20'),(3,'2026-02-03'),(4,'2026-02-14'),(5,'2026-02-15'),(6,'2026-02-28'),(7,'2026-03-05'),(8,'2026-03-30'),(9,'2026-04-02'),(10,'2026-05-09'),(11,'2026-05-10'),(12,'2026-05-11'),(13,'2026-06-01');
CREATE TABLE d1031_haccepted (ride_id INTEGER, driver_id INTEGER);
INSERT INTO d1031_haccepted VALUES (1,1),(2,2),(3,1),(4,3),(5,3),(7,1),(8,4),(10,2),(11,5),(12,5),(13,1);
CREATE TABLE d1031_staff (emp_id INTEGER, name TEXT, manager_id INTEGER);
INSERT INTO d1031_staff VALUES (1,'Rami',NULL),(2,'Shir',1),(3,'Tal',1),(4,'Uri',2),(5,'Vered',2),(6,'Wolf',2),(7,'Xenia',3),(8,'Yair',4),(9,'Zohar',4),(10,'Avi',8),(11,'Bina',6);
CREATE TABLE d1031_events (user_id TEXT, event_date TEXT);
INSERT INTO d1031_events VALUES ('u1','2026-10-01'),('u1','2026-10-02'),('u1','2026-10-02'),('u1','2026-10-05'),('u2','2026-10-01'),('u3','2026-10-01'),('u3','2026-10-02'),('u3','2026-10-02'),('u4','2026-10-02'),('u4','2026-10-03'),('u5','2026-10-02'),('u6','2026-10-02'),('u6','2026-10-04'),('u7','2026-10-03'),('u7','2026-10-04'),('u8','2026-10-03');
-- 2026-11-01
CREATE TABLE d1101_products (product_id INTEGER, product_name TEXT, price INTEGER);
INSERT INTO d1101_products VALUES (1,'Notebook',10),(2,'Lamp',25),(3,'Backpack',40),(4,'Desk',120);
CREATE TABLE d1101_sales (user_id INTEGER, product_id INTEGER, quantity INTEGER);
INSERT INTO d1101_sales VALUES (1,1,2),(1,2,1),(2,1,5),(2,3,1),(3,2,3),(3,3,2),(4,1,1),(5,2,1),(5,3,1),(6,2,1),(6,1,2);
CREATE TABLE d1101_olympics (country TEXT, gold INTEGER, silver INTEGER, bronze INTEGER);
INSERT INTO d1101_olympics VALUES ('Norway',16,8,13),('Germany',12,10,5),('USA',12,10,5),('Japan',12,8,21),('France',10,12,11),('Italy',10,12,9),('Brazil',3,5,9),('Kenya',3,5,9);
CREATE TABLE d1101_purchases (user_id INTEGER, time_stamp TEXT, amount INTEGER);
INSERT INTO d1101_purchases VALUES (1,'2026-03-05 10:00:00',1500),(1,'2026-03-10 09:30:00',900),(2,'2026-03-20 00:00:00',1000),(2,'2026-03-20 08:00:00',5000),(3,'2026-03-08 00:00:00',1200),(3,'2026-03-12 12:00:00',2000),(4,'2026-03-15 18:00:00',999),(5,'2026-03-19 23:59:59',1000),(5,'2026-03-25 10:00:00',3000),(6,'2026-03-21 00:00:00',4000),(7,'2026-03-09 11:11:11',700),(7,'2026-03-18 06:00:00',1300);
CREATE TABLE d1101_players (player_id INTEGER, nickname TEXT, country TEXT, level INTEGER);
INSERT INTO d1101_players VALUES (1,'blaze','IL',34),(2,'nova','IL',50),(3,'rook','US',12),(4,'zed',NULL,40),(5,'kira','US',27),(6,'moss',NULL,18),(7,'pip','DE',9),(8,'ash','IL',41),(9,'lux',NULL,22),(10,'orb','US',31),(11,'fen','FR',45),(12,'dot','DE',15);
CREATE TABLE d1101_visits (visit_id INTEGER, clinic TEXT, status TEXT, wait_min INTEGER);
INSERT INTO d1101_visits VALUES (1,'North','done',10),(2,'North','done',20),(3,'North','done',15),(4,'North','cancelled',NULL),(5,'North','done',NULL),(6,'South','done',30),(7,'South','done',25),(8,'South','done',40),(9,'South','done',35),(10,'South','no_show',5),(11,'East','done',12),(12,'East','done',18),(13,'East','cancelled',NULL),(14,'West','done',22),(15,'West','done',28),(16,'West','done',19),(17,'West','no_show',50);
CREATE TABLE d1101_orders (order_id INTEGER, customer_id INTEGER, order_type INTEGER);
INSERT INTO d1101_orders VALUES (1,1,0),(2,1,1),(3,2,1),(4,3,0),(5,4,1),(6,4,1),(7,5,0),(8,5,1),(9,5,1),(10,6,0),(11,6,0),(12,7,1);
CREATE TABLE d1101_flights (departure_airport INTEGER, arrival_airport INTEGER, flights_count INTEGER);
INSERT INTO d1101_flights VALUES (1,2,4),(1,3,2),(2,3,3),(3,4,5),(4,1,1),(5,1,3);
CREATE TABLE d1101_emp (employee_id INTEGER, needed_hours INTEGER);
INSERT INTO d1101_emp VALUES (1,2),(2,1),(3,3),(4,1),(5,5),(6,2),(7,2);
CREATE TABLE d1101_logs (employee_id INTEGER, in_time TEXT, out_time TEXT);
INSERT INTO d1101_logs VALUES (1,'2026-10-04 09:00:00','2026-10-04 10:00:30'),(1,'2026-10-05 11:00:00','2026-10-05 11:59:00'),(2,'2026-10-04 10:00:00','2026-10-04 10:59:00'),(4,'2026-10-06 08:00:00','2026-10-06 09:00:00'),(5,'2026-10-04 08:00:00','2026-10-04 10:30:10'),(5,'2026-10-07 13:00:00','2026-10-07 15:29:00'),(6,'2026-10-08 09:00:00','2026-10-08 10:00:00'),(6,'2026-10-09 12:00:00','2026-10-09 12:59:01'),(7,'2026-10-04 09:00:00','2026-10-04 10:00:00'),(7,'2026-10-09 12:00:00','2026-10-09 12:59:00');
CREATE TABLE d1101_rides (ride_id INTEGER, city TEXT, status TEXT);
INSERT INTO d1101_rides VALUES (1,'Tel Aviv','completed'),(2,'Tel Aviv','cancelled'),(3,'Tel Aviv','completed'),(4,'Tel Aviv','completed'),(5,'Tel Aviv','cancelled'),(6,'Tel Aviv','completed'),(7,'Haifa','cancelled'),(8,'Haifa','completed'),(9,'Haifa','cancelled'),(10,'Haifa','completed'),(11,'Eilat','cancelled'),(12,'Eilat','completed'),(13,'Eilat','cancelled'),(14,'Jerusalem','completed'),(15,'Jerusalem','completed'),(16,'Jerusalem','cancelled'),(17,'Jerusalem','completed'),(18,'Jerusalem','completed');
CREATE TABLE d1101_txn (account_id INTEGER, day TEXT, type TEXT, amount INTEGER);
INSERT INTO d1101_txn VALUES (1,'2026-01-01','Deposit',500),(1,'2026-01-05','Withdraw',200),(1,'2026-01-09','Deposit',100),(1,'2026-01-20','Withdraw',300),(2,'2026-01-02','Deposit',1000),(2,'2026-01-03','Withdraw',1000),(2,'2026-02-01','Deposit',50),(3,'2026-01-15','Deposit',70);
CREATE TABLE d1101_buses (bus_id INTEGER, arrival_time INTEGER);
INSERT INTO d1101_buses VALUES (1,2),(2,4),(3,7),(4,10),(5,12);
CREATE TABLE d1101_pass (passenger_id INTEGER, arrival_time INTEGER);
INSERT INTO d1101_pass VALUES (11,1),(12,2),(13,2),(14,3),(15,4),(16,5),(17,6),(18,8),(19,13);
CREATE TABLE d1101_items (item_count INTEGER, order_occurrences INTEGER);
INSERT INTO d1101_items VALUES (1,200),(2,300),(3,250),(4,150),(6,100);
CREATE TABLE d1101_users (user_id INTEGER, signup_date TEXT);
INSERT INTO d1101_users VALUES (1,'2026-01-05'),(2,'2026-01-12'),(3,'2026-01-28'),(4,'2026-02-03'),(5,'2026-02-14'),(6,'2026-02-20'),(7,'2026-02-27'),(8,'2026-03-02'),(9,'2026-03-15');
CREATE TABLE d1101_sessions (user_id INTEGER, session_date TEXT);
INSERT INTO d1101_sessions VALUES (1,'2026-01-05'),(1,'2026-01-09'),(1,'2026-02-10'),(1,'2026-04-01'),(2,'2026-01-12'),(2,'2026-01-14'),(2,'2026-02-02'),(3,'2026-01-28'),(3,'2026-03-05'),(4,'2026-02-03'),(4,'2026-02-05'),(4,'2026-03-20'),(5,'2026-02-14'),(5,'2026-02-15'),(6,'2026-02-20'),(6,'2026-03-01'),(6,'2026-03-02'),(7,'2026-02-27'),(8,'2026-03-02'),(8,'2026-03-08'),(9,'2026-03-15'),(9,'2026-04-20');
-- 2026-11-02
CREATE TABLE d1102_ads (ad_id INTEGER, action TEXT);
INSERT INTO d1102_ads VALUES (1,'Clicked'),(1,'Clicked'),(1,'Viewed'),(1,'Ignored'),(2,'Clicked'),(2,'Viewed'),(2,'Viewed'),(3,'Viewed'),(3,'Ignored'),(4,'Ignored'),(5,'Clicked'),(5,'Viewed'),(5,'Viewed'),(5,'Viewed'),(5,'Viewed'),(6,'Clicked'),(6,'Clicked');
CREATE TABLE d1102_posts (post_id INTEGER, author TEXT, likes INTEGER, posted_on TEXT);
INSERT INTO d1102_posts VALUES (1,'dana',10,'2026-01-03'),(2,'dana',NULL,'2026-02-10'),(3,'omer',25,'2026-01-15'),(4,'omer',5,'2025-12-30'),(5,'noa',7,'2026-03-01'),(6,'noa',7,'2026-03-05'),(7,'noa',3,'2026-04-01'),(8,'yoni',40,'2026-02-02'),(9,'dana',20,'2026-05-05'),(10,'lior',12,'2026-06-06'),(11,'lior',NULL,'2025-06-06'),(12,'omer',15,'2026-07-07');
CREATE TABLE d1102_hist_orders (order_id INTEGER, user_id INTEGER);
INSERT INTO d1102_hist_orders VALUES (1,1),(2,1),(3,1),(4,2),(5,3),(6,4),(7,4),(8,5),(9,5),(10,5),(11,6),(12,7),(13,7),(14,7),(15,7),(16,7),(17,8),(18,8),(19,9);
CREATE TABLE d1102_staff (emp_id INTEGER, name TEXT, dept TEXT, salary INTEGER, bonus INTEGER);
INSERT INTO d1102_staff VALUES (1,'Avi','RnD',20000,2000),(2,'Bat','RnD',18000,NULL),(3,'Gal','RnD',25000,5000),(4,'Dor','Sales',12000,6000),(5,'Hila','Sales',11000,NULL),(6,'Tal','Sales',13000,4000),(7,'Yael','Sales',10000,1000),(8,'Ron','HR',14000,NULL),(9,'Shir','HR',15000,500),(10,'Uri','Ops',9000,NULL),(11,'Zvi','Ops',9500,NULL),(12,'Maya','Ops',9800,200);
CREATE TABLE d1102_players (player_id INTEGER, nickname TEXT, platform TEXT, level INTEGER, country TEXT);
INSERT INTO d1102_players VALUES (1,'NinjaKid','pc',35,NULL),(2,'darkninja77','console',42,NULL),(3,'ninja_x','pc',19,NULL),(4,'ShadowNINJA','mobile',20,NULL),(5,'ninjaMom','pc',50,'IL'),(6,'Zed','pc',60,NULL),(7,'sniper','mobile',25,NULL),(8,'ninjutsu','console',33,NULL),(9,'Ninja99','mobile',41,NULL),(10,'bob','pc',5,'US');
CREATE TABLE d1102_friends (user1_id INTEGER, user2_id INTEGER);
INSERT INTO d1102_friends VALUES (1,2),(1,3),(1,4),(1,5),(2,3),(2,4),(2,5),(3,4),(3,5),(6,7),(6,8),(6,9),(6,10),(7,8),(7,9),(7,10),(8,9),(8,10),(1,6),(3,6);
CREATE TABLE d1102_books (book_id INTEGER, name TEXT, available_from TEXT);
INSERT INTO d1102_books VALUES (1,'Kalila','2025-01-01'),(2,'Dune','2024-05-20'),(3,'Pixels','2026-06-01'),(4,'Atlas','2025-03-03'),(5,'Zeda','2026-05-23'),(6,'Opal','2026-05-24'),(7,'Lumen','2024-01-01');
CREATE TABLE d1102_book_orders (order_id INTEGER, book_id INTEGER, quantity INTEGER, dispatch_date TEXT);
INSERT INTO d1102_book_orders VALUES (1,1,4,'2026-01-01'),(2,1,5,'2025-06-23'),(3,1,3,'2026-06-23'),(4,2,6,'2025-09-01'),(5,2,6,'2026-03-03'),(6,5,2,'2026-06-10'),(7,1,50,'2026-06-24'),(8,7,10,'2026-02-02');
CREATE TABLE d1102_stu (student_id INTEGER, name TEXT);
INSERT INTO d1102_stu VALUES (1,'Hadas'),(2,'Boaz'),(3,'Carmel'),(4,'Dvir'),(5,'Eden'),(6,'Fanny'),(7,'Nitzan'),(8,'Gil'),(9,'Hen'),(10,'Ido');
CREATE TABLE d1102_exams (exam_id INTEGER, student_id INTEGER, score INTEGER);
INSERT INTO d1102_exams VALUES (10,1,70),(10,2,90),(10,3,50),(10,7,60),(20,1,80),(20,2,85),(20,4,75),(20,7,78),(30,1,70),(30,4,60),(30,5,90),(30,3,80),(40,9,55),(40,10,55);
CREATE TABLE d1102_bank_users (account INTEGER, name TEXT);
INSERT INTO d1102_bank_users VALUES (900001,'Alice'),(900002,'Bob'),(900003,'Alex'),(900004,'Dina'),(900005,'Eli');
CREATE TABLE d1102_bank_tx (trans_id INTEGER, account INTEGER, amount INTEGER, transacted_on TEXT);
INSERT INTO d1102_bank_tx VALUES (1,900001,7000,'2026-08-02'),(2,900001,7000,'2026-08-20'),(3,900001,-3000,'2026-09-01'),(4,900002,1000,'2026-07-01'),(5,900002,2000,'2026-07-09'),(6,900002,-4000,'2026-09-30'),(7,900003,6000,'2026-06-11'),(8,900003,6000,'2026-09-15'),(9,900004,10000,'2026-09-01'),(10,900004,500,'2026-10-05');
CREATE TABLE d1102_bk_bookings (booking_id INTEGER, user_id INTEGER, booking_date TEXT, channel TEXT);
INSERT INTO d1102_bk_bookings VALUES (1,1,'2026-01-05','search'),(2,1,'2026-02-01','email'),(3,2,'2026-01-07','email'),(4,2,'2026-01-07','search'),(5,3,'2026-01-09','ads'),(6,3,'2026-01-02','search'),(7,4,'2026-03-03','email'),(8,5,'2026-03-04','ads'),(9,5,'2026-03-10','ads'),(10,6,'2026-04-04','referral'),(11,7,'2026-04-05','referral');
CREATE TABLE d1102_mtch (player_id INTEGER, match_day TEXT, result TEXT);
INSERT INTO d1102_mtch VALUES (1,'2026-03-01','Win'),(1,'2026-03-02','Win'),(1,'2026-03-03','Lose'),(1,'2026-03-04','Win'),(1,'2026-03-05','Win'),(1,'2026-03-06','Win'),(1,'2026-03-07','Draw'),(2,'2026-03-01','Lose'),(2,'2026-03-02','Lose'),(2,'2026-03-03','Draw'),(3,'2026-03-01','Win'),(3,'2026-03-02','Win'),(3,'2026-03-03','Win'),(3,'2026-03-04','Win'),(3,'2026-03-05','Win'),(4,'2026-03-01','Win'),(4,'2026-03-02','Lose'),(4,'2026-03-03','Win'),(4,'2026-03-04','Lose'),(4,'2026-03-05','Win'),(5,'2026-03-01','Win'),(5,'2026-03-02','Win'),(5,'2026-03-03','Draw'),(5,'2026-03-04','Win'),(5,'2026-03-05','Win');
CREATE TABLE d1102_teams (team_id INTEGER, team_name TEXT);
INSERT INTO d1102_teams VALUES (1,'Lions'),(2,'Bulls'),(3,'Hawks'),(4,'Wolves'),(5,'Eagles');
CREATE TABLE d1102_league (home_team_id INTEGER, away_team_id INTEGER, home_goals INTEGER, away_goals INTEGER);
INSERT INTO d1102_league VALUES (1,2,2,1),(3,4,1,1),(1,3,0,0),(2,4,3,1),(1,4,1,2),(2,3,0,1);
CREATE TABLE d1102_refs (user_id INTEGER, referred_by INTEGER);
INSERT INTO d1102_refs VALUES (1,NULL),(2,1),(3,2),(4,3),(5,NULL),(6,5),(7,5),(8,7),(9,1),(10,NULL);
CREATE TABLE d1102_funnel (user_id INTEGER, event TEXT, ts TEXT);
INSERT INTO d1102_funnel VALUES
(1,'visit','2026-01-01 09:00'),(1,'visit','2026-01-02 09:00'),(1,'signup','2026-01-01 10:00'),(1,'trial','2026-01-03 10:00'),(1,'paid','2026-01-10 10:00'),
(2,'visit','2026-01-01 09:00'),(2,'signup','2026-01-01 09:30'),(2,'trial','2026-01-02 09:00'),
(3,'visit','2026-01-02 09:00'),(3,'signup','2026-01-02 11:00'),
(4,'visit','2026-01-02 12:00'),
(5,'signup','2026-01-02 08:00'),(5,'visit','2026-01-05 08:00'),(5,'trial','2026-01-06 08:00'),
(6,'visit','2026-01-03 08:00'),(6,'signup','2026-01-03 08:30'),(6,'paid','2026-01-04 08:00'),
(7,'visit','2026-01-04 08:00'),(7,'visit','2026-01-09 08:00'),(7,'signup','2026-01-04 09:00'),(7,'trial','2026-01-05 09:00'),(7,'paid','2026-01-06 09:00'),
(8,'visit','2026-01-01 07:00'),(8,'trial','2026-01-01 08:00'),(8,'signup','2026-01-01 09:00'),
(9,'visit','2026-01-05 08:00'),(9,'signup','2026-01-05 08:10'),(9,'trial','2026-01-06 08:00'),(9,'paid','2026-01-07 08:00'),
(10,'visit','2026-01-06 08:00'),(10,'signup','2026-01-06 09:00'),(10,'trial','2026-01-08 09:00'),(10,'paid','2026-01-07 09:00');
CREATE TABLE d1102_subs_rev (rev_id INTEGER, month TEXT, amount INTEGER);
INSERT INTO d1102_subs_rev VALUES (1,'2026-01',600),(2,'2026-01',400),(3,'2026-02',700),(4,'2026-02',500),(5,'2026-03',900),(6,'2026-04',1000),(7,'2026-04',500),(8,'2026-05',800),(9,'2026-05',700),(10,'2026-06',1000),(11,'2026-06',650),(12,'2026-07',720),(13,'2026-07',600);
-- 2026-11-03
CREATE TABLE d1103_invoices (invoice_id INTEGER, plan TEXT, status TEXT, amount INTEGER, issued_on TEXT);
INSERT INTO d1103_invoices VALUES (1,'basic','paid',29,'2026-09-01'),(2,'basic','paid',29,'2026-09-15'),(3,'basic','failed',29,'2026-09-20'),(4,'pro','paid',99,'2026-09-02'),(5,'pro','paid',99,'2026-09-12'),(6,'pro','paid',79,'2026-09-25'),(7,'pro','refunded',99,'2026-09-28'),(8,'team','paid',299,'2026-09-03'),(9,'team','failed',299,'2026-09-18'),(10,'basic','paid',19,'2026-09-22'),(11,'enterprise','paid',999,'2026-09-30'),(12,'team','pending',299,'2026-09-29');
CREATE TABLE d1103_players (player_id INTEGER, name TEXT, country TEXT, level INTEGER);
INSERT INTO d1103_players VALUES (1,'Noa','IL',12),(2,'Dan',NULL,15),(3,'Lior','US',9),(4,'Maya',NULL,10),(5,'Omer','DE',10),(6,'Tal','IL',22),(7,'Yael',NULL,3);
CREATE TABLE d1103_messages (message_id INTEGER, sender_id INTEGER, receiver_id INTEGER, sent_at TEXT);
INSERT INTO d1103_messages VALUES (1,7,3,'2026-08-02 09:00:00'),(2,7,3,'2026-08-05 10:00:00'),(3,7,5,'2026-08-31 23:59:59'),(4,7,9,'2026-08-12 11:30:00'),(5,3,7,'2026-08-03 08:00:00'),(6,3,7,'2026-08-04 08:10:00'),(7,3,9,'2026-08-20 12:00:00'),(8,9,7,'2026-08-09 13:00:00'),(9,9,3,'2026-08-10 13:05:00'),(10,5,7,'2026-08-15 15:00:00'),(11,9,7,'2026-09-01 00:00:00'),(12,9,7,'2026-09-02 10:00:00'),(13,9,3,'2026-09-03 10:00:00'),(14,9,3,'2026-09-04 10:00:00'),(15,9,5,'2026-09-05 10:00:00'),(16,5,3,'2026-07-31 23:59:59'),(17,5,3,'2026-07-30 10:00:00'),(18,5,9,'2026-07-29 10:00:00');
CREATE TABLE d1103_visits (visit_id INTEGER, patient_id INTEGER, dept TEXT, fee INTEGER, insurance_id TEXT);
INSERT INTO d1103_visits VALUES (1,101,'cardiology',400,'INS1'),(2,102,'cardiology',400,NULL),(3,103,'cardiology',450,NULL),(4,101,'dermatology',200,'INS1'),(5,104,'dermatology',200,'INS2'),(6,105,'orthopedics',600,NULL),(7,106,'orthopedics',650,'INS3'),(8,107,'orthopedics',600,'INS3'),(9,108,'pediatrics',150,NULL),(10,109,'pediatrics',150,'INS4');
CREATE TABLE d1103_ads (ad_id INTEGER, campaign TEXT, impressions INTEGER, clicks INTEGER);
INSERT INTO d1103_ads VALUES (1,'spring',1000,50),(2,'spring',2000,40),(3,'summer',5000,300),(4,'summer',0,0),(5,'fall',800,16),(6,'winter',1500,45),(7,'winter',500,5),(8,'fall',1200,60),(9,'ghost',0,0);
CREATE TABLE d1103_products (product_id INTEGER, product_name TEXT);
INSERT INTO d1103_products VALUES (1,'Mug'),(2,'Lamp'),(3,'Desk'),(4,'Chair'),(5,'Pen');
CREATE TABLE d1103_sales (sale_id INTEGER, product_id INTEGER, qty INTEGER);
INSERT INTO d1103_sales VALUES (1,1,2),(2,1,1),(3,3,1),(4,4,5),(5,3,2);
CREATE TABLE d1103_users (user_id INTEGER, city TEXT);
INSERT INTO d1103_users VALUES (1,'Haifa'),(2,'Haifa'),(3,'Tel Aviv'),(4,'Tel Aviv'),(5,'Tel Aviv'),(6,'Eilat'),(7,'Jerusalem'),(8,'Jerusalem'),(9,'Beer Sheva');
CREATE TABLE d1103_trades (order_id INTEGER, user_id INTEGER, status TEXT);
INSERT INTO d1103_trades VALUES (1,3,'completed'),(2,3,'completed'),(3,4,'completed'),(4,5,'completed'),(5,5,'completed'),(6,1,'completed'),(7,2,'completed'),(8,2,'completed'),(9,7,'completed'),(10,8,'completed'),(11,6,'completed'),(12,9,'cancelled'),(13,9,'cancelled'),(14,9,'cancelled'),(15,9,'pending'),(16,6,'cancelled'),(17,6,'pending'),(18,1,'cancelled');
CREATE TABLE d1103_stores (store_id INTEGER, store_name TEXT);
INSERT INTO d1103_stores VALUES (1,'Dizengoff'),(2,'Carmel'),(3,'Azrieli'),(4,'Negev'),(5,'Galil'),(6,'Kinneret');
CREATE TABLE d1103_store_rev (store_id INTEGER, month TEXT, revenue INTEGER);
INSERT INTO d1103_store_rev VALUES (1,'2026-04',480),(1,'2026-05',500),(1,'2026-06',450),(2,'2026-05',300),(2,'2026-06',320),(3,'2026-05',700),(3,'2026-06',650),(4,'2026-04',100),(4,'2026-05',200),(4,'2026-06',150),(5,'2026-05',400),(5,'2026-06',400),(6,'2026-05',350),(6,'2026-06',300);
CREATE TABLE d1103_stock (store_id INTEGER, sku TEXT, units INTEGER);
INSERT INTO d1103_stock VALUES (1,'a',50),(1,'b',30),(2,'a',50),(3,'a',60),(3,'b',40),(4,'a',20),(5,'a',10),(5,'b',20),(6,'a',200),(6,'b',200);
CREATE TABLE d1103_staff (staff_id INTEGER, name TEXT, manager_id INTEGER, salary INTEGER);
INSERT INTO d1103_staff VALUES (1,'Ariel',NULL,20000),(2,'Bar',1,25000),(3,'Gil',1,18000),(4,'Dana',2,27000),(5,'Eli',2,28000),(6,'Fay',2,26000),(7,'Guy',3,15000),(8,'Hila',3,17000),(9,'Ido',1,30000);
CREATE TABLE d1103_purchases (purchase_id INTEGER, customer TEXT, purchase_date TEXT, amount INTEGER);
INSERT INTO d1103_purchases VALUES (1,'ron','2026-09-03',100),(2,'ron','2026-10-01',50),(3,'sara','2026-09-30',70),(4,'sara','2026-09-10',20),(5,'tomer','2026-09-15',40),(6,'tomer','2026-11-02',60),(7,'uri','2026-10-12',80),(8,'vered','2026-09-01',30),(9,'vered','2026-10-31',90),(10,'wally','2026-08-20',10);
CREATE TABLE d1103_deliv (order_id INTEGER, item TEXT);
INSERT INTO d1103_deliv VALUES (1,'Pizza'),(2,'Burger'),(3,'Sushi'),(4,'Pizza'),(5,'Salad'),(6,'Burger'),(7,'Pasta');
CREATE TABLE d1103_server_log (server_id TEXT, status_time TEXT, session_status TEXT);
INSERT INTO d1103_server_log VALUES ('A','2026-10-01 00:00:00','start'),('A','2026-10-03 12:00:00','stop'),('A','2026-10-05 00:00:00','start'),('A','2026-10-06 06:00:00','stop'),('B','2026-10-02 12:00:00','start'),('B','2026-10-04 00:00:00','stop'),('B','2026-10-10 08:00:00','start'),('B','2026-10-10 20:00:00','stop'),('B','2026-10-20 00:00:00','start'),('C','2026-10-07 00:00:00','start'),('C','2026-10-08 18:00:00','stop');
CREATE TABLE d1103_catalog (product TEXT, category TEXT, revenue INTEGER);
INSERT INTO d1103_catalog VALUES ('Phone','electronics',900),('Laptop','electronics',900),('Tablet','electronics',700),('Watch','electronics',500),('Cable','electronics',100),('Lego','toys',300),('Doll','toys',250),('Ball','toys',200),('Kite','toys',100),('Rice','grocery',80),('Oil','grocery',60);
CREATE TABLE d1103_app_activity (user_id INTEGER, active_date TEXT);
INSERT INTO d1103_app_activity VALUES (1,'2026-07-05'),(1,'2026-08-10'),(1,'2026-08-12'),(2,'2026-07-20'),(3,'2026-07-31'),(3,'2026-08-01'),(3,'2026-09-02'),(4,'2026-08-03'),(4,'2026-09-15'),(5,'2026-08-10'),(6,'2026-08-25'),(6,'2026-10-01'),(7,'2026-09-01'),(7,'2026-10-02'),(7,'2026-10-05');
CREATE TABLE d1103_clicks (user_id INTEGER, clicked_at TEXT);
INSERT INTO d1103_clicks VALUES (1,'2026-10-20 09:00:00'),(1,'2026-10-20 09:10:00'),(1,'2026-10-20 09:40:00'),(1,'2026-10-20 10:20:00'),(1,'2026-10-20 10:25:00'),(2,'2026-10-20 14:00:00'),(2,'2026-10-20 14:31:00'),(2,'2026-10-20 14:50:00'),(2,'2026-10-20 14:50:00'),(3,'2026-10-20 08:00:00'),(3,'2026-10-21 08:00:00'),(4,'2026-10-20 20:00:00'),(4,'2026-10-20 20:20:00'),(4,'2026-10-20 20:50:00'),(4,'2026-10-20 21:15:00'),(4,'2026-10-20 21:40:00');
-- 2026-11-04
CREATE TABLE d1104_shapes (id INTEGER, a INTEGER, b INTEGER, c INTEGER);
INSERT INTO d1104_shapes VALUES (1,20,20,23),(2,20,20,20),(3,20,21,22),(4,13,14,30),(5,5,5,10),(6,7,7,3),(7,3,4,5),(8,2,3,5),(9,6,6,6),(10,9,12,4);
CREATE TABLE d1104_deals (date_id TEXT, make_name TEXT, lead_id INTEGER, partner_id INTEGER);
INSERT INTO d1104_deals VALUES ('2026-10-01','toyota',0,1),('2026-10-01','toyota',1,0),('2026-10-01','toyota',1,2),('2026-10-01','honda',1,2),('2026-10-02','honda',2,3),('2026-10-02','honda',2,3),('2026-10-02','honda',3,3),('2026-10-02','toyota',5,5),('2026-10-02','toyota',5,6),('2026-10-02','toyota',7,5);
CREATE TABLE d1104_shifts (emp_id INTEGER, event_day TEXT, in_time INTEGER, out_time INTEGER);
INSERT INTO d1104_shifts VALUES (1,'2026-10-01',8,33),(1,'2026-10-01',42,50),(1,'2026-10-02',11,13),(2,'2026-10-01',9,17),(2,'2026-10-02',8,12),(2,'2026-10-02',14,20),(3,'2026-10-01',0,1);
CREATE TABLE d1104_fruit_sales (sale_date TEXT, fruit TEXT, sold_num INTEGER);
INSERT INTO d1104_fruit_sales VALUES ('2026-10-01','apples',10),('2026-10-01','oranges',8),('2026-10-02','apples',15),('2026-10-02','oranges',15),('2026-10-03','apples',20),('2026-10-03','oranges',0),('2026-10-04','apples',15),('2026-10-04','oranges',16);
CREATE TABLE d1104_article_views (article_id INTEGER, author_id INTEGER, viewer_id INTEGER, view_date TEXT);
INSERT INTO d1104_article_views VALUES (1,3,5,'2026-10-01'),(1,3,6,'2026-10-01'),(2,7,7,'2026-10-01'),(2,7,6,'2026-10-02'),(4,7,1,'2026-10-03'),(3,4,4,'2026-10-03'),(3,4,4,'2026-10-03'),(3,4,5,'2026-10-04'),(1,3,5,'2026-10-04'),(2,7,5,'2026-10-04'),(4,7,5,'2026-10-04'),(3,4,9,'2026-10-05'),(3,4,9,'2026-10-05');
CREATE TABLE d1104_team (emp_id INTEGER, team_id INTEGER);
INSERT INTO d1104_team VALUES (1,8),(2,8),(3,8),(4,7),(5,9),(6,9);
CREATE TABLE d1104_depts (id INTEGER, name TEXT);
INSERT INTO d1104_depts VALUES (1,'Electrical'),(7,'Computer Science'),(13,'Bioengineering');
CREATE TABLE d1104_students (id INTEGER, name TEXT, dept_id INTEGER);
INSERT INTO d1104_students VALUES (23,'Alice',1),(1,'Bob',7),(5,'Jennifer',13),(2,'John',14),(4,'Jasmine',77),(3,'Steve',74),(6,'Luis',1),(8,'Jonathan',7),(7,'Daiana',33),(11,'Madelynn',1),(12,'Noa',NULL);
CREATE TABLE d1104_order_lines (order_id INTEGER, product_id INTEGER, quantity INTEGER);
INSERT INTO d1104_order_lines VALUES (1,1,12),(1,2,10),(1,3,15),(2,1,8),(2,4,4),(2,5,6),(3,3,9),(3,4,9),(4,1,20),(4,2,2),(5,6,5),(5,7,5),(5,8,6);
CREATE TABLE d1104_user_classes (user_name TEXT, class TEXT);
INSERT INTO d1104_user_classes VALUES ('u1','a'),('u2','a'),('u2','b'),('u3','b'),('u4','a'),('u4','a'),('u5','a'),('u5','b'),('u5','b'),('u6','a'),('u7','a'),('u8','b');
CREATE TABLE d1104_tasks (task_id INTEGER, assignee_id INTEGER, submit_date TEXT);
INSERT INTO d1104_tasks VALUES (1,1,'2026-10-02'),(2,2,'2026-10-03'),(3,3,'2026-10-04'),(4,4,'2026-10-05'),(5,5,'2026-10-09'),(6,6,'2026-10-10'),(7,7,'2026-10-11'),(8,8,'2026-10-12'),(9,9,'2026-10-13'),(10,10,'2026-10-17'),(11,11,'2026-10-25'),(12,12,'2026-10-27'),(13,13,'2026-09-30'),(14,14,'2026-10-01');
CREATE TABLE d1104_emps (emp_id INTEGER, name TEXT, salary INTEGER);
INSERT INTO d1104_emps VALUES (2,'Meir',3000),(4,'Michael',3000),(5,'Addilyn',7400),(7,'Juan',6100),(9,'Kannon',7400),(1,'Noah',6100),(3,'Omer',4200),(6,'Dana',6100),(8,'Eli',5000);
CREATE TABLE d1104_scores (student_id INTEGER, department_id INTEGER, mark INTEGER);
INSERT INTO d1104_scores VALUES (2,2,650),(8,2,650),(7,1,920),(1,1,920),(3,1,550),(4,1,320),(5,1,500),(9,3,777),(6,2,500),(10,2,300);
CREATE TABLE d1104_drinks (id INTEGER, drink TEXT);
INSERT INTO d1104_drinks VALUES (6,NULL),(1,'Water'),(2,NULL),(7,'Cola'),(3,NULL),(4,'Juice'),(5,NULL),(8,NULL),(9,'Tea');
CREATE TABLE d1104_product_orders (order_id INTEGER, product_id INTEGER, quantity INTEGER, purchase_date TEXT);
INSERT INTO d1104_product_orders VALUES (1,1,3,'2024-01-10'),(2,1,4,'2024-02-11'),(3,1,1,'2024-03-12'),(4,1,2,'2025-01-10'),(5,1,3,'2025-02-11'),(6,1,4,'2025-03-12'),(7,2,1,'2023-01-10'),(8,2,2,'2023-02-11'),(9,2,3,'2023-03-12'),(10,2,4,'2025-01-10'),(11,2,1,'2025-02-11'),(12,2,2,'2025-03-12'),(13,2,3,'2025-04-13'),(14,3,4,'2024-01-10'),(15,3,1,'2024-02-11'),(16,3,2,'2025-01-10'),(17,3,3,'2025-02-11'),(18,3,4,'2025-03-12'),(19,3,1,'2025-04-13'),(20,3,2,'2025-05-14'),(21,4,3,'2022-01-10'),(22,4,4,'2022-02-11'),(23,4,1,'2022-03-12'),(24,4,2,'2023-01-10'),(25,4,3,'2023-02-11'),(26,4,4,'2023-03-12'),(27,4,1,'2023-04-13'),(28,4,2,'2024-01-10'),(29,4,3,'2024-02-11'),(30,4,4,'2024-03-12'),(31,5,1,'2024-01-10'),(32,5,2,'2024-02-11'),(33,5,3,'2024-03-12'),(34,5,4,'2025-01-10'),(35,5,1,'2025-02-11'),(36,5,2,'2026-01-10'),(37,5,3,'2026-02-11'),(38,5,4,'2026-03-12'),(39,6,1,'2025-01-10'),(40,6,2,'2025-02-11'),(41,6,3,'2025-03-12'),(42,6,4,'2025-04-13'),(43,6,1,'2026-01-10'),(44,6,2,'2026-02-11'),(45,6,3,'2026-03-12');
CREATE TABLE d1104_txn (id INTEGER, country TEXT, state TEXT, amount INTEGER, trans_date TEXT);
INSERT INTO d1104_txn VALUES (101,'US','approved',1000,'2026-09-18'),(102,'US','declined',2000,'2026-09-19'),(103,'US','approved',2000,'2026-10-01'),(104,'IL','approved',300,'2026-09-30'),(105,'IL','approved',450,'2026-09-05'),(106,'IL','declined',50,'2026-10-02'),(107,'US','approved',500,'2026-10-20'),(108,'FR','approved',700,'2026-08-28'),(109,'FR','approved',120,'2026-10-05');
CREATE TABLE d1104_chargebacks (trans_id INTEGER, trans_date TEXT);
INSERT INTO d1104_chargebacks VALUES (102,'2026-09-29'),(101,'2026-10-04'),(105,'2026-10-04'),(108,'2026-09-02'),(103,'2026-10-15'),(104,'2026-10-10');
-- 2026-11-05
CREATE TABLE d1105_dept_rev (id INTEGER, revenue INTEGER, month TEXT);
INSERT INTO d1105_dept_rev VALUES (1,8000,'Jan'),(2,9000,'Jan'),(3,10000,'Feb'),(1,7000,'Feb'),(1,6000,'Mar'),(2,5000,'Apr'),(3,2000,'Mar'),(4,1500,'Apr'),(1,4000,'Apr'),(2,3000,'Jun');
CREATE TABLE d1105_shifts (id INTEGER, worker TEXT, city TEXT, shift_date TEXT, hours REAL, tip INTEGER);
INSERT INTO d1105_shifts VALUES (1,'Dana','Haifa','2026-10-01',6.5,20),(2,'Omer','Haifa','2026-10-02',8,NULL),(3,'Dana','Haifa','2026-10-03',5.5,35),(4,'Lior','Haifa','2026-10-04',7,15),(5,'Noa','Tel Aviv','2026-10-01',9,40),(6,'Noa','Tel Aviv','2026-10-02',8.5,NULL),(7,'Avi','Tel Aviv','2026-10-03',6,25),(8,'Avi','Tel Aviv','2026-10-04',7.5,30),(9,'Gil','Tel Aviv','2026-10-05',10,50),(10,'Yael','Eilat','2026-10-01',4,10),(11,'Yael','Eilat','2026-10-02',6,12),(12,'Ron','Jerusalem','2026-10-01',8,18),(13,'Ron','Jerusalem','2026-10-02',8,NULL),(14,'Tal','Jerusalem','2026-10-03',3,9);
CREATE TABLE d1105_visits (visit_id INTEGER, patient TEXT, dept TEXT, visit_date TEXT, cost INTEGER);
INSERT INTO d1105_visits VALUES (1,'Dina','Cardiology','2026-02-03',200),(2,'Dina','Cardiology','2026-05-10',350),(3,'Daniel','Neurology','2026-03-04',500),(4,'Daniel','Orthopedics','2026-04-04',300),(5,'Dror','Cardiology','2025-12-30',400),(6,'Dror','Neurology','2026-01-15',199),(7,'Doron','Neurology','2026-07-07',501),(8,'Maya','Cardiology','2026-02-02',300),(9,'Dalia','Neurology','2026-08-08',450);
CREATE TABLE d1105_matches (id INTEGER, player TEXT, score INTEGER);
INSERT INTO d1105_matches VALUES (1,'a',950),(2,'b',800),(3,'c',799),(4,'d',400),(5,'e',399),(6,'f',120),(7,'g',NULL),(8,'h',610),(9,'i',880),(10,'j',NULL),(11,'k',50),(12,'l',700);
CREATE TABLE d1105_events (event_id INTEGER, name TEXT, sold INTEGER, capacity INTEGER, ticket_price INTEGER);
INSERT INTO d1105_events VALUES (1,'Jazz Night',180,200,120),(2,'Stand-up',70,150,80),(3,'Film Fest',300,500,60),(4,'Opera',95,100,200),(5,'Rock Show',420,600,150),(6,'Poetry',12,40,30),(7,'Food Fair',330,600,45);
CREATE TABLE d1105_candidates (id INTEGER, name TEXT);
INSERT INTO d1105_candidates VALUES (1,'Orly'),(2,'Benny'),(3,'Chen'),(4,'Dafna');
CREATE TABLE d1105_votes (vote_id INTEGER, candidate_id INTEGER);
INSERT INTO d1105_votes VALUES (1,2),(2,2),(3,1),(4,NULL),(5,3),(6,2),(7,1),(8,NULL),(9,4),(10,2),(11,3),(12,1);
CREATE TABLE d1105_stay_listings (listing_id INTEGER, city TEXT);
INSERT INTO d1105_stay_listings VALUES (1,'Tel Aviv'),(2,'Tel Aviv'),(3,'Haifa'),(4,'Eilat'),(5,'Haifa'),(6,'Safed');
CREATE TABLE d1105_stays (booking_id INTEGER, listing_id INTEGER, guests INTEGER);
INSERT INTO d1105_stays VALUES (1,1,2),(2,1,4),(3,2,3),(4,3,2),(5,3,5),(6,5,1),(7,4,6),(8,9,4);
CREATE TABLE d1105_play_hist (user_id INTEGER, song_id INTEGER, plays INTEGER);
INSERT INTO d1105_play_hist VALUES (1,10,5),(1,11,2),(2,10,7),(2,12,1),(3,13,4);
CREATE TABLE d1105_play_week (listen_id INTEGER, user_id INTEGER, song_id INTEGER, listen_time TEXT);
INSERT INTO d1105_play_week VALUES (1,1,10,'2026-10-01 08:00:00'),(2,1,10,'2026-10-04 23:30:00'),(3,1,10,'2026-10-05 00:10:00'),(4,2,12,'2026-10-02 12:00:00'),(5,2,14,'2026-10-03 09:00:00'),(6,2,14,'2026-10-04 10:00:00'),(7,4,15,'2026-10-05 07:00:00'),(8,4,16,'2026-10-04 07:00:00'),(9,3,13,'2026-10-06 07:00:00'),(10,1,11,'2026-10-03 07:00:00'),(11,1,11,'2026-10-04 07:00:00');
CREATE TABLE d1105_pay (emp_id INTEGER, month INTEGER, salary INTEGER);
INSERT INTO d1105_pay VALUES (1,1,2000),(1,2,3000),(1,3,4000),(1,4,5000),(2,1,1000),(2,3,1500),(2,5,2000),(3,6,900),(4,2,800),(4,3,900);
CREATE TABLE d1105_riders (rider_id INTEGER, city TEXT);
INSERT INTO d1105_riders VALUES (1,'Tel Aviv'),(2,'Haifa'),(3,'Tel Aviv'),(4,'Eilat'),(5,'Haifa'),(6,'Jerusalem');
CREATE TABLE d1105_rides (ride_id INTEGER, rider_id INTEGER, fare INTEGER, status TEXT, ride_date TEXT);
INSERT INTO d1105_rides VALUES (1,1,30,'done','2026-10-01'),(2,1,25,'done','2026-10-02'),(3,1,0,'cancelled','2026-10-03'),(4,2,0,'cancelled','2026-10-01'),(5,2,0,'cancelled','2026-10-02'),(6,2,40,'done','2026-10-03'),(7,3,0,'cancelled','2026-10-04'),(8,5,22,'done','2026-10-01'),(9,5,35,'done','2026-10-02'),(10,5,18,'done','2026-10-03'),(11,5,0,'cancelled','2026-10-04'),(12,5,0,'cancelled','2026-10-05'),(13,5,0,'cancelled','2026-10-06'),(14,6,0,'cancelled','2026-10-01'),(15,6,0,'cancelled','2026-10-02'),(16,1,0,'no_show','2026-10-04');
CREATE TABLE d1105_sellers (seller_id INTEGER, favorite_brand TEXT);
INSERT INTO d1105_sellers VALUES (1,'Lenovo'),(2,'Samsung'),(3,'LG'),(4,'HP'),(5,'Acer');
CREATE TABLE d1105_items (item_id INTEGER, brand TEXT);
INSERT INTO d1105_items VALUES (1,'Samsung'),(2,'Lenovo'),(3,'LG'),(4,'HP'),(5,'Acer');
CREATE TABLE d1105_sales (order_id INTEGER, order_date TEXT, item_id INTEGER, seller_id INTEGER);
INSERT INTO d1105_sales VALUES (1,'2026-01-01',1,1),(2,'2026-02-09',2,1),(3,'2026-03-01',3,1),(4,'2026-01-02',3,2),(5,'2026-02-09',4,2),(6,'2026-04-04',2,3),(7,'2026-03-05',5,5),(8,'2026-02-01',1,5);
CREATE TABLE d1105_prod (product_id INTEGER, product_name TEXT);
INSERT INTO d1105_prod VALUES (1,'Keyboard'),(2,'Monitor'),(3,'Webcam');
CREATE TABLE d1105_period_sales (product_id INTEGER, period_start TEXT, period_end TEXT, avg_daily_sales INTEGER);
INSERT INTO d1105_period_sales VALUES (1,'2018-12-20','2019-01-10',100),(1,'2019-06-01','2019-06-30',50),(2,'2019-12-30','2020-03-01',10),(3,'2020-01-01','2020-12-31',5),(3,'2018-07-01','2018-07-01',40);
CREATE TABLE d1105_punches (emp_id INTEGER, ts TEXT, action TEXT);
INSERT INTO d1105_punches VALUES (1,'2026-10-01 08:00:00','in'),(1,'2026-10-01 12:30:00','out'),(1,'2026-10-01 13:00:00','in'),(1,'2026-10-01 17:15:00','out'),(1,'2026-10-02 07:45:00','out'),(2,'2026-10-01 22:00:00','in'),(2,'2026-10-02 06:30:00','out'),(2,'2026-10-03 09:00:00','in'),(3,'2026-10-01 09:00:00','in'),(3,'2026-10-01 09:30:00','in'),(3,'2026-10-01 18:00:00','out'),(3,'2026-10-02 08:00:00','in'),(3,'2026-10-02 16:00:00','out'),(4,'2026-10-04 23:00:00','in'),(4,'2026-10-06 01:00:00','out');
CREATE TABLE d1105_sessions (session_id INTEGER, user_id INTEGER, started_at TEXT);
INSERT INTO d1105_sessions VALUES (1,1,'2026-01-10 08:00:00'),(2,1,'2026-01-10 20:00:00'),(3,2,'2026-01-10 09:00:00'),(4,2,'2026-04-10 09:00:00'),(5,3,'2026-01-15 10:00:00'),(6,3,'2026-04-16 10:00:00'),(7,4,'2026-02-01 10:00:00'),(8,4,'2026-02-02 10:00:00'),(9,5,'2026-02-01 11:00:00'),(10,6,'2026-09-01 12:00:00'),(11,6,'2026-03-01 12:00:00'),(12,6,'2026-03-05 12:00:00'),(13,7,'2026-03-10 12:00:00'),(14,8,'2026-04-01 08:00:00'),(15,8,'2026-04-01 23:59:00'),(16,8,'2026-04-02 00:01:00'),(17,9,'2026-05-05 09:00:00'),(18,9,'2026-08-03 09:00:00'),(19,10,'2026-05-05 09:00:00'),(20,10,'2026-08-04 09:00:00'),(21,11,'2026-06-01 09:00:00');
CREATE TABLE d1105_sub_events (event_id INTEGER, user_id INTEGER, event_date TEXT, event_type TEXT);
INSERT INTO d1105_sub_events VALUES (1,1,'2026-01-01','start'),(2,1,'2026-02-01','cancel'),(3,1,'2026-04-01','start'),(4,1,'2026-04-11','cancel'),(5,1,'2026-09-01','start'),(6,2,'2026-03-01','start'),(7,2,'2026-03-31','cancel'),(8,3,'2026-02-10','start'),(9,3,'2026-03-10','cancel'),(10,3,'2026-05-01','start'),(11,3,'2026-06-30','cancel'),(12,4,'2026-10-01','start'),(13,5,'2026-07-01','start'),(14,5,'2025-12-01','start'),(15,5,'2026-01-01','cancel');
-- 2026-11-06
CREATE TABLE d1106_enrollments (course TEXT, student TEXT);
INSERT INTO d1106_enrollments VALUES ('Math','s1'),('Math','s2'),('Math','s3'),('Math','s4'),('Math','s5'),('Math','s1'),('Art','s1'),('Art','s2'),('Art','s3'),('Art','s4'),('Art','s2'),('Art','s3'),('Bio','s1'),('Bio','s2'),('Bio','s3'),('Bio','s4'),('Bio','s5'),('Bio','s6'),('Chem','s2'),('Chem','s3');
CREATE TABLE d1106_weather (country TEXT, day TEXT, temp INTEGER);
INSERT INTO d1106_weather VALUES ('Norway','2026-10-31',30),('Norway','2026-11-02',-5),('Norway','2026-11-15',8),('Spain','2026-11-03',20),('Spain','2026-11-20',30),('Israel','2026-11-05',15),('Israel','2026-11-06',16),('Chile','2026-11-10',15),('Chile','2026-11-11',15),('Egypt','2026-10-12',35);
CREATE TABLE d1106_signups (id INTEGER, email TEXT, plan TEXT);
INSERT INTO d1106_signups VALUES (1,'a@x.com','free'),(2,'b@x.com','pro'),(3,'a@x.com','pro'),(4,'c@x.com','free'),(5,'b@x.com','free'),(6,'a@x.com','team');
CREATE TABLE d1106_app_activity (user_id INTEGER, session_id INTEGER, activity_date TEXT, activity_type TEXT);
INSERT INTO d1106_app_activity VALUES (1,1,'2026-10-01','open'),(1,2,'2026-10-02','open'),(1,2,'2026-10-02','scroll'),(2,3,'2026-10-02','open'),(2,4,'2026-10-15','open'),(3,5,'2026-10-15','open'),(3,6,'2026-10-15','end'),(1,7,'2026-10-31','open'),(4,8,'2026-10-31','open'),(4,8,'2026-10-31','end'),(3,10,'2026-10-31','open'),(5,9,'2026-11-01','open');
CREATE TABLE d1106_post_actions (user_id INTEGER, post_id INTEGER, action_date TEXT, action TEXT, reason TEXT);
INSERT INTO d1106_post_actions VALUES (1,10,'2026-10-20','report','spam'),(2,10,'2026-10-20','report','spam'),(3,11,'2026-10-20','report','spam'),(4,12,'2026-10-20','report','abuse'),(5,12,'2026-10-20','report','abuse'),(6,13,'2026-10-20','view',NULL),(7,14,'2026-10-19','report','spam'),(8,15,'2026-10-20','report','fraud'),(9,15,'2026-10-20','like',NULL);
CREATE TABLE d1106_reps (rep_id INTEGER, name TEXT);
INSERT INTO d1106_reps VALUES (1,'Dana'),(2,'Eli'),(3,'Fay'),(4,'Gil');
CREATE TABLE d1106_firms (firm_id INTEGER, name TEXT);
INSERT INTO d1106_firms VALUES (1,'Atlas'),(2,'Borealis'),(3,'Cobalt');
CREATE TABLE d1106_deals (deal_id INTEGER, rep_id INTEGER, firm_id INTEGER);
INSERT INTO d1106_deals VALUES (1,1,1),(2,1,2),(3,2,2),(4,2,3),(5,3,1);
CREATE TABLE d1106_riders (rider_id INTEGER, name TEXT);
INSERT INTO d1106_riders VALUES (1,'Noa'),(2,'Omer'),(3,'Pele'),(4,'Rami'),(5,'Shir');
CREATE TABLE d1106_legs (leg_id INTEGER, rider_id INTEGER, km INTEGER);
INSERT INTO d1106_legs VALUES (1,1,120),(2,1,317),(3,2,222),(4,3,230),(5,3,150),(6,5,20),(7,2,215);
CREATE TABLE d1106_follows (followee TEXT, follower TEXT);
INSERT INTO d1106_follows VALUES ('Ben','Alice'),('Dan','Alice'),('Cara','Ben'),('Cara','Dan'),('Ben','Dan'),('Dan','Eve'),('Dan','Eve');
CREATE TABLE d1106_q_log (question_id INTEGER, action TEXT);
INSERT INTO d1106_q_log VALUES (1,'show'),(1,'show'),(1,'show'),(1,'show'),(1,'answer'),(1,'answer'),(2,'show'),(2,'show'),(2,'show'),(2,'answer'),(2,'answer'),(3,'show'),(3,'show'),(3,'answer'),(3,'skip'),(3,'skip'),(4,'show'),(4,'show'),(4,'show'),(4,'answer'),(4,'answer'),(5,'show'),(5,'show'),(5,'skip');
CREATE TABLE d1106_tweets (tweet_id INTEGER, user_id INTEGER, tweet_date TEXT);
INSERT INTO d1106_tweets VALUES (1,1,'2026-01-05'),(2,1,'2026-03-05'),(3,1,'2026-12-31'),(4,2,'2026-02-01'),(5,3,'2026-04-01'),(6,3,'2026-04-02'),(7,3,'2026-04-03'),(8,4,'2026-05-01'),(9,4,'2026-05-02'),(10,5,'2026-06-01'),(11,6,'2025-12-31'),(12,6,'2026-01-01'),(13,7,'2025-06-01'),(14,7,'2027-01-01');
CREATE TABLE d1106_daily_tweets (user_id INTEGER, tweet_date TEXT, tweet_count INTEGER);
INSERT INTO d1106_daily_tweets VALUES (1,'2026-10-01',2),(1,'2026-10-02',4),(1,'2026-10-03',6),(1,'2026-10-04',3),(2,'2026-10-01',5),(2,'2026-10-02',1),(2,'2026-10-03',1),(3,'2026-10-02',7);
CREATE TABLE d1106_pay (emp_id INTEGER, company TEXT, salary INTEGER);
INSERT INTO d1106_pay VALUES (1,'A',3000),(2,'A',3000),(3,'A',4500),(4,'A',2000),(5,'A',9000),(6,'B',100),(7,'B',200),(8,'B',200),(9,'B',900),(10,'C',700);
CREATE TABLE d1106_exams (student_id INTEGER, course_id INTEGER, grade INTEGER);
INSERT INTO d1106_exams VALUES (1,2,90),(1,1,90),(1,3,70),(2,2,80),(2,3,95),(3,1,60);
CREATE TABLE d1106_traffic (user_id INTEGER, activity TEXT, activity_date TEXT);
INSERT INTO d1106_traffic VALUES (1,'login','2026-08-01'),(1,'login','2026-09-10'),(2,'login','2026-08-03'),(3,'login','2026-09-10'),(4,'login','2026-09-10'),(4,'login','2026-09-12'),(5,'homepage','2026-08-05'),(5,'login','2026-10-31'),(6,'login','2026-11-01'),(7,'login','2026-08-03');
CREATE TABLE d1106_students (name TEXT, continent TEXT);
INSERT INTO d1106_students VALUES ('Jamal','America'),('Anna','America'),('Xiu','Asia'),('Jane','Europe'),('Bob','Europe'),('Zed','Europe');
-- 2026-11-07
CREATE TABLE d1107_parcels (parcel_id INTEGER, courier TEXT, city TEXT, weight_kg REAL, fee INTEGER, delivered_on TEXT);
INSERT INTO d1107_parcels VALUES (1,'SwiftGo','Haifa',1.5,20,'2026-10-02'),(2,'SwiftGo','Haifa',6.0,45,NULL),(3,'SwiftGo','Eilat',12.5,80,'2026-10-05'),(4,'BoxIt','Tel Aviv',0.8,15,'2026-10-03'),(5,'BoxIt','Haifa',5.0,40,NULL),(6,'BoxIt','Tel Aviv',9.99,70,'2026-10-07'),(7,'BoxIt','Eilat',2.0,25,'2026-10-09'),(8,'Zoomer','Tel Aviv',3.2,30,'2026-10-04'),(9,'Zoomer','Haifa',15.0,95,NULL),(10,'RocketPost','Eilat',1.99,22,'2026-10-06');
CREATE TABLE d1107_game_ratings (player_id INTEGER, game TEXT, hours REAL, rating INTEGER);
INSERT INTO d1107_game_ratings VALUES (1,'Star Quest',12.5,5),(2,'Star Quest',48.0,4),(3,'Star Quest',9.9,NULL),(4,'Dragon Quest',50.0,3),(5,'Dragon Quest',51.0,NULL),(6,'Dragon Quest',20.0,NULL),(7,'Puzzle Pop',10.0,4),(8,'Puzzle Pop',3.5,2),(9,'Quest Runner',30.0,5),(10,'Farm Days',25.0,4),(11,'Farm Days',45.5,NULL);
CREATE TABLE d1107_appts (appt_id INTEGER, patient_id INTEGER, appt_date TEXT, status TEXT);
INSERT INTO d1107_appts VALUES (1,1,'2026-06-10','completed'),(2,1,'2026-08-01','completed'),(3,2,'2026-09-02','completed'),(4,3,'2026-05-01','completed'),(5,3,'2026-11-20','scheduled'),(6,4,'2026-07-15','completed'),(7,4,'2026-08-20','cancelled'),(8,5,'2026-10-20','completed'),(9,6,'2026-08-10','cancelled'),(10,7,'2026-03-03','completed'),(11,7,'2026-09-01','completed'),(12,8,'2026-06-01','completed'),(13,8,'2026-07-01','scheduled');
CREATE TABLE d1107_bookings (booking_id INTEGER, user_id INTEGER, booked_at TEXT, status TEXT);
INSERT INTO d1107_bookings VALUES (1,1,'2026-01-05','cancelled'),(2,1,'2026-02-01','completed'),(3,2,'2026-01-07','cancelled'),(4,3,'2026-01-09','cancelled'),(5,3,'2026-03-01','cancelled'),(6,4,'2026-02-02','completed'),(7,4,'2026-02-20','cancelled'),(8,5,'2026-02-11','cancelled'),(9,6,'2026-03-05','cancelled'),(10,7,'2026-03-09','cancelled'),(11,7,'2026-04-09','completed'),(12,8,'2026-04-01','completed');
CREATE TABLE d1107_subs (sub_id INTEGER, customer TEXT, start_date TEXT, end_date TEXT);
INSERT INTO d1107_subs VALUES (1,'a','2026-01-01',NULL),(2,'b','2026-02-01','2026-10-15'),(3,'c','2026-03-01','2026-09-30'),(4,'d','2026-05-01','2026-10-01'),(5,'e','2026-06-01','2026-11-05'),(6,'f','2026-10-10','2026-10-20'),(7,'g','2026-08-01',NULL),(8,'h','2026-04-01','2026-10-31'),(9,'i','2026-07-01','2026-12-01');
CREATE TABLE d1107_providers (provider_id INTEGER, provider_name TEXT, specialty TEXT);
INSERT INTO d1107_providers VALUES (1,'Dr. Adler','dermatology'),(2,'Dr. Bloom','dentistry'),(3,'Dr. Cohen','surgery'),(4,'Dr. Dagan','dermatology');
CREATE TABLE d1107_leads (lead_id INTEGER, provider_id INTEGER, lead_month TEXT, is_spam INTEGER, appt_status TEXT);
INSERT INTO d1107_leads VALUES (1,1,'2026-07',0,'completed'),(2,1,'2026-07',0,'cancelled'),(3,1,'2026-07',0,NULL),(4,1,'2026-08',0,'completed'),(5,1,'2026-08',0,'completed'),(6,1,'2026-08',0,'cancelled'),(7,1,'2026-09',0,'completed'),(8,1,'2026-09',0,NULL),(9,1,'2026-10',0,'completed'),(10,1,'2026-10',0,'completed'),(11,1,'2026-10',0,'completed'),(12,1,'2026-10',0,NULL),(13,2,'2026-07',0,'completed'),(14,2,'2026-07',0,'completed'),(15,2,'2026-08',0,'completed'),(16,2,'2026-08',0,NULL),(17,2,'2026-08',0,NULL),(18,2,'2026-09',0,'completed'),(19,2,'2026-09',0,'completed'),(20,2,'2026-09',0,'cancelled'),(21,2,'2026-10',0,'cancelled'),(22,2,'2026-10',0,'completed'),(23,3,'2026-07',0,'completed'),(24,3,'2026-08',0,'completed'),(25,3,'2026-08',0,'completed'),(26,3,'2026-09',0,'completed'),(27,3,'2026-09',0,'completed'),(28,3,'2026-10',0,'completed'),(29,3,'2026-10',0,'completed'),(30,4,'2026-08',0,'cancelled'),(31,4,'2026-08',0,'completed'),(32,4,'2026-09',0,'completed'),(33,4,'2026-10',0,'cancelled'),(34,4,'2026-10',0,NULL),(35,1,'2026-09',1,'completed'),(36,3,'2026-07',1,'completed'),(37,4,'2026-07',1,NULL);
CREATE TABLE d1107_logins (user_id INTEGER, login_date TEXT);
INSERT INTO d1107_logins VALUES (1,'2026-06-03'),(1,'2026-06-20'),(1,'2026-07-05'),(1,'2026-08-01'),(1,'2026-09-30'),(1,'2026-10-02'),(2,'2026-06-11'),(2,'2026-08-15'),(2,'2026-09-09'),(3,'2026-07-12'),(3,'2026-08-18'),(4,'2026-08-21'),(4,'2026-10-25'),(5,'2026-08-03'),(5,'2026-09-14'),(5,'2026-10-14'),(6,'2026-06-28'),(6,'2026-07-01'),(7,'2026-10-31');
CREATE TABLE d1107_cust_orders (order_id INTEGER, cust_id TEXT, order_date TEXT);
INSERT INTO d1107_cust_orders VALUES (1,'c1','2026-01-05'),(2,'c2','2026-01-20'),(3,'c1','2026-03-10'),(4,'c3','2026-04-15'),(5,'c2','2026-05-02'),(6,'c4','2026-05-02'),(7,'c1','2026-08-01'),(8,'c3','2026-08-20'),(9,'c5','2026-08-20'),(10,'c4','2026-11-01'),(11,'c6','2026-02-01');
CREATE TABLE d1107_hop_drivers (driver_id INTEGER, join_date TEXT);
INSERT INTO d1107_hop_drivers VALUES (1,'2025-12-10'),(2,'2026-02-15'),(3,'2026-03-20'),(4,'2026-05-01'),(5,'2026-05-31'),(6,'2026-09-12');
CREATE TABLE d1107_hop_rides (ride_id INTEGER, driver_id INTEGER, ride_date TEXT, accepted INTEGER);
INSERT INTO d1107_hop_rides VALUES (1,1,'2026-01-20',0),(2,2,'2026-02-20',1),(3,2,'2026-03-02',1),(4,3,'2026-03-25',1),(5,2,'2026-03-28',1),(6,1,'2026-04-04',1),(7,3,'2026-04-05',0),(8,4,'2026-05-03',1),(9,5,'2026-05-31',1),(10,2,'2026-06-10',1),(11,4,'2026-06-11',0),(12,1,'2026-07-01',1),(13,1,'2026-07-02',1),(14,3,'2026-08-08',0),(15,6,'2026-09-30',1),(16,6,'2026-10-02',1),(17,1,'2026-10-04',1),(18,4,'2026-10-15',1);
CREATE TABLE d1107_charges (charge_id INTEGER, customer TEXT, card_fp TEXT, amount INTEGER, charged_at TEXT, is_subscription INTEGER);
INSERT INTO d1107_charges VALUES (1,'c1','A',20,'2026-05-01',0),(2,'c1','A',20,'2026-05-31',0),(3,'c1','A',20,'2026-06-30',0),(4,'c2','B',50,'2026-05-01',0),(5,'c2','B',50,'2026-06-06',0),(6,'c3','C',15,'2026-06-01',0),(7,'c3','C',15,'2026-06-29',0),(8,'c4','D',30,'2026-05-01',1),(9,'c4','D',30,'2026-06-05',1),(10,'c5','E',40,'2026-05-01',0),(11,'c5','E',45,'2026-05-30',0),(12,'c6','F1',25,'2026-05-01',0),(13,'c6','F2',25,'2026-05-31',0),(14,'c7','G',60,'2026-05-01',0),(15,'c7','G',60,'2026-06-03',0),(16,'c8','H',10,'2026-05-01',0),(17,'c8','H',10,'2026-05-21',0),(18,'c8','H',10,'2026-07-10',0),(19,'c9','I',70,'2026-05-01',0),(20,'c9','I',70,'2026-05-10',0),(21,'c9','I',70,'2026-05-20',0);
CREATE TABLE d1107_activity (user_id INTEGER, activity_date TEXT);
INSERT INTO d1107_activity VALUES (1,'2026-10-05'),(1,'2026-10-06'),(2,'2026-10-07'),(3,'2026-10-11'),(4,'2026-10-09'),(1,'2026-10-12'),(2,'2026-10-13'),(5,'2026-10-14'),(3,'2026-10-18'),(2,'2026-10-26'),(5,'2026-10-27'),(6,'2026-10-30'),(1,'2026-11-01'),(2,'2026-11-02'),(6,'2026-11-03'),(7,'2026-11-08');
-- 2026-11-08
CREATE TABLE d1108_wallet_tx (tx_id INTEGER, merchant_id TEXT, amount REAL);
INSERT INTO d1108_wallet_tx VALUES (1,'Apple Pay - Starbucks',12.40),(2,'Apple Pay - Starbucks',8.30),(3,'Google Pay - Starbucks',25.00),(4,'Apple Pay - Nike',120.10),(5,'Apple Pay - Nike',45.20),(6,'Pineapple Pay - Fruit Bar',99.00),(7,'Apple Pay - Uber',19.80),(8,'Apple Pay - Uber',22.20),(9,'Apple Pay - Uber',30.00),(10,'Apple Pay - Bakery',7.35),(11,'Google Pay - Nike',60.00);
CREATE TABLE d1108_hosts (host_id INTEGER, host_name TEXT);
INSERT INTO d1108_hosts VALUES (1,'Dana'),(2,'Eli'),(3,'Noa'),(4,'Omer'),(5,'Tal'),(6,'Yael');
CREATE TABLE d1108_meetings (meeting_id INTEGER, host_id INTEGER, start_time TEXT, end_time TEXT);
INSERT INTO d1108_meetings VALUES (1,1,'2026-01-05 09:00:00','2026-01-05 10:00:00'),(2,1,'2026-01-12 09:30:00','2026-01-12 10:00:00'),(3,2,'2026-01-20 14:00:00','2026-01-20 15:30:00'),(4,3,'2026-01-25 09:15:00','2026-01-25 09:45:00'),(5,2,'2026-02-02 09:00:00','2026-02-02 11:00:00'),(6,3,'2026-02-10 16:00:00','2026-02-10 16:45:00'),(7,1,'2026-02-14 09:50:00',NULL),(8,4,'2026-02-20 14:10:00','2026-02-20 14:40:00'),(9,2,'2026-03-03 09:00:00','2026-03-03 09:30:00'),(10,4,'2026-03-08 20:00:00','2026-03-08 21:30:00'),(11,1,'2026-03-15 14:00:00','2026-03-15 14:20:00'),(12,3,'2026-03-22 14:30:00','2026-03-22 15:00:00'),(13,2,'2025-12-30 23:30:00','2025-12-31 00:30:00'),(14,5,'2026-01-28 09:05:00','2026-01-28 09:35:00'),(15,5,'2026-04-02 14:00:00','2026-04-02 14:30:00'),(16,5,'2026-04-09 14:00:00','2026-04-09 14:30:00'),(17,4,'2026-04-16 14:00:00','2026-04-16 14:30:00'),(18,6,'2026-04-20 11:00:00','2026-04-20 12:30:00');
CREATE TABLE d1108_staff_bonus (employee_id INTEGER, name TEXT, salary INTEGER);
INSERT INTO d1108_staff_bonus VALUES (2,'Meir',3000),(3,'Michael',3800),(7,'Addilyn',7400),(8,'Juan',6100),(9,'Kannon',7700),(10,'mark',5000),(11,'Mia',4500),(13,'Roni',5200);
CREATE TABLE d1108_teaching (teacher_id INTEGER, subject_id INTEGER, dept_id INTEGER);
INSERT INTO d1108_teaching VALUES (1,2,3),(1,2,4),(1,3,3),(2,1,1),(2,2,1),(2,3,1),(2,4,1),(3,5,2),(3,5,2),(4,7,6);
CREATE TABLE d1108_plays (play_id INTEGER, player TEXT, game TEXT, score INTEGER);
INSERT INTO d1108_plays VALUES (1,'a','chess',80),(2,'b','chess',60),(3,'c','chess',NULL),(4,'a','chess',70),(5,'a','ludo',95),(6,'b','ludo',99),(7,'a','quiz',40),(8,'b','quiz',50),(9,'c','quiz',45),(10,'d','quiz',30),(11,'a','dice',90),(12,'b','dice',55),(13,'c','dice',60);
CREATE TABLE d1108_adobe_sales (sale_id INTEGER, customer_id INTEGER, product TEXT, revenue INTEGER);
INSERT INTO d1108_adobe_sales VALUES (1,1,'Photoshop',100),(2,1,'Acrobat',50),(3,1,'Illustrator',70),(4,1,'Acrobat',20),(5,2,'Acrobat',40),(6,3,'Photoshop',100),(7,3,'Photoshop',100),(8,4,'Photoshop',120),(9,4,'Premiere',90),(10,5,'Illustrator',60),(11,5,'Premiere',30);
CREATE TABLE d1108_products (product_id INTEGER, product_name TEXT);
INSERT INTO d1108_products VALUES (1,'Keyboard'),(2,'Mouse'),(3,'Monitor'),(4,'Webcam');
CREATE TABLE d1108_orders (order_id INTEGER, order_date TEXT, customer_id INTEGER, product_id INTEGER);
INSERT INTO d1108_orders VALUES (1,'2026-08-01',1,1),(2,'2026-08-09',2,1),(3,'2026-08-09',3,1),(4,'2026-07-30',1,2),(5,'2026-08-15',4,2),(6,'2026-06-01',2,3),(7,'2026-06-01',5,3),(8,'2026-06-01',6,3),(9,'2026-05-20',3,3);
CREATE TABLE d1108_sellers (seller_id INTEGER, seller_name TEXT);
INSERT INTO d1108_sellers VALUES (1,'Alpha'),(2,'Bravo'),(3,'Charlie'),(4,'Delta'),(5,'Echo');
CREATE TABLE d1108_sales (sale_id INTEGER, seller_id INTEGER, sale_date TEXT, amount INTEGER);
INSERT INTO d1108_sales VALUES (1,1,'2019-12-31',100),(2,1,'2020-01-01',200),(3,2,'2020-12-31',50),(4,3,'2021-01-01',70),(5,3,'2019-06-10',80),(6,4,'2020-05-05',30),(7,4,'2020-06-06',45);
CREATE TABLE d1108_merchant_tx (tx_id INTEGER, tx_time TEXT, tx_type TEXT, amount INTEGER);
INSERT INTO d1108_merchant_tx VALUES (1,'2026-01-28 09:00:00','deposit',500),(2,'2026-01-28 15:00:00','withdrawal',120),(3,'2026-01-30 10:00:00','deposit',200),(4,'2026-01-31 23:50:00','withdrawal',80),(5,'2026-02-01 08:00:00','deposit',300),(6,'2026-02-01 12:00:00','deposit',100),(7,'2026-02-03 09:00:00','withdrawal',150),(8,'2026-02-27 17:00:00','deposit',60),(9,'2026-03-02 11:00:00','withdrawal',40),(10,'2026-03-02 18:00:00','deposit',90);
CREATE TABLE d1108_requests (request_id INTEGER, channel TEXT);
INSERT INTO d1108_requests VALUES (1,'chat'),(2,'chat'),(3,'phone'),(4,'phone'),(5,'email');
CREATE TABLE d1108_support_calls (call_id INTEGER, request_id INTEGER, call_time TEXT, duration_sec INTEGER);
INSERT INTO d1108_support_calls VALUES (1,1,'2026-05-01 09:00:00',300),(2,1,'2026-05-02 10:00:00',120),(3,1,'2026-05-04 10:00:00',180),(4,2,'2026-05-01 11:00:00',200),(5,3,'2026-05-02 08:00:00',600),(6,3,'2026-05-02 16:00:00',90),(7,4,'2026-05-03 12:00:00',400),(8,4,'2026-05-03 09:00:00',500),(9,5,'2026-05-05 09:00:00',250);
CREATE TABLE d1108_buys (order_id INTEGER, customer_id INTEGER, order_date TEXT, price INTEGER);
INSERT INTO d1108_buys VALUES (1,1,'2022-03-01',100),(2,1,'2023-02-01',80),(3,1,'2023-09-01',70),(4,1,'2024-05-01',200),(5,2,'2022-04-01',100),(6,2,'2024-04-01',300),(7,3,'2022-01-10',100),(8,3,'2023-01-10',100),(9,4,'2021-06-01',50),(10,4,'2022-06-01',60),(11,4,'2023-06-01',70),(12,4,'2024-06-01',65),(13,5,'2023-07-07',500),(14,6,'2023-08-08',10),(15,6,'2024-08-08',20);
CREATE TABLE d1108_candidates (employee_id INTEGER, experience TEXT, salary INTEGER);
INSERT INTO d1108_candidates VALUES (1,'Senior',10000),(2,'Senior',20000),(3,'Senior',30000),(4,'Senior',40000),(5,'Junior',5000),(6,'Junior',5000),(7,'Junior',7000),(8,'Junior',12000);
CREATE TABLE d1108_tasks (task_id INTEGER, subtasks_count INTEGER);
INSERT INTO d1108_tasks VALUES (1,3),(2,2),(3,4);
CREATE TABLE d1108_executed (task_id INTEGER, subtask_id INTEGER);
INSERT INTO d1108_executed VALUES (1,2),(2,1),(2,2),(3,1),(3,2),(3,3);
-- 2026-11-09
CREATE TABLE d1109_orders (order_id INTEGER, customer TEXT, status TEXT, amount INTEGER);
INSERT INTO d1109_orders VALUES (1,'Alice','shipped',100),(2,'Alice','shipped',150),(3,'Alice','cancelled',80),(4,'Ben','shipped',200),(5,'Ben','cancelled',50),(6,'Ben','cancelled',60),(7,'Cara','shipped',70),(8,'Cara','shipped',90),(9,'Cara','shipped',40),(10,'Dan','pending',30),(11,'Dan','pending',20),(12,'Eli','shipped',120),(13,'Eli','shipped',130);
CREATE TABLE d1109_staff (emp_id INTEGER, name TEXT, base_salary INTEGER, bonus INTEGER);
INSERT INTO d1109_staff VALUES (1,'Noa',8000,NULL),(2,'Omer',7000,2500),(3,'Lior',9000,NULL),(4,'Maya',6500,1000),(5,'Tal',8500,500),(6,'Gil',9500,0),(7,'Shir',7000,NULL);
CREATE TABLE d1109_trips (trip_id INTEGER, driver TEXT, fare REAL, distance_km REAL);
INSERT INTO d1109_trips VALUES (1,'d1',12.5,3.1),(2,'d1',19.99,5.0),(3,'d2',20.0,6.2),(4,'d2',35.5,11.0),(5,'d3',49.99,20.3),(6,'d3',50.0,25.0),(7,'d4',72.25,40.0),(8,'d4',8.0,1.5),(9,'d1',27.0,8.8),(10,'d2',55.5,31.0);
CREATE TABLE d1109_items (item_id INTEGER, name TEXT, category TEXT, price INTEGER);
INSERT INTO d1109_items VALUES (1,'Phone Pro Max','phones',1200),(2,'Phone Mini','phones',600),(3,'Laptop PRO 14','laptops',1800),(4,'Laptop Air','laptops',1100),(5,'Earbuds Pro','audio',150),(6,'Speaker Go','audio',90),(7,'Tablet Pro 11','tablets',900),(8,'Pro Cable','accessories',20),(9,'Tablet Lite','tablets',300),(10,'Watch Pro','wearables',250),(11,'Phone Pro Max Case','accessories',120);
CREATE TABLE d1109_plays (play_id INTEGER, player TEXT, game TEXT, score INTEGER);
INSERT INTO d1109_plays VALUES (1,'a','chess',80),(2,'b','chess',60),(3,'c','chess',NULL),(4,'a','chess',70),(5,'a','ludo',95),(6,'b','ludo',99),(7,'a','quiz',40),(8,'b','quiz',50),(9,'c','quiz',45),(10,'d','quiz',30),(11,'a','dice',90),(12,'b','dice',55),(13,'c','dice',NULL),(14,'d','dice',60),(15,'a','go',77),(16,'b','go',NULL),(17,'c','go',NULL);
CREATE TABLE d1109_state_streams (state TEXT, total_streams INTEGER);
INSERT INTO d1109_state_streams VALUES ('CA',52000),('NY',51400),('TX',50800),('FL',30000),('WA',29500),('OR',29900),('NV',12000),('UT',20000);
CREATE TABLE d1109_purchases (purchase_id INTEGER, customer_id INTEGER, amount INTEGER);
INSERT INTO d1109_purchases VALUES (1,1,100),(2,1,300),(3,1,200),(4,2,500),(5,2,500),(6,3,40),(7,3,90),(8,3,90),(9,4,70),(10,5,10),(11,5,20),(12,5,30),(13,5,30);
CREATE TABLE d1109_salaries (depname TEXT, empno INTEGER, salary INTEGER);
INSERT INTO d1109_salaries VALUES ('dev',1,5200),('dev',2,4800),('dev',3,6000),('dev',4,4200),('sales',5,4500),('sales',6,4500),('sales',7,5100),('hr',8,3900),('hr',9,4100),('ops',10,3000);
CREATE TABLE d1109_tree (node INTEGER, parent INTEGER);
INSERT INTO d1109_tree VALUES (1,NULL),(2,1),(3,1),(4,2),(5,2),(6,3),(7,6),(8,6),(9,7);
CREATE TABLE d1109_appts (appt_id INTEGER, patient TEXT, appt_date TEXT, status TEXT);
INSERT INTO d1109_appts VALUES (1,'p1','2026-01-05','cancelled'),(2,'p1','2026-01-20','cancelled'),(3,'p2','2026-01-06','cancelled'),(4,'p2','2026-01-25','completed'),(5,'p3','2026-02-01','completed'),(6,'p4','2026-02-03','cancelled'),(7,'p4','2026-02-10','scheduled'),(8,'p5','2026-02-11','scheduled'),(9,'p6','2026-02-12','cancelled'),(10,'p6','2026-02-14','cancelled'),(11,'p6','2026-02-20','cancelled');
CREATE TABLE d1109_tweets (user_id INTEGER, tweet_date TEXT, tweet_count INTEGER);
INSERT INTO d1109_tweets VALUES (111,'2026-06-01',2),(111,'2026-06-02',1),(111,'2026-06-03',3),(111,'2026-06-04',4),(111,'2026-06-05',0),(254,'2026-06-01',5),(254,'2026-06-02',5),(254,'2026-06-03',2),(358,'2026-06-02',7),(358,'2026-06-03',1);
CREATE TABLE d1109_downloads (user_id INTEGER, dl_date TEXT, downloads INTEGER);
INSERT INTO d1109_downloads VALUES (1,'2026-07-01',50),(2,'2026-07-01',80),(3,'2026-07-01',80),(4,'2026-07-01',30),(5,'2026-07-01',80),(6,'2026-07-01',10),(1,'2026-07-02',20),(2,'2026-07-02',60),(3,'2026-07-02',60),(4,'2026-07-02',40),(5,'2026-07-02',40),(1,'2026-07-03',15),(2,'2026-07-03',25);
CREATE TABLE d1109_signups (signup_date TEXT, sign_ups INTEGER);
INSERT INTO d1109_signups VALUES ('2026-08-01',10),('2026-08-02',14),('2026-08-03',9),('2026-08-04',20),('2026-08-05',12),('2026-08-06',8),('2026-08-07',15),('2026-08-08',30),('2026-08-09',11),('2026-08-10',6);
CREATE TABLE d1109_spend (user_id INTEGER, spend_date TEXT, amount INTEGER);
INSERT INTO d1109_spend VALUES (1,'2026-01-03',100),(1,'2026-01-20',50),(2,'2026-01-05',150),(3,'2026-01-09',90),(3,'2026-01-10',60),(4,'2026-01-11',150),(5,'2026-01-30',20),(6,'2026-01-31',300),(1,'2026-02-02',40),(2,'2026-02-03',40),(3,'2026-02-10',70),(4,'2026-02-11',10),(2,'2026-02-12',30);
CREATE TABLE d1109_wallet (txn_id INTEGER, user_id INTEGER, txn_date TEXT, amount INTEGER);
INSERT INTO d1109_wallet VALUES (1,1,'2026-03-01',60),(2,1,'2026-03-05',-20),(3,1,'2026-03-09',50),(4,1,'2026-03-12',30),(5,2,'2026-03-02',100),(6,2,'2026-03-03',10),(7,3,'2026-03-04',40),(8,3,'2026-03-06',-10),(9,3,'2026-03-08',30),(10,4,'2026-03-01',150),(11,4,'2026-03-02',-100),(12,4,'2026-03-03',60);
-- 2026-11-10
CREATE TABLE d1110_delivery (delivery_id INTEGER, customer_id INTEGER, order_date TEXT, pref_date TEXT);
INSERT INTO d1110_delivery VALUES (1,1,'2026-03-01','2026-03-02'),(2,2,'2026-03-02','2026-03-02'),(3,1,'2026-03-11','2026-03-11'),(4,3,'2026-03-24','2026-03-26'),(5,3,'2026-03-21','2026-03-22'),(6,2,'2026-03-11','2026-03-13'),(7,4,'2026-03-12','2026-03-12'),(8,5,'2026-03-15','2026-03-15'),(9,5,'2026-03-16','2026-03-18'),(10,6,'2026-03-20','2026-03-20'),(11,6,'2026-03-22','2026-03-22');
CREATE TABLE d1110_staff (emp_id INTEGER, name TEXT, dept TEXT, hire_date TEXT, salary INTEGER);
INSERT INTO d1110_staff VALUES (1,'Dana','Sales','2022-12-31',9000),(2,'Eli','Sales','2023-01-01',7000),(3,'Noa','Data','2023-05-10',12000),(4,'Omer','Data','2024-02-01',12000),(5,'Lior','HR','2023-09-15',8000),(6,'Yael','HR','2021-03-03',15000),(7,'Tal','Support','2025-01-20',6500),(8,'Guy','Support','2024-07-07',7000),(9,'Shir','Data','2022-06-01',13000),(10,'Ran','Sales','2023-11-30',7000);
CREATE TABLE d1110_receipts (receipt_id INTEGER, store TEXT, amount INTEGER);
INSERT INTO d1110_receipts VALUES (1,'A',90),(2,'A',75),(3,'B',90),(4,'B',60),(5,'C',NULL),(6,'C',75),(7,'A',40),(8,'B',NULL);
CREATE TABLE d1110_orders (order_id INTEGER, customer_id INTEGER, total INTEGER, order_date TEXT);
INSERT INTO d1110_orders VALUES (1,1,400,'2026-01-05'),(2,1,350,'2026-03-02'),(3,1,300,'2026-06-11'),(4,2,200,'2026-02-01'),(5,2,300,'2026-04-01'),(6,2,250,'2026-05-01'),(7,3,500,'2026-01-20'),(8,3,600,'2026-02-20'),(9,3,100,'2026-03-20'),(10,3,900,'2025-12-30'),(11,4,2000,'2026-01-09'),(12,4,1500,'2026-02-09'),(13,5,400,'2026-04-04'),(14,5,400,'2026-05-05'),(15,5,200,'2026-06-06'),(16,6,500,'2026-07-01'),(17,6,300,'2026-08-01'),(18,6,200,'2026-09-01');
CREATE TABLE d1110_parcels (parcel_id INTEGER, city TEXT, weight_kg REAL);
INSERT INTO d1110_parcels VALUES (1,'Haifa',1.5),(2,'Eilat',2.0),(3,'Haifa',9.99),(4,'Tel Aviv',10.0),(5,'Eilat',25.0),(6,'Haifa',NULL),(7,'Tel Aviv',0.5),(8,'Tel Aviv',12.4),(9,'Haifa',3.3);
CREATE TABLE d1110_users (user_id INTEGER, name TEXT, signup_date TEXT);
INSERT INTO d1110_users VALUES (1,'Amit','2026-05-01'),(2,'Bar','2026-05-02'),(3,'Gal','2026-05-03'),(4,'Dor','2026-05-10'),(5,'Hila','2026-05-12');
CREATE TABLE d1110_logins (user_id INTEGER, login_date TEXT);
INSERT INTO d1110_logins VALUES (1,'2026-05-01'),(1,'2026-05-20'),(2,'2026-05-09'),(3,'2026-05-02'),(3,'2026-05-11'),(5,'2026-05-12');
CREATE TABLE d1110_calls (call_id INTEGER, caller_id INTEGER, recipient_id INTEGER, call_date TEXT);
INSERT INTO d1110_calls VALUES (1,1,10,'2026-11-01'),(2,1,10,'2026-11-02'),(3,1,11,'2026-11-03'),(4,1,12,'2026-11-07'),(5,1,13,'2026-10-31'),(6,2,10,'2026-11-01'),(7,2,11,'2026-11-02'),(8,2,12,'2026-11-05'),(9,2,13,'2026-11-07'),(10,3,10,'2026-11-01'),(11,3,10,'2026-11-02'),(12,3,10,'2026-11-03'),(13,4,20,'2026-11-04'),(14,4,21,'2026-11-05'),(15,4,22,'2026-11-06'),(16,5,30,'2026-11-03'),(17,5,31,'2026-11-08'),(18,5,32,'2026-11-08'),(19,6,40,'2026-11-02'),(20,6,41,'2026-11-04'),(21,7,50,'2026-11-01'),(22,7,51,'2026-11-02'),(23,7,52,'2026-11-03');
CREATE TABLE d1110_daily_users (user_id INTEGER, ds TEXT, country TEXT, dau_flag INTEGER);
INSERT INTO d1110_daily_users VALUES (1,'2026-08-31','FR',1),(2,'2026-08-31','FR',1),(3,'2026-08-31','FR',1),(4,'2026-08-31','FR',1),(5,'2026-08-31','FR',1),(6,'2026-08-31','FR',0),(7,'2026-08-31','US',1),(8,'2026-08-30','FR',1),(5,'2026-08-30','FR',1);
CREATE TABLE d1110_call_parts (call_id INTEGER, user_id INTEGER, call_date TEXT);
INSERT INTO d1110_call_parts VALUES (1,1,'2026-08-31'),(1,2,'2026-08-31'),(1,7,'2026-08-31'),(2,1,'2026-08-31'),(2,3,'2026-08-31'),(2,6,'2026-08-31'),(3,4,'2026-08-31'),(3,9,'2026-08-31'),(4,5,'2026-08-30'),(4,8,'2026-08-30');
CREATE TABLE d1110_reels (post_id INTEGER, creator_id INTEGER, posted_on TEXT);
INSERT INTO d1110_reels VALUES (1,1,'2024-01-05'),(2,1,'2024-03-20'),(3,1,'2024-12-31'),(4,2,'2024-06-01'),(5,2,'2025-01-10'),(6,3,'2023-12-20'),(7,3,'2024-02-01'),(8,3,'2024-02-01'),(9,4,'2024-04-10'),(10,4,'2024-04-20'),(11,4,'2025-02-02'),(12,5,'2024-01-01'),(13,5,'2024-07-01'),(14,6,'2024-03-01'),(15,6,'2024-09-01'),(16,6,'2024-05-05');
CREATE TABLE d1110_sales (sale_id INTEGER, region TEXT, amount INTEGER);
INSERT INTO d1110_sales VALUES (1,'North',500),(2,'North',700),(3,'North',700),(4,'North',300),(5,'South',900),(6,'South',900),(7,'South',900),(8,'East',400),(9,'East',650),(10,'East',520),(11,'East',650),(12,'West',200),(13,'West',350),(14,'West',NULL);
CREATE TABLE d1110_events (user_id INTEGER, event_date TEXT, event_type TEXT);
INSERT INTO d1110_events VALUES (1,'2026-10-01','reel_view'),(1,'2026-10-08','app_open'),(2,'2026-10-01','reel_view'),(2,'2026-10-03','app_open'),(3,'2026-10-01','reel_view'),(3,'2026-10-20','reel_view'),(4,'2026-10-02','reel_view'),(4,'2026-10-05','app_open'),(5,'2026-10-02','reel_view'),(5,'2026-10-12','like'),(6,'2026-10-02','reel_view'),(6,'2026-10-08','app_open'),(7,'2026-10-01','app_open'),(7,'2026-10-10','app_open'),(8,'2026-10-05','reel_view'),(8,'2026-10-05','reel_view'),(8,'2026-10-12','app_open'),(9,'2026-09-28','app_open'),(9,'2026-10-05','reel_view'),(9,'2026-10-06','app_open');
CREATE TABLE d1110_vcalls (caller_id INTEGER, recipient_id INTEGER, call_date TEXT);
INSERT INTO d1110_vcalls VALUES (1,2,'2026-09-01'),(2,3,'2026-09-02'),(3,1,'2026-09-03'),(1,2,'2026-09-04'),(2,1,'2026-09-05'),(4,5,'2026-09-01'),(5,6,'2026-09-01'),(6,4,'2026-09-02'),(4,6,'2026-09-03'),(6,5,'2026-09-03'),(5,4,'2026-09-04'),(7,8,'2026-09-01'),(8,9,'2026-09-02'),(10,11,'2026-09-01'),(11,12,'2026-09-01'),(12,13,'2026-09-02'),(13,10,'2026-09-02'),(14,14,'2026-09-03');
CREATE TABLE d1110_dau_counts (ds TEXT, active_users INTEGER);
INSERT INTO d1110_dau_counts VALUES ('2026-09-01',120),('2026-09-02',150),('2026-09-03',135),('2026-09-04',135),('2026-09-05',162),('2026-09-06',148),('2026-09-07',148),('2026-09-08',200),('2026-09-09',190);
CREATE TABLE d1110_cust_orders (order_id INTEGER, customer_id INTEGER, order_date TEXT);
INSERT INTO d1110_cust_orders VALUES (1,1,'2026-01-01'),(2,1,'2026-01-05'),(3,1,'2026-01-12'),(4,2,'2026-01-01'),(5,2,'2026-01-20'),(6,2,'2026-02-10'),(7,3,'2026-02-01'),(8,3,'2026-02-11'),(9,4,'2026-03-01'),(10,4,'2026-03-11'),(11,4,'2026-03-21'),(12,4,'2026-03-31'),(13,5,'2026-03-01'),(14,5,'2026-03-02'),(15,5,'2026-03-02'),(16,5,'2026-03-30');
CREATE TABLE d1110_funnel (user_id INTEGER, step TEXT, ts TEXT);
INSERT INTO d1110_funnel VALUES (1,'view','2026-10-10 10:00'),(1,'cart','2026-10-10 10:20'),(1,'purchase','2026-10-10 10:55'),(2,'view','2026-10-10 10:00'),(2,'cart','2026-10-10 10:30'),(2,'purchase','2026-10-10 11:00'),(3,'view','2026-10-10 10:00'),(3,'cart','2026-10-10 10:30'),(3,'purchase','2026-10-10 11:01'),(4,'purchase','2026-10-10 09:00'),(4,'view','2026-10-10 10:00'),(4,'cart','2026-10-10 10:10'),(5,'view','2026-10-10 09:00'),(5,'view','2026-10-10 12:00'),(5,'cart','2026-10-10 12:10'),(5,'purchase','2026-10-10 12:20'),(6,'view','2026-10-10 10:00'),(6,'cart','2026-10-10 10:05'),(6,'cart','2026-10-10 10:15'),(6,'purchase','2026-10-10 10:50'),(7,'view','2026-10-10 10:00'),(7,'cart','2026-10-10 10:00'),(7,'purchase','2026-10-10 10:30');

-- 2026-11-11
CREATE TABLE d1111_customers (customer_id INTEGER, name TEXT, segment TEXT);
INSERT INTO d1111_customers VALUES (1,'Dana','retail'),(2,'Omer','retail'),(3,'Noa','business'),(4,'Yuval','business'),(5,'Lior','enterprise'),(6,'Maya','retail'),(7,'Tal','enterprise');
CREATE TABLE d1111_orders (order_id INTEGER, customer_id INTEGER, order_date TEXT, amount REAL, status TEXT);
INSERT INTO d1111_orders VALUES (1,1,'2026-10-02',60,'completed'),(2,1,'2026-10-20',45,'completed'),(3,2,'2026-10-05',120,'completed'),(4,2,'2026-11-03',30,'cancelled'),(5,3,'2026-10-10',200,'completed'),(6,3,'2026-11-02',150,'completed'),(7,4,'2026-10-15',80,'completed'),(8,5,'2026-10-01',500,'completed'),(9,5,'2026-11-05',300,'completed'),(10,6,'2026-10-28',40,'completed'),(11,6,'2026-11-09',65,'completed'),(12,1,'2026-11-08',70,'completed'),(13,4,'2026-10-31',90,'cancelled'),(14,2,'2026-10-12',25,'completed');
CREATE TABLE d1111_order_items (order_id INTEGER, product TEXT, qty INTEGER);
INSERT INTO d1111_order_items VALUES (1,'A',2),(1,'B',1),(2,'C',3),(3,'A',1),(3,'D',4),(3,'B',2),(5,'E',1),(6,'A',5),(6,'C',1),(7,'B',2),(8,'F',1),(8,'A',1),(9,'D',2),(10,'C',1),(11,'B',1),(11,'E',2),(12,'A',1);
CREATE TABLE d1111_deliveries (order_id INTEGER, delivery_type TEXT, order_date TEXT, revenue REAL);
INSERT INTO d1111_deliveries VALUES (1,'standard','2026-10-19',20),(2,'express','2026-10-20',35),(3,'standard','2026-10-25',15),(4,'standard','2026-10-26',25),(5,'standard','2026-10-30',10.5),(6,'express','2026-10-31',40),(7,'standard','2026-11-01',12),(8,'standard','2026-11-09',30),(9,'standard','2026-11-11',18),(10,'express','2026-11-02',50);
CREATE TABLE d1111_reviews (review_id INTEGER, product TEXT, rating INTEGER);
INSERT INTO d1111_reviews VALUES (1,'Lamp',5),(2,'Lamp',4),(3,'Lamp',NULL),(4,'Desk',3),(5,'Desk',NULL),(6,'Chair',4),(7,'Chair',2),(8,'Chair',5),(9,'Rug',NULL),(10,'Rug',NULL),(11,'Desk',4);
CREATE TABLE d1111_members (member_id INTEGER, email TEXT);
INSERT INTO d1111_members VALUES (1,'a@gmail.com'),(2,'b@walla.co.il'),(3,'c@corp.com'),(4,'d@gmail.com'),(5,'e@gmail.com.au'),(6,'f@nana10.co.il'),(7,'g@yahoo.com'),(8,'h@GMAIL.COM'),(9,'i@mail.co.il.example.com');
CREATE TABLE d1111_fulfil (order_id INTEGER, customer_id INTEGER, order_date TEXT, status TEXT);
INSERT INTO d1111_fulfil VALUES (1,1,'2026-10-01','unfulfilled'),(2,1,'2026-10-20','unfulfilled'),(3,2,'2026-10-17','unfulfilled'),(4,2,'2026-09-20','fulfilled'),(5,3,'2026-10-16','unfulfilled'),(6,3,'2026-10-05','unfulfilled'),(7,4,'2026-10-02','fulfilled'),(8,5,'2026-10-10','unfulfilled'),(9,6,'2026-10-30','unfulfilled');
CREATE TABLE d1111_products (product_id INTEGER, name TEXT);
INSERT INTO d1111_products VALUES (1,'Kettle'),(2,'Toaster'),(3,'Blender');
CREATE TABLE d1111_sales (sale_id INTEGER, product_id INTEGER, sale_date TEXT, amount REAL);
INSERT INTO d1111_sales VALUES (1,1,'2026-09-03',100),(2,1,'2026-09-20',140),(3,1,'2026-10-05',90),(4,2,'2026-09-15',60),(5,2,'2026-10-02',80),(6,2,'2026-10-25',45),(7,2,'2026-10-30',70),(8,3,'2026-10-11',200),(9,3,'2026-10-12',50),(10,1,'2026-10-28',111),(11,3,'2026-09-09',60);
CREATE TABLE d1111_rest_deliv (delivery_id INTEGER, restaurant_id INTEGER, minutes INTEGER);
INSERT INTO d1111_rest_deliv VALUES (1,1,25),(2,1,30),(3,1,28),(4,1,27),(5,1,26),(6,1,29),(7,1,120),(8,2,40),(9,2,45),(10,2,50),(11,2,42),(12,3,15),(13,3,18),(14,3,60),(15,3,16);
CREATE TABLE d1111_regions (region_id INTEGER, region_name TEXT);
INSERT INTO d1111_regions VALUES (1,'North'),(2,'South'),(3,'Center');
CREATE TABLE d1111_sla (order_id INTEGER, region_id INTEGER, promised_ts TEXT, delivered_ts TEXT);
INSERT INTO d1111_sla VALUES (1,1,'2026-11-01 12:00','2026-11-01 12:30'),(2,1,'2026-11-02 18:00','2026-11-02 17:50'),(3,1,'2026-11-03 09:00','2026-11-03 09:00'),(4,1,'2026-11-05 14:00',NULL),(5,2,'2026-11-01 10:00','2026-11-01 11:15'),(6,2,'2026-11-06 20:00','2026-11-06 20:05'),(7,2,'2026-11-07 23:00','2026-11-08 00:10'),(8,2,'2026-11-08 10:00','2026-11-08 10:30'),(9,3,'2026-10-31 12:00','2026-10-31 13:00'),(10,3,'2026-11-04 12:00','2026-11-04 11:40'),(11,3,'2026-11-05 12:00','2026-11-05 12:20');
CREATE TABLE d1111_shopper_days (shopper_id INTEGER, day TEXT, deliveries INTEGER);
INSERT INTO d1111_shopper_days VALUES (1,'2026-11-01',4),(1,'2026-11-02',6),(1,'2026-11-03',5),(1,'2026-11-05',9),(1,'2026-11-06',3),(2,'2026-11-01',2),(2,'2026-11-04',8),(2,'2026-11-05',7);
CREATE TABLE d1111_pay (pay_id INTEGER, order_id INTEGER, pay_date TEXT, amount REAL, status TEXT);
INSERT INTO d1111_pay VALUES (1,1,'2026-10-02',60,'ok'),(2,2,'2026-10-20',45,'ok'),(3,3,'2026-10-05',120,'ok'),(4,5,'2026-10-10',200,'ok'),(5,5,'2026-10-10',20,'ok'),(6,7,'2026-10-15',80,'ok'),(7,13,'2026-10-31',90,'ok'),(8,10,'2026-10-28',40,'ok'),(9,8,'2026-10-01',500,'failed'),(10,8,'2026-10-02',500,'ok'),(11,14,'2026-10-12',25,'ok'),(12,6,'2026-11-02',150,'ok'),(13,9,'2026-11-05',300,'ok'),(14,12,'2026-11-08',70,'ok'),(15,11,'2026-11-09',65,'ok'),(16,10,'2026-10-29',15,'ok');
-- 2026-11-12
CREATE TABLE d1112_parts (part_id INTEGER, part_name TEXT, assembly_step TEXT, start_date TEXT, finish_date TEXT);
INSERT INTO d1112_parts VALUES (1,'battery pack','cell stacking','2026-10-01','2026-10-03'),(1,'battery pack','sealing','2026-10-03',NULL),(1,'battery pack','testing','2026-10-05',NULL),(2,'motor','winding','2026-10-02','2026-10-04'),(2,'motor','balancing','2026-10-04','2026-10-06'),(3,'inverter','soldering','2026-10-03',NULL),(4,'chassis','welding','2026-10-01','2026-10-02'),(4,'chassis','painting','2026-10-02',NULL),(5,'door panel','pressing','2026-10-06','2026-10-07'),(6,'seat frame','bending','2026-10-07',NULL);
CREATE TABLE d1112_item_counts (item_count INTEGER, order_occurrences INTEGER);
INSERT INTO d1112_item_counts VALUES (1,500),(2,1000),(3,800),(4,1000),(5,200),(6,1000),(7,50);
CREATE TABLE d1112_support_calls (call_id INTEGER, policy_holder_id INTEGER, call_date TEXT, call_category TEXT);
INSERT INTO d1112_support_calls VALUES (1,101,'2026-09-01','billing'),(2,101,'2026-09-03','claims'),(3,101,'2026-09-10',NULL),(4,101,'2026-09-12','billing'),(5,102,'2026-09-02','claims'),(6,102,'2026-09-05','claims'),(7,102,'2026-09-20','billing'),(8,103,'2026-09-04','billing'),(9,103,'2026-09-06',NULL),(10,104,'2026-09-07','coverage'),(11,104,'2026-09-08','coverage'),(12,104,'2026-09-30','claims'),(13,105,'2026-09-09','billing'),(14,106,'2026-09-11',NULL),(15,106,'2026-09-13',NULL),(16,106,'2026-09-14','billing'),(17,106,'2026-09-15','claims'),(18,101,'2026-09-25','claims');
CREATE TABLE d1112_tasks (task_id INTEGER, project_id INTEGER, assignee_id INTEGER, created_date TEXT, completed_date TEXT);
INSERT INTO d1112_tasks VALUES (1,1,10,'2026-07-01','2026-07-05'),(2,1,11,'2026-07-03','2026-07-04'),(3,2,10,'2026-07-10','2026-08-02'),(4,2,12,'2026-08-01','2026-08-03'),(5,1,11,'2026-08-05',NULL),(6,3,12,'2026-08-10','2026-08-20'),(7,3,10,'2026-09-01','2026-09-02'),(8,1,12,'2026-09-02','2026-09-30'),(9,2,11,'2026-09-15',NULL),(10,3,11,'2026-09-20','2026-10-01'),(11,1,10,'2026-10-02','2026-10-09');
CREATE TABLE d1112_deliveries (delivery_id INTEGER, courier_id INTEGER, delivered_date TEXT, rating INTEGER, minutes INTEGER);
INSERT INTO d1112_deliveries VALUES (1,1,'2026-10-01',5,22),(2,1,'2026-10-02',4,30),(3,1,'2026-10-03',NULL,25),(4,2,'2026-10-01',3,41),(5,2,'2026-10-02',NULL,38),(6,3,'2026-10-02',5,19),(7,3,'2026-10-03',5,21),(8,3,'2026-10-04',4,18),(9,3,'2026-10-05',NULL,20),(10,2,'2026-10-06',4,35),(11,4,'2026-10-06',2,50),(12,4,'2026-10-07',3,47),(13,1,'2026-10-08',4,27),(14,2,'2026-10-09',NULL,33);
CREATE TABLE d1112_transfers (transfer_id INTEGER, payer_id INTEGER, recipient_id INTEGER, amount REAL, tx_date TEXT);
INSERT INTO d1112_transfers VALUES (1,1,2,50,'2026-10-01'),(2,2,1,20,'2026-10-02'),(3,1,2,30,'2026-10-03'),(4,3,4,10,'2026-10-03'),(5,4,3,15,'2026-10-04'),(6,4,3,15,'2026-10-05'),(7,5,6,40,'2026-10-05'),(8,6,7,25,'2026-10-06'),(9,7,6,5,'2026-10-07'),(10,2,3,60,'2026-10-08'),(11,8,9,12,'2026-10-09'),(12,9,8,12,'2026-10-10'),(13,5,6,10,'2026-10-11'),(14,3,5,8,'2026-10-12');
CREATE TABLE d1112_phones (user_id INTEGER, country TEXT);
INSERT INTO d1112_phones VALUES (1,'IL'),(2,'IL'),(3,'US'),(4,'US'),(5,'DE'),(6,'DE'),(7,'IL'),(8,'US');
CREATE TABLE d1112_pcalls (call_id INTEGER, caller_id INTEGER, receiver_id INTEGER, duration INTEGER);
INSERT INTO d1112_pcalls VALUES (1,1,2,60),(2,1,3,120),(3,3,4,30),(4,5,1,200),(5,5,6,15),(6,7,8,90),(7,2,7,45),(8,4,3,10),(9,8,3,300),(10,6,2,75),(11,3,5,20),(12,1,7,5);
CREATE TABLE d1112_visa_tx (txn_id INTEGER, merchant_id INTEGER, txn_date TEXT, amount REAL);
INSERT INTO d1112_visa_tx VALUES (1,1,'2026-10-01',100),(2,1,'2026-10-01',50),(3,1,'2026-10-02',200),(4,1,'2026-10-04',30),(5,1,'2026-10-04',70),(6,1,'2026-10-04',100),(7,2,'2026-10-01',500),(8,2,'2026-10-03',100),(9,2,'2026-10-03',100),(10,3,'2026-10-05',40),(11,4,'2026-10-02',25),(12,4,'2026-10-02',35),(13,4,'2026-10-03',60),(14,4,'2026-10-06',10);
CREATE TABLE d1112_accounts (account_id INTEGER, name TEXT, plan TEXT);
INSERT INTO d1112_accounts VALUES (1,'Acme','pro'),(2,'Bolt','free'),(3,'Cirrus','pro'),(4,'Delta','team'),(5,'Echo','team'),(6,'Flux','free');
CREATE TABLE d1112_usage (account_id INTEGER, usage_date TEXT, units INTEGER);
INSERT INTO d1112_usage VALUES (1,'2026-10-03',5),(1,'2026-11-02',7),(2,'2026-10-15',3),(2,'2026-10-16',2),(3,'2026-10-31',9),(3,'2026-09-10',2),(4,'2026-10-12',4),(4,'2026-10-20',1),(5,'2026-11-01',8),(5,'2026-09-05',3),(6,'2026-10-05',2),(6,'2026-12-01',6);
CREATE TABLE d1112_cards (card_name TEXT, issue_month INTEGER, issue_year INTEGER, issued_amount INTEGER);
INSERT INTO d1112_cards VALUES ('Gold',12,2025,3000),('Student',1,2026,700),('Gold',11,2025,1200),('Platinum',2,2026,2200),('Gold',1,2026,2500),('Platinum',12,2025,900),('Travel',3,2026,4000),('Student',3,2026,1500),('Platinum',1,2026,1800),('Travel',2,2026,5000),('Student',2,2026,900);
CREATE TABLE d1112_user_log (log_id INTEGER, user_id INTEGER, log_date TEXT);
INSERT INTO d1112_user_log VALUES (1,1,'2026-10-04'),(2,1,'2026-10-05'),(3,1,'2026-10-06'),(4,1,'2026-10-11'),(5,2,'2026-10-05'),(6,2,'2026-10-07'),(7,2,'2026-10-08'),(8,3,'2026-10-09'),(9,2,'2026-10-12'),(10,2,'2026-10-13'),(11,2,'2026-10-14'),(12,2,'2026-10-18'),(13,1,'2026-10-12'),(14,1,'2026-10-15'),(15,3,'2026-10-16'),(16,3,'2026-10-17'),(17,3,'2026-10-19'),(18,3,'2026-10-20'),(19,3,'2026-10-21'),(20,1,'2026-10-19'),(21,2,'2026-10-20');
CREATE TABLE d1112_mkt_campaigns (campaign_id INTEGER, channel TEXT, spend REAL);
INSERT INTO d1112_mkt_campaigns VALUES (1,'search',1000),(2,'search',500),(3,'social',800),(4,'social',1200),(5,'video',600),(6,'video',400);
CREATE TABLE d1112_mkt_events (event_id INTEGER, user_id INTEGER, campaign_id INTEGER, event_type TEXT, event_date TEXT, revenue REAL);
INSERT INTO d1112_mkt_events VALUES (1,1,1,'install','2026-10-01',0),(2,1,1,'purchase','2026-10-03',700),(3,2,1,'install','2026-10-02',0),(4,2,1,'purchase','2026-10-05',600),(5,3,2,'install','2026-10-02',0),(6,3,2,'purchase','2026-10-06',650),(7,4,3,'install','2026-10-03',0),(8,4,3,'purchase','2026-10-04',800),(9,5,4,'install','2026-10-03',0),(10,5,4,'purchase','2026-10-07',900),(11,6,4,'purchase','2026-10-08',600),(12,7,5,'install','2026-10-04',0),(13,7,5,'purchase','2026-10-09',300),(14,8,6,'install','2026-10-05',0);
CREATE TABLE d1112_funnel_steps (step_name TEXT, step_order INTEGER);
INSERT INTO d1112_funnel_steps VALUES ('visit',1),('signup',2),('verify',3),('purchase',4);
CREATE TABLE d1112_funnel (user_id INTEGER, step_name TEXT, step_date TEXT);
INSERT INTO d1112_funnel VALUES (1,'visit','2026-10-01'),(1,'signup','2026-10-01'),(1,'verify','2026-10-02'),(1,'purchase','2026-10-03'),(2,'visit','2026-10-01'),(2,'signup','2026-10-02'),(2,'verify','2026-10-04'),(3,'visit','2026-10-02'),(3,'signup','2026-10-02'),(4,'visit','2026-10-03'),(5,'visit','2026-10-03'),(5,'visit','2026-10-04'),(5,'signup','2026-10-04'),(5,'verify','2026-10-05'),(5,'purchase','2026-10-05'),(6,'visit','2026-10-04'),(6,'verify','2026-10-06'),(7,'visit','2026-10-05'),(7,'signup','2026-10-05'),(7,'purchase','2026-10-07'),(8,'visit','2026-10-06'),(8,'signup','2026-10-06'),(8,'verify','2026-10-07'),(9,'signup','2026-10-06'),(9,'verify','2026-10-07'),(10,'visit','2026-10-07'),(10,'signup','2026-10-07'),(10,'verify','2026-10-08'),(10,'purchase','2026-10-09');
CREATE TABLE d1112_ads (ad_id INTEGER, advertiser TEXT);
INSERT INTO d1112_ads VALUES (1,'Acme'),(2,'Acme'),(3,'Acme'),(4,'Bolt'),(5,'Bolt'),(6,'Bolt'),(7,'Bolt');
CREATE TABLE d1112_ad_impr (ad_id INTEGER, impr_date TEXT, impressions INTEGER);
INSERT INTO d1112_ad_impr VALUES (1,'2026-10-01',1000),(1,'2026-10-02',500),(2,'2026-10-01',800),(2,'2026-10-02',700),(3,'2026-10-01',2000),(3,'2026-10-02',1000),(4,'2026-10-01',500),(4,'2026-10-02',500),(5,'2026-10-01',1200),(5,'2026-10-02',300),(6,'2026-10-01',900),(6,'2026-10-02',100),(7,'2026-10-01',1000),(7,'2026-10-02',1000);
CREATE TABLE d1112_ad_orders (order_id INTEGER, ad_id INTEGER, amount REAL);
INSERT INTO d1112_ad_orders VALUES (1,1,20),(2,1,35),(3,1,10),(4,1,50),(5,1,15),(6,1,25),(7,2,30),(8,2,30),(9,2,45),(10,2,12),(11,2,18),(12,2,22),(13,2,40),(14,2,9),(15,2,60),(16,3,70),(17,3,25),(18,3,15),(19,4,20),(20,4,40),(21,4,35),(22,4,10),(23,4,55),(24,6,10),(25,6,20),(26,6,30),(27,6,40),(28,6,50),(29,6,60),(30,6,70),(31,6,80),(32,7,15),(33,7,25),(34,7,35),(35,7,45),(36,7,55),(37,7,65);
CREATE TABLE d1112_ledger (tx_id INTEGER, account_id INTEGER, tx_date TEXT, amount REAL);
INSERT INTO d1112_ledger VALUES (1,1,'2026-10-01',100),(2,1,'2026-10-02',-60),(3,1,'2026-10-02',-50),(4,1,'2026-10-05',100),(5,2,'2026-10-01',300),(6,2,'2026-10-04',-120),(7,2,'2026-10-06',-100),(8,3,'2026-10-03',-20),(9,3,'2026-10-04',150),(10,4,'2026-10-02',50),(11,4,'2026-10-03',-50),(12,4,'2026-10-07',10),(13,4,'2026-10-09',-30);
-- 2026-11-13
CREATE TABLE d1113_gpu_temps (reading_id INTEGER, gpu_model TEXT, node TEXT, temp_c REAL, read_at TEXT);
INSERT INTO d1113_gpu_temps VALUES (1,'A100','n1',61.5,'2026-10-01 08:00'),(2,'A100','n1',67.0,'2026-10-01 09:00'),(3,'A100','n2',NULL,'2026-10-01 09:00'),(4,'A100','n3',72.5,'2026-10-01 10:00'),(5,'H100','n4',70.0,'2026-10-01 08:00'),(6,'H100','n4',78.0,'2026-10-01 09:00'),(7,'H100','n5',75.0,'2026-10-01 10:00'),(8,'L40','n6',55.0,'2026-10-01 08:00'),(9,'L40','n6',NULL,'2026-10-01 09:00'),(10,'T4','n7',48.25,'2026-10-01 08:00'),(11,'T4','n7',51.0,'2026-10-01 09:00'),(12,'T4','n8',49.5,'2026-10-01 10:00'),(13,'H100','n5',81.0,'2026-10-01 11:00');
CREATE TABLE d1113_trades (trade_id INTEGER, client_segment TEXT, trade_date TEXT, amount REAL);
INSERT INTO d1113_trades VALUES (1,'Retail','2026-09-03',1000),(2,'Retail','2026-09-20',2500),(3,'Corporate','2026-09-05',40000),(4,'Institutional','2026-09-11',120000),(5,'Institutional','2026-09-29',80000),(6,'Retail','2026-10-02',1800),(7,'Retail','2026-10-14',2200),(8,'Retail','2026-10-30',900),(9,'Corporate','2026-10-08',35000),(10,'Corporate','2026-10-21',55000),(11,'Institutional','2026-10-17',95000),(12,'Corporate','2026-09-30',25000);
CREATE TABLE d1113_hotel_bookings (booking_id INTEGER, customer_country TEXT, room_type TEXT, booked_on TEXT, nights INTEGER);
INSERT INTO d1113_hotel_bookings VALUES (1,'USA','Double','2026-09-02',2),(2,'USA','Double','2026-09-15',1),(3,'UK','Suite','2026-09-18',3),(4,'France','Double','2026-09-20',2),(5,'UK','Single','2026-09-25',1),(6,'USA','Suite','2026-10-01',4),(7,'UK','Suite','2026-10-05',2),(8,'USA','Suite','2026-10-12',1),(9,'Germany','Single','2026-10-13',2),(10,'UK','Double','2026-10-20',3),(11,'USA','Single','2026-10-22',1),(12,'UK','Suite','2026-10-28',2),(13,'USA','Double','2026-10-30',2),(14,'UK','Single','2026-09-30',1);
CREATE TABLE d1113_gpu_reviews (review_id INTEGER, product_id INTEGER, stars INTEGER, submit_date TEXT);
INSERT INTO d1113_gpu_reviews VALUES (1,101,5,'2026-08-03'),(2,101,4,'2026-08-19'),(3,101,NULL,'2026-08-20'),(4,102,3,'2026-08-11'),(5,101,2,'2026-09-02'),(6,102,4,'2026-09-14'),(7,102,5,'2026-09-30'),(8,103,5,'2026-09-05'),(9,103,4,'2026-10-01'),(10,101,3,'2026-10-09'),(11,102,2,'2026-10-12'),(12,103,NULL,'2026-10-13');
CREATE TABLE d1113_visits (visit_id INTEGER, patient_id INTEGER, clinic TEXT, visit_date TEXT, fee REAL, insurance TEXT);
INSERT INTO d1113_visits VALUES (1,1,'North','2026-10-01',200,NULL),(2,2,'North','2026-10-02',150,'Clalit'),(3,3,'North','2026-10-04',300,NULL),(4,4,'South','2026-10-02',120,NULL),(5,5,'South','2026-10-03',180,'Maccabi'),(6,6,'East','2026-10-05',250,NULL),(7,1,'East','2026-10-06',90,NULL),(8,7,'East','2026-10-07',400,NULL),(9,8,'West','2026-10-08',110,'Meuhedet'),(10,9,'West','2026-10-09',60,NULL),(11,2,'North','2026-10-10',75,NULL),(12,3,'South','2026-10-11',100,'Clalit');
CREATE TABLE d1113_hotels (hotel_id INTEGER, city TEXT);
INSERT INTO d1113_hotels VALUES (1,'Paris'),(2,'Paris'),(3,'Rome'),(4,'Rome'),(5,'Oslo');
CREATE TABLE d1113_hotel_reviews (review_id INTEGER, hotel_id INTEGER, review_date TEXT, score INTEGER);
INSERT INTO d1113_hotel_reviews VALUES (1,1,'2026-09-02',8),(2,2,'2026-09-10',9),(3,3,'2026-09-12',7),(4,4,'2026-09-14',8),(5,5,'2026-09-20',9),(6,5,'2026-09-25',8),(7,1,'2026-10-03',6),(8,2,'2026-10-05',8),(9,3,'2026-10-08',9),(10,4,'2026-10-09',9),(11,5,'2026-10-15',7),(12,3,'2026-10-20',8),(13,1,'2026-10-22',7);
CREATE TABLE d1113_bk_hotels (hotel_id INTEGER, name TEXT, stars INTEGER);
INSERT INTO d1113_bk_hotels VALUES (1,'Grand',5),(2,'Plaza',5),(3,'Budget Inn',3),(4,'Harbor',4),(5,'Royal',5);
CREATE TABLE d1113_bk_bookings (booking_id INTEGER, user_id INTEGER, hotel_id INTEGER, booked_on TEXT);
INSERT INTO d1113_bk_bookings VALUES (1,10,1,'2026-09-03'),(2,10,2,'2026-09-17'),(3,10,5,'2026-10-02'),(4,11,1,'2026-09-04'),(5,11,3,'2026-09-06'),(6,11,3,'2026-09-08'),(7,12,1,'2026-10-01'),(8,12,2,'2026-10-12'),(9,12,5,'2026-10-20'),(10,12,4,'2026-10-21'),(11,13,5,'2026-09-30'),(12,13,5,'2026-10-01'),(13,14,2,'2026-10-05'),(14,14,2,'2026-10-06'),(15,14,1,'2026-10-07'),(16,14,1,'2026-09-28');
CREATE TABLE d1113_book_sales (sale_id INTEGER, city TEXT, asin TEXT, sale_date TEXT, units INTEGER, unit_price REAL);
INSERT INTO d1113_book_sales VALUES (1,'Haifa','B001','2026-09-05',10,10),(2,'Haifa','B002','2026-09-06',5,20),(3,'Haifa','B003','2026-09-12',4,25),(4,'Haifa','B004','2026-10-01',20,5),(5,'Haifa','B005','2026-10-02',2,12),(6,'Haifa','B001','2026-08-10',50,10),(7,'Eilat','B002','2026-09-03',7,20),(8,'Eilat','B006','2026-09-10',3,30),(9,'Eilat','B007','2026-10-04',14,10),(10,'Eilat','B007','2026-10-05',1,10),(11,'Eilat','B008','2026-10-09',9,8),(12,'Eilat','B002','2026-07-01',99,20),(13,'Safed','B009','2026-10-10',6,15),(14,'Safed','B010','2026-10-11',3,30);
CREATE TABLE d1113_cx_msgs (msg_id INTEGER, user_id INTEGER, sent_at TEXT);
INSERT INTO d1113_cx_msgs VALUES (1,1,'2026-10-01 09:00:00'),(2,1,'2026-10-01 12:00:00'),(3,2,'2026-10-01 10:30:00'),(4,3,'2026-10-02 08:00:00'),(5,4,'2026-10-02 14:00:00'),(6,4,'2026-10-03 09:00:00');
CREATE TABLE d1113_cx_actions (action_id INTEGER, user_id INTEGER, action_at TEXT, action_type TEXT);
INSERT INTO d1113_cx_actions VALUES (1,1,'2026-10-01 08:45:00','login'),(2,1,'2026-10-01 09:20:00','click'),(3,1,'2026-10-01 09:05:00','click'),(4,2,'2026-10-01 10:30:00','login'),(5,2,'2026-10-01 11:45:00','click'),(6,3,'2026-10-02 07:00:00','login'),(7,4,'2026-10-03 09:30:00','click'),(8,4,'2026-10-02 13:00:00','login'),(9,5,'2026-10-02 10:00:00','click');
CREATE TABLE d1113_staff (emp_id INTEGER, name TEXT, dept TEXT);
INSERT INTO d1113_staff VALUES (1,'Dana','Ops'),(2,'Eli','Ops'),(3,'Gal','Ops'),(4,'Hila','Sales'),(5,'Ido','Sales'),(6,'Lior','Legal'),(7,'Maya','Legal'),(8,'Noa','Legal'),(9,'Omer','Legal');
CREATE TABLE d1113_trainings (emp_id INTEGER, course TEXT, completed_on TEXT);
INSERT INTO d1113_trainings VALUES (1,'Safety','2026-03-10'),(1,'Excel','2026-05-01'),(2,'Safety','2025-12-31'),(3,'Safety','2026-01-01'),(4,'Negotiation','2026-06-15'),(4,'CRM','2026-07-01'),(5,'CRM','2025-11-20'),(6,'Compliance','2026-02-02'),(7,'Compliance','2026-02-02'),(8,'Compliance','2025-02-02'),(8,'Ethics',NULL);
CREATE TABLE d1113_seller_orders (order_id INTEGER, seller_id INTEGER, order_ts TEXT, amount REAL, status TEXT);
INSERT INTO d1113_seller_orders VALUES (1,1,'2026-10-01 09:00',100,'completed'),(2,1,'2026-10-01 18:30',50,'completed'),(3,1,'2026-10-03 11:00',200,'completed'),(4,1,'2026-10-04 12:00',999,'cancelled'),(5,1,'2026-10-08 10:00',30,'completed'),(6,1,'2026-10-10 23:30',70,'completed'),(7,1,'2026-10-12 07:00',40,'completed'),(8,2,'2026-10-02 10:00',500,'cancelled'),(9,2,'2026-10-03 10:00',60,'completed'),(10,2,'2026-10-07 15:00',80,'completed'),(11,2,'2026-10-07 16:00',20,'completed'),(12,2,'2026-10-11 09:00',10,'completed');
CREATE TABLE d1113_ps_users (user_id INTEGER, signup_date TEXT);
INSERT INTO d1113_ps_users VALUES (1,'2026-08-05'),(2,'2026-08-20'),(3,'2026-08-28'),(4,'2026-09-02'),(5,'2026-09-15'),(6,'2026-09-30');
CREATE TABLE d1113_ps_sessions (session_id INTEGER, user_id INTEGER, platform TEXT, session_date TEXT);
INSERT INTO d1113_ps_sessions VALUES (1,1,'PS5','2026-08-06'),(2,1,'PS4','2026-08-07'),(3,2,'PS5','2026-08-21'),(4,1,'PS5','2026-09-03'),(5,1,'PS5','2026-09-10'),(6,3,'PS4','2026-09-12'),(7,4,'PS5','2026-09-05'),(8,4,'PS5','2026-10-01'),(9,5,'PS4','2026-09-16'),(10,5,'PS5','2026-10-04'),(11,6,'PS5','2026-10-02'),(12,2,'PS5','2026-10-05'),(13,6,'PS4','2026-10-09');
CREATE TABLE d1113_ps_purchases (purchase_id INTEGER, user_id INTEGER, purchase_date TEXT, status TEXT, amount REAL);
INSERT INTO d1113_ps_purchases VALUES (1,1,'2026-08-06','completed',60),(2,1,'2026-09-10','completed',40),(3,1,'2026-09-11','refunded',70),(4,2,'2026-10-05','completed',30),(5,3,'2026-10-20','completed',25),(6,4,'2026-09-05','completed',70),(7,5,'2026-10-04','pending',55),(8,5,'2026-10-04','completed',45),(9,6,'2026-10-09','completed',20),(10,4,'2026-10-01','completed',15);
CREATE TABLE d1113_companies (company_id INTEGER, signup_date TEXT, termination_date TEXT);
INSERT INTO d1113_companies VALUES (1,'2026-06-01',NULL),(2,'2026-06-10','2026-06-20'),(3,'2026-06-15','2026-07-15'),(4,'2026-06-20','2026-07-21'),(5,'2026-06-30','2026-07-10'),(6,'2026-07-01','2026-07-30'),(7,'2026-07-05',NULL),(8,'2026-07-12','2026-08-11'),(9,'2026-07-25','2026-09-20'),(10,'2026-07-31','2026-09-01');
CREATE TABLE d1113_mrr (customer_id INTEGER, month TEXT, mrr REAL);
INSERT INTO d1113_mrr VALUES (1,'2026-01',100),(1,'2026-02',100),(1,'2026-03',150),(1,'2026-04',150),(2,'2026-01',50),(2,'2026-02',50),(2,'2026-04',60),(3,'2026-01',200),(3,'2026-02',0),(4,'2026-02',80),(4,'2026-03',80),(4,'2026-04',120),(5,'2026-02',40),(5,'2026-03',0),(5,'2026-04',40),(6,'2026-03',90),(6,'2026-04',90);
CREATE TABLE d1113_online_days (driver_id INTEGER, day TEXT);
INSERT INTO d1113_online_days VALUES (1,'2026-10-01'),(1,'2026-10-02'),(1,'2026-10-03'),(1,'2026-10-04'),(1,'2026-10-07'),(1,'2026-10-08'),(1,'2026-10-12'),(1,'2026-10-13'),(1,'2026-10-14'),(2,'2026-10-02'),(2,'2026-10-04'),(2,'2026-10-06'),(2,'2026-09-29'),(2,'2026-09-30'),(2,'2026-10-01'),(3,'2026-10-30'),(3,'2026-10-31'),(3,'2026-11-01'),(3,'2026-11-02'),(3,'2026-11-02'),(3,'2026-11-10');
-- 2026-11-14
CREATE TABLE d1114_jobs (job_id INTEGER, company_id INTEGER, title TEXT, description TEXT);
INSERT INTO d1114_jobs VALUES (1,10,'Data Analyst','Analyze data'),(2,10,'Data Analyst','Analyze data'),(3,10,'Data Analyst','Analyze data'),(4,10,'BI Developer','Build dashboards'),(5,11,'BI Developer','Build dashboards'),(6,11,'BI Developer','Build dashboards'),(7,11,'Data Analyst','Analyze data'),(8,12,'Data Engineer','Build pipelines'),(9,12,'Data Engineer','Build ETL'),(10,13,'Data Engineer','Build pipelines'),(11,13,'Data Engineer','Build pipelines'),(12,12,'Data Engineer','Build pipelines'),(13,12,'Data Engineer','Build pipelines');
CREATE TABLE d1114_emp (emp_id INTEGER, name TEXT, salary INTEGER, months INTEGER);
INSERT INTO d1114_emp VALUES (1,'Ann',2500,8),(2,'Bob',2000,5),(3,'Cy',3000,10),(4,'Dina',2001,9),(5,'Eli',1500,3),(6,'Fay',4000,2),(7,'Gil',2500,10);
CREATE TABLE d1114_card_tx (tx_id INTEGER, card_id INTEGER, tx_ts TEXT, amount REAL);
INSERT INTO d1114_card_tx VALUES (1,101,'2026-10-01 08:00:00',20),(2,101,'2026-10-05 12:00:00',35),(3,101,'2026-10-09 19:30:00',12),(4,101,'2026-10-14 10:10:00',90),(5,101,'2026-10-20 21:00:00',40),(6,102,'2026-10-02 09:00:00',15),(7,102,'2026-10-03 09:05:00',22),(8,102,'2026-10-18 13:00:00',60),(9,102,'2026-10-19 14:00:00',8),(10,102,'2026-10-25 16:45:00',75),(11,103,'2026-10-07 11:00:00',30),(12,103,'2026-10-08 11:00:00',45),(13,103,'2026-10-31 23:59:59',10),(14,104,'2026-09-29 10:00:00',50),(15,104,'2026-09-30 23:59:59',25),(16,104,'2026-10-12 10:00:00',70),(17,104,'2026-11-01 00:00:00',33),(18,105,'2026-10-15 10:00:00',5),(19,105,'2026-10-16 10:00:00',6),(20,105,'2026-10-17 10:00:00',7),(21,105,'2026-10-18 10:00:00',8);
CREATE TABLE d1114_accounts (user_id INTEGER, plan TEXT, status TEXT, last_upload_at TEXT);
INSERT INTO d1114_accounts VALUES (1,'plus','active','2026-10-20'),(2,'free','active','2026-10-22'),(3,'business','active','2026-09-30'),(4,'business','active','2026-10-01'),(5,'plus','suspended','2026-10-15'),(6,'plus','active',NULL),(7,'business','closed','2026-10-10'),(8,'free','active',NULL),(9,'plus','active','2026-11-02');
CREATE TABLE d1114_labs (test_id INTEGER, patient_id INTEGER, test_name TEXT, result REAL);
INSERT INTO d1114_labs VALUES (1,1,'Glucose',65),(2,2,'Glucose',70),(3,3,'Glucose',99.9),(4,4,'Glucose',100),(5,5,'Glucose',140),(6,6,'Glucose',NULL),(7,7,'Glucose',85),(8,1,'Cholesterol',210),(9,2,'Cholesterol',NULL),(10,8,'Glucose',69.9),(11,9,'Glucose',NULL),(12,3,'Cholesterol',150);
CREATE TABLE d1114_job_activity (activity_id INTEGER, job_id INTEGER, candidate_id INTEGER, activity_type TEXT);
INSERT INTO d1114_job_activity VALUES (1,1,1,'view'),(2,2,1,'view'),(3,1,1,'apply'),(4,1,2,'view'),(5,1,2,'view'),(6,1,2,'apply'),(7,1,3,'apply'),(8,2,3,'apply'),(9,2,4,'view'),(10,2,4,'apply'),(11,3,5,'view'),(12,3,6,'apply'),(13,1,7,'view'),(14,3,7,'apply');
CREATE TABLE d1114_touches (touch_id INTEGER, company_id INTEGER, touched_at TEXT, channel TEXT, campaign TEXT);
INSERT INTO d1114_touches VALUES (1,1,'2026-08-03 09:00:00','email','welcome'),(2,1,'2026-08-20 10:00:00','ads','brand'),(3,1,'2026-09-02 12:00:00','email','promo'),(4,1,'2026-09-10 08:00:00','ads','brand'),(5,2,'2026-08-15 11:00:00','webinar','q3'),(6,2,'2026-09-15 11:00:00','email','promo'),(7,2,'2026-09-15 11:00:00','ads','brand'),(8,3,'2026-08-30 23:30:00','email','welcome'),(9,3,'2026-09-01 00:15:00','email','promo'),(10,3,'2026-10-01 10:00:00','ads','brand'),(11,4,'2026-09-25 09:00:00','ads','brand'),(12,5,'2026-10-05 08:00:00','email','promo'),(13,5,'2026-10-01 09:00:00','ads','brand'),(14,3,'2026-09-12 10:00:00','email','promo');
CREATE TABLE d1114_conversions (company_id INTEGER, converted_at TEXT);
INSERT INTO d1114_conversions VALUES (1,'2026-09-05 15:00:00'),(2,'2026-09-15 11:00:00'),(4,'2026-09-20 10:00:00'),(5,'2026-10-05 18:00:00');
CREATE TABLE d1114_logins (user_id INTEGER, login_date TEXT);
INSERT INTO d1114_logins VALUES (1,'2026-01-05'),(1,'2026-01-20'),(1,'2026-01-20'),(1,'2026-03-10'),(1,'2026-03-15'),(1,'2026-05-20'),(2,'2026-02-01'),(2,'2026-03-03'),(2,'2026-04-02'),(3,'2026-01-10'),(3,'2026-03-12'),(4,'2026-02-14'),(5,'2026-05-01'),(5,'2026-05-02'),(5,'2026-05-03'),(6,'2026-01-01'),(6,'2026-02-01');
CREATE TABLE d1114_members (member_id INTEGER, enrolled_on TEXT);
INSERT INTO d1114_members VALUES (1,'2026-10-01'),(2,'2026-10-01'),(3,'2026-10-01'),(4,'2026-10-01'),(5,'2026-10-01'),(6,'2026-10-02'),(7,'2026-10-02'),(8,'2026-10-02');
CREATE TABLE d1114_member_activity (member_id INTEGER, activity_date TEXT);
INSERT INTO d1114_member_activity VALUES (1,'2026-10-01'),(1,'2026-10-03'),(2,'2026-10-01'),(2,'2026-10-01'),(3,'2026-10-08'),(3,'2026-10-12'),(4,'2026-10-09'),(5,'2026-09-28'),(6,'2026-10-02'),(6,'2026-10-04'),(6,'2026-10-04'),(7,'2026-10-09'),(7,'2026-10-10'),(8,'2026-10-12');
CREATE TABLE d1114_hackers (hacker_id INTEGER, name TEXT);
INSERT INTO d1114_hackers VALUES (1,'Ann'),(2,'Bob'),(3,'Cy'),(4,'Dov'),(5,'Eve');
CREATE TABLE d1114_subs (sub_id INTEGER, hacker_id INTEGER, challenge_id INTEGER, score INTEGER);
INSERT INTO d1114_subs VALUES (1,1,1,20),(2,1,1,50),(3,1,1,30),(4,1,2,40),(5,2,1,50),(6,2,2,0),(7,3,1,0),(8,3,3,0),(9,4,1,30),(10,4,1,50),(11,4,3,40);
CREATE TABLE d1114_crm (contact_id INTEGER, touch_date TEXT, touch_type TEXT);
INSERT INTO d1114_crm VALUES (1,'2026-10-06','email'),(1,'2026-10-14','trial_request'),(1,'2026-10-22','webinar'),(2,'2026-10-06','email'),(2,'2026-10-13','email'),(2,'2026-10-20','email'),(2,'2026-10-27','email'),(3,'2026-10-05','trial_request'),(3,'2026-10-07','email'),(3,'2026-10-09','email'),(3,'2026-10-19','webinar'),(4,'2026-10-01','email'),(4,'2026-10-08','email'),(4,'2026-10-17','trial_request'),(5,'2026-10-05','trial_request'),(5,'2026-10-12','email'),(5,'2026-10-26','email'),(6,'2026-12-30','trial_request'),(6,'2027-01-05','email'),(6,'2027-01-12','webinar');
CREATE TABLE d1114_purchases (purchase_id INTEGER, user_id INTEGER, purchase_date TEXT, amount REAL);
INSERT INTO d1114_purchases VALUES (1,1,'2026-10-05',50),(2,1,'2026-10-07',30),(3,1,'2026-10-13',20),(4,1,'2026-10-30',100),(5,2,'2026-10-06',40),(6,2,'2026-10-20',60),(7,3,'2026-10-14',25);
CREATE TABLE d1114_events (event_id INTEGER, user_id INTEGER, event_ts TEXT);
INSERT INTO d1114_events VALUES (1,1,'2026-10-01 09:00:00'),(2,1,'2026-10-01 09:10:00'),(3,1,'2026-10-01 09:35:00'),(4,1,'2026-10-01 10:20:00'),(5,1,'2026-10-01 10:25:00'),(6,2,'2026-10-01 23:50:00'),(7,2,'2026-10-02 00:10:00'),(8,2,'2026-10-02 00:40:00'),(9,2,'2026-10-02 01:20:00'),(10,3,'2026-10-02 12:00:00');
CREATE TABLE d1114_sub_months (customer_id INTEGER, month TEXT);
INSERT INTO d1114_sub_months VALUES (1,'2026-01'),(1,'2026-02'),(1,'2026-03'),(1,'2026-04'),(1,'2026-05'),(1,'2026-06'),(2,'2026-01'),(2,'2026-02'),(2,'2026-03'),(3,'2026-01'),(3,'2026-02'),(3,'2026-04'),(3,'2026-05'),(4,'2026-02'),(4,'2026-03'),(4,'2026-04'),(4,'2026-05'),(4,'2026-06'),(5,'2026-03'),(5,'2026-04'),(6,'2026-01'),(6,'2026-02'),(7,'2026-04'),(7,'2026-05'),(7,'2026-06'),(8,'2026-05'),(8,'2026-06');
-- 2026-11-15
CREATE TABLE d1115_movies (id INTEGER, title TEXT, description TEXT, rating REAL);
INSERT INTO d1115_movies VALUES (1,'Nova Run','action',8.9),(2,'Quiet Harbor','boring',9.1),(3,'Dust Signal','sci-fi',7.6),(4,'Paper Moons','drama',8.2),(5,'The Long Wait','boring',6),(6,'Glass Orbit','thriller',9.4),(7,'Red Canyon','western',7.6),(8,'Salt Road','not boring at all',8),(9,'Echo Lane','comedy',7.6),(10,'Night Ferry','drama',9),(11,'Tin Garden','family',8.9),(13,'Slow Tide','boring',8.5);
CREATE TABLE d1115_patients (patient_id INTEGER, patient_name TEXT, conditions TEXT);
INSERT INTO d1115_patients VALUES (1,'Daniel','YFEV COUGH'),(2,'Alice',''),(3,'Bob','DIAB100 MYOP'),(4,'George','ACNE DIAB100'),(5,'Alain','DIAB201'),(6,'Maya','DIAB1'),(7,'Tom',NULL),(8,'Lior','XDIAB100'),(9,'Noa','FLU DIAB12 COUGH');
CREATE TABLE d1115_member_names (user_id INTEGER, name TEXT);
INSERT INTO d1115_member_names VALUES (1,'aLice'),(2,'BOB'),(3,'cHARLIE'),(4,'d'),(5,'eLi'),(6,'ZOE');
CREATE TABLE d1115_content (content_id INTEGER, title TEXT, kids_friendly TEXT, content_type TEXT);
INSERT INTO d1115_content VALUES (1,'Brave Pup','Y','Movies'),(2,'Dark Tide','N','Movies'),(3,'Strange Alley','N','Series'),(4,'Tiny Tigers','Y','Series'),(5,'Pixel Pals','Y','Movies'),(6,'Moon Camp','Y','Movies'),(7,'Sleepy Bear','Y','Movies'),(8,'Cloud Race','Y','Movies');
CREATE TABLE d1115_tv_program (program_date TEXT, content_id INTEGER, channel TEXT);
INSERT INTO d1115_tv_program VALUES ('2020-06-10 08:00:00',1,'Kids One'),('2020-05-11 12:00:00',2,'Kids One'),('2020-05-12 12:00:00',3,'Kids One'),('2020-05-13 14:00:00',4,'Family TV'),('2020-06-18 14:00:00',4,'Family TV'),('2020-07-15 16:00:00',5,'Family TV'),('2020-06-01 00:00:00',5,'Family TV'),('2020-06-30 23:30:00',6,'Kids One'),('2020-06-20 09:00:00',1,'Family TV'),('2020-05-31 23:59:00',7,'Kids One'),('2020-07-01 00:00:00',7,'Kids One'),('2020-06-15 10:00:00',2,'Family TV');
CREATE TABLE d1115_accounts (account_id INTEGER, income INTEGER);
INSERT INTO d1115_accounts VALUES (1,15000),(2,19999),(3,20000),(4,35000),(5,50000),(6,8000),(7,12000);
CREATE TABLE d1115_reg (user_id INTEGER, registered_at TEXT);
INSERT INTO d1115_reg VALUES (1,'2026-10-30 08:15:00'),(2,'2026-10-30 22:40:00'),(3,'2026-10-31 09:00:00'),(4,'2026-10-31 23:55:00'),(5,'2026-11-01 00:05:00'),(6,'2026-11-01 14:00:00'),(7,'2026-11-02 10:00:00');
CREATE TABLE d1115_posts (post_id INTEGER, user_id INTEGER, posted_at TEXT);
INSERT INTO d1115_posts VALUES (1,1,'2026-10-30 09:00:00'),(2,1,'2026-10-30 18:00:00'),(3,2,'2026-10-31 01:00:00'),(4,3,'2026-10-31 12:00:00'),(5,3,'2026-10-31 12:30:00'),(6,4,'2026-11-01 00:10:00'),(7,5,'2026-11-01 00:20:00'),(8,6,'2026-11-01 15:00:00'),(9,99,'2026-11-01 11:00:00'),(10,7,'2026-11-03 10:00:00'),(11,2,'2026-10-30 23:30:00');
CREATE TABLE d1115_depts (dept_id INTEGER, dept_name TEXT);
INSERT INTO d1115_depts VALUES (1,'Engineering'),(2,'Law'),(3,'Arts'),(4,'Medicine'),(5,'Music');
CREATE TABLE d1115_studs (student_id INTEGER, student_name TEXT, dept_id INTEGER);
INSERT INTO d1115_studs VALUES (1,'Dana',1),(2,'Omer',1),(3,'Yael',1),(4,'Itai',4),(5,'Shira',4),(6,'Guy',4),(7,'Rina',2),(8,'Ben',3),(9,'Neta',NULL);
CREATE TABLE d1115_wh_products (product_id INTEGER, product_name TEXT, width INTEGER, length INTEGER, height INTEGER);
INSERT INTO d1115_wh_products VALUES (1,'Lamp',5,50,40),(2,'Stool',5,5,5),(3,'Shelf',10,20,30),(4,'Box',2,3,4),(5,'Crate',10,10,10);
CREATE TABLE d1115_wh_stock (warehouse_name TEXT, product_id INTEGER, units INTEGER);
INSERT INTO d1115_wh_stock VALUES ('Berlin',1,2),('Berlin',3,1),('Berlin',2,4),('Haifa',2,10),('Haifa',5,3),('Haifa',1,1),('Turin',4,100),('Turin',5,2),('Haifa',4,0);
CREATE TABLE d1115_imp_days (user_id INTEGER, imp_date TEXT);
INSERT INTO d1115_imp_days VALUES (1,'2026-11-08'),(1,'2026-11-09'),(1,'2026-11-10'),(1,'2026-11-11'),(1,'2026-11-12'),(1,'2026-11-13'),(1,'2026-11-14'),(1,'2026-11-10'),(1,'2026-11-14'),(2,'2026-11-08'),(2,'2026-11-09'),(2,'2026-11-11'),(2,'2026-11-12'),(2,'2026-11-13'),(2,'2026-11-14'),(3,'2026-11-01'),(3,'2026-11-02'),(3,'2026-11-03'),(3,'2026-11-04'),(3,'2026-11-05'),(3,'2026-11-06'),(3,'2026-11-07'),(3,'2026-11-08'),(3,'2026-11-09'),(3,'2026-11-10'),(3,'2026-11-11'),(3,'2026-11-12'),(3,'2026-11-13'),(3,'2026-11-14'),(4,'2026-11-11'),(4,'2026-11-12'),(4,'2026-11-13'),(4,'2026-11-14'),(5,'2026-11-08'),(5,'2026-11-09'),(5,'2026-11-10'),(5,'2026-11-11'),(5,'2026-11-12'),(5,'2026-11-13'),(5,'2026-11-14'),(5,'2026-11-15'),(6,'2026-11-07'),(6,'2026-11-08'),(6,'2026-11-09'),(6,'2026-11-10'),(6,'2026-11-11'),(6,'2026-11-12'),(6,'2026-11-13'),(7,'2026-11-09'),(7,'2026-11-10'),(7,'2026-11-11'),(7,'2026-11-12'),(7,'2026-11-13'),(7,'2026-11-14'),(7,'2026-11-03'),(8,'2026-11-09'),(8,'2026-11-10'),(8,'2026-11-11'),(8,'2026-11-12'),(8,'2026-11-13'),(8,'2026-11-14'),(8,'2026-11-08');
CREATE TABLE d1115_ad_cap (campaign_id INTEGER, cap_per_week INTEGER);
INSERT INTO d1115_ad_cap VALUES (1,3),(2,2),(3,5);
CREATE TABLE d1115_ad_views (view_id INTEGER, user_id INTEGER, campaign_id INTEGER, viewed_at TEXT);
INSERT INTO d1115_ad_views VALUES (1,1,1,'2026-11-06 09:00:00'),(2,1,1,'2026-11-08 10:00:00'),(3,1,1,'2026-11-10 11:00:00'),(4,1,1,'2026-11-12 11:59:59'),(5,2,1,'2026-11-05 12:00:00'),(6,2,1,'2026-11-07 09:00:00'),(7,2,1,'2026-11-09 09:00:00'),(8,2,1,'2026-11-11 09:00:00'),(9,2,1,'2026-11-12 12:00:01'),(10,3,1,'2026-11-06 08:00:00'),(11,3,1,'2026-11-07 08:00:00'),(12,3,1,'2026-11-08 08:00:00'),(13,3,1,'2026-11-12 12:00:00'),(14,1,2,'2026-11-09 08:00:00'),(15,1,2,'2026-11-10 08:00:00'),(16,1,2,'2026-11-11 08:00:00'),(17,4,2,'2026-11-09 08:00:00'),(18,4,2,'2026-11-11 08:00:00'),(19,4,3,'2026-11-06 08:00:00'),(20,4,3,'2026-11-07 08:00:00'),(21,4,3,'2026-11-08 08:00:00'),(22,4,3,'2026-11-09 08:00:00'),(23,4,3,'2026-11-10 08:00:00'),(24,5,3,'2026-11-06 08:00:00'),(25,5,3,'2026-11-07 08:00:00'),(26,5,3,'2026-11-08 08:00:00'),(27,5,3,'2026-11-09 08:00:00'),(28,5,3,'2026-11-10 08:00:00'),(29,5,3,'2026-11-11 08:00:00'),(30,5,2,'2026-10-01 08:00:00'),(31,5,2,'2026-10-02 08:00:00'),(32,5,2,'2026-10-03 08:00:00');
CREATE TABLE d1115_imp_hist (impression_id INTEGER, user_id INTEGER, impression_date TEXT);
INSERT INTO d1115_imp_hist VALUES (1,1,'2026-10-28'),(2,1,'2026-10-29'),(3,1,'2026-10-29'),(4,1,'2026-10-30'),(5,1,'2026-10-31'),(6,1,'2026-11-01'),(7,1,'2026-11-02'),(8,1,'2026-11-02'),(9,1,'2026-11-03'),(10,2,'2026-10-01'),(11,2,'2026-10-02'),(12,2,'2026-10-03'),(13,2,'2026-10-04'),(14,2,'2026-10-05'),(15,2,'2026-10-06'),(16,2,'2026-10-08'),(17,2,'2026-10-09'),(18,2,'2026-10-10'),(19,3,'2026-09-20'),(20,3,'2026-09-21'),(21,3,'2026-09-22'),(22,3,'2026-09-23'),(23,3,'2026-09-24'),(24,3,'2026-09-25'),(25,3,'2026-09-26'),(26,3,'2026-09-27'),(27,3,'2026-09-28'),(28,4,'2026-08-01'),(29,4,'2026-08-02'),(30,4,'2026-08-03'),(31,4,'2026-08-04'),(32,4,'2026-08-05'),(33,4,'2026-08-06'),(34,4,'2026-08-07'),(35,4,'2026-09-01'),(36,4,'2026-09-02'),(37,4,'2026-09-03'),(38,4,'2026-09-04'),(39,4,'2026-09-05'),(40,4,'2026-09-06'),(41,4,'2026-09-07'),(42,4,'2026-09-08'),(43,5,'2026-10-10'),(44,5,'2026-10-10'),(45,5,'2026-10-11'),(46,5,'2026-10-11'),(47,5,'2026-10-12'),(48,5,'2026-10-12'),(49,5,'2026-10-13'),(50,5,'2026-10-13'),(51,5,'2026-10-14'),(52,5,'2026-10-14'),(53,6,'2025-12-28'),(54,6,'2025-12-29'),(55,6,'2025-12-30'),(56,6,'2025-12-31'),(57,6,'2026-01-01'),(58,6,'2026-01-02'),(59,6,'2026-01-03'),(60,7,'2026-10-01'),(61,7,'2026-10-02'),(62,7,'2026-10-03'),(63,7,'2026-10-04'),(64,7,'2026-10-06'),(65,7,'2026-10-07'),(66,7,'2026-10-08');
CREATE TABLE d1115_pin_users (user_id INTEGER, country_code TEXT);
INSERT INTO d1115_pin_users VALUES (1,'US'),(2,'US'),(3,'US'),(4,'US'),(5,'FR'),(6,'FR'),(7,'IL'),(8,'JP'),(9,'FR'),(10,'FR');
CREATE TABLE d1115_pin_events (event_id INTEGER, user_id INTEGER, event_ts TEXT, surface TEXT);
INSERT INTO d1115_pin_events VALUES (1,1,'2026-11-08 09:00:00','feed'),(2,1,'2026-11-09 09:00:00','feed'),(3,1,'2026-11-10 09:00:00','feed'),(4,1,'2026-11-11 09:00:00','feed'),(5,1,'2026-11-12 09:00:00','feed'),(6,1,'2026-11-12 10:00:00','search'),(7,1,'2026-11-12 11:00:00','shop'),(8,2,'2026-11-08 09:00:00','feed'),(9,2,'2026-11-09 09:00:00','feed'),(10,2,'2026-11-09 10:00:00','search'),(11,2,'2026-11-10 09:00:00','feed'),(12,2,'2026-11-11 09:00:00','feed'),(13,2,'2026-11-11 10:00:00','search'),(14,2,'2026-11-12 09:00:00','feed'),(15,3,'2026-11-08 09:00:00','feed'),(16,3,'2026-11-09 09:00:00','feed'),(17,3,'2026-11-10 09:00:00','feed'),(18,3,'2026-11-10 10:00:00','search'),(19,3,'2026-11-10 11:00:00','shop'),(20,4,'2026-11-07 23:00:00','feed'),(21,4,'2026-11-15 00:00:00','feed'),(22,5,'2026-11-11 09:00:00','feed'),(23,5,'2026-11-12 09:00:00','feed'),(24,5,'2026-11-13 09:00:00','feed'),(25,5,'2026-11-14 09:00:00','feed'),(26,5,'2026-11-14 12:00:00','search'),(27,5,'2026-11-14 15:00:00','shop'),(28,6,'2026-11-10 09:00:00','feed'),(29,7,'2026-11-09 09:00:00','feed'),(30,7,'2026-11-13 09:00:00','search'),(31,8,'2026-11-06 09:00:00','feed'),(32,9,'2026-11-08 09:00:00','feed'),(33,9,'2026-11-08 10:00:00','feed'),(34,9,'2026-11-08 11:00:00','search'),(35,9,'2026-11-09 09:00:00','feed'),(36,9,'2026-11-09 10:00:00','feed'),(37,9,'2026-11-09 11:00:00','search'),(38,9,'2026-11-10 09:00:00','feed'),(39,9,'2026-11-10 10:00:00','feed'),(40,9,'2026-11-10 11:00:00','search'),(41,9,'2026-11-11 09:00:00','feed'),(42,9,'2026-11-11 10:00:00','feed'),(43,9,'2026-11-11 11:00:00','search'),(44,10,'2026-11-08 09:00:00','feed'),(45,10,'2026-11-10 09:00:00','feed'),(46,10,'2026-11-12 09:00:00','feed'),(47,10,'2026-11-14 09:00:00','feed'),(48,10,'2026-11-10 10:00:00','search'),(49,10,'2026-11-10 11:00:00','shop');
CREATE TABLE d1115_pay_merchants (merchant_id INTEGER, country TEXT);
INSERT INTO d1115_pay_merchants VALUES (1,'US'),(2,'US'),(3,'DE'),(4,'DE');
CREATE TABLE d1115_payments (payment_id INTEGER, merchant_id INTEGER, paid_at TEXT, amount REAL, status TEXT);
CREATE TABLE d1115_chargebacks (chargeback_id INTEGER, payment_id INTEGER);
INSERT INTO d1115_payments VALUES (1,1,'2026-10-12 08:30:00',20,'succeeded'),(2,2,'2026-10-13 09:30:00',25,'succeeded'),(3,1,'2026-10-14 10:30:00',30,'succeeded'),(4,2,'2026-10-15 11:30:00',35,'succeeded'),(5,1,'2026-10-16 12:30:00',40,'succeeded'),(6,2,'2026-10-17 13:30:00',45,'succeeded'),(7,1,'2026-10-18 14:30:00',50,'succeeded'),(8,2,'2026-10-12 15:30:00',55,'succeeded'),(9,1,'2026-10-13 16:30:00',60,'succeeded'),(10,2,'2026-10-14 17:30:00',65,'succeeded'),(11,1,'2026-10-12 20:00:00',50,'failed'),(12,2,'2026-10-13 20:00:00',50,'failed'),(13,1,'2026-10-19 08:30:00',20,'succeeded'),(14,2,'2026-10-20 09:30:00',25,'succeeded'),(15,1,'2026-10-21 10:30:00',30,'succeeded'),(16,2,'2026-10-22 11:30:00',35,'succeeded'),(17,1,'2026-10-23 12:30:00',40,'succeeded'),(18,2,'2026-10-24 13:30:00',45,'succeeded'),(19,1,'2026-10-25 14:30:00',50,'succeeded'),(20,2,'2026-10-19 15:30:00',55,'succeeded'),(21,1,'2026-10-20 16:30:00',60,'succeeded'),(22,2,'2026-10-21 17:30:00',65,'succeeded'),(23,1,'2026-10-19 20:00:00',50,'failed'),(24,2,'2026-10-20 20:00:00',50,'failed'),(25,1,'2026-10-26 08:30:00',20,'succeeded'),(26,2,'2026-10-27 09:30:00',25,'succeeded'),(27,1,'2026-10-28 10:30:00',30,'succeeded'),(28,2,'2026-10-29 11:30:00',35,'succeeded'),(29,1,'2026-10-30 12:30:00',40,'succeeded'),(30,2,'2026-10-31 13:30:00',45,'succeeded'),(31,1,'2026-11-01 14:30:00',50,'succeeded'),(32,2,'2026-10-26 15:30:00',55,'succeeded'),(33,1,'2026-10-27 16:30:00',60,'succeeded'),(34,2,'2026-10-28 17:30:00',65,'succeeded'),(35,1,'2026-10-26 20:00:00',50,'failed'),(36,2,'2026-10-27 20:00:00',50,'failed'),(37,1,'2026-11-02 08:30:00',20,'succeeded'),(38,2,'2026-11-03 09:30:00',25,'succeeded'),(39,1,'2026-11-04 10:30:00',30,'succeeded'),(40,2,'2026-11-05 11:30:00',35,'succeeded'),(41,1,'2026-11-06 12:30:00',40,'succeeded'),(42,2,'2026-11-07 13:30:00',45,'succeeded'),(43,1,'2026-11-08 14:30:00',50,'succeeded'),(44,2,'2026-11-02 15:30:00',55,'succeeded'),(45,1,'2026-11-03 16:30:00',60,'succeeded'),(46,2,'2026-11-04 17:30:00',65,'succeeded'),(47,1,'2026-11-02 20:00:00',50,'failed'),(48,2,'2026-11-03 20:00:00',50,'failed'),(49,3,'2026-10-12 08:30:00',20,'succeeded'),(50,4,'2026-10-13 09:30:00',25,'succeeded'),(51,3,'2026-10-14 10:30:00',30,'succeeded'),(52,4,'2026-10-15 11:30:00',35,'succeeded'),(53,3,'2026-10-16 12:30:00',40,'succeeded'),(54,4,'2026-10-17 13:30:00',45,'succeeded'),(55,3,'2026-10-18 14:30:00',50,'succeeded'),(56,4,'2026-10-12 15:30:00',55,'succeeded'),(57,3,'2026-10-12 20:00:00',50,'failed'),(58,4,'2026-10-13 20:00:00',50,'failed'),(59,3,'2026-10-19 08:30:00',20,'succeeded'),(60,4,'2026-10-20 09:30:00',25,'succeeded'),(61,3,'2026-10-21 10:30:00',30,'succeeded'),(62,4,'2026-10-22 11:30:00',35,'succeeded'),(63,3,'2026-10-23 12:30:00',40,'succeeded'),(64,4,'2026-10-24 13:30:00',45,'succeeded'),(65,3,'2026-10-25 14:30:00',50,'succeeded'),(66,4,'2026-10-19 15:30:00',55,'succeeded'),(67,3,'2026-10-19 20:00:00',50,'failed'),(68,4,'2026-10-20 20:00:00',50,'failed'),(69,3,'2026-10-26 08:30:00',20,'succeeded'),(70,4,'2026-10-27 09:30:00',25,'succeeded'),(71,3,'2026-10-28 10:30:00',30,'succeeded'),(72,4,'2026-10-29 11:30:00',35,'succeeded'),(73,3,'2026-10-30 12:30:00',40,'succeeded'),(74,4,'2026-10-31 13:30:00',45,'succeeded'),(75,3,'2026-11-01 14:30:00',50,'succeeded'),(76,4,'2026-10-26 15:30:00',55,'succeeded'),(77,3,'2026-10-26 20:00:00',50,'failed'),(78,4,'2026-10-27 20:00:00',50,'failed'),(79,3,'2026-11-02 08:30:00',20,'succeeded'),(80,4,'2026-11-03 09:30:00',25,'succeeded'),(81,3,'2026-11-04 10:30:00',30,'succeeded'),(82,4,'2026-11-05 11:30:00',35,'succeeded'),(83,3,'2026-11-06 12:30:00',40,'succeeded'),(84,4,'2026-11-07 13:30:00',45,'succeeded'),(85,3,'2026-11-08 14:30:00',50,'succeeded'),(86,4,'2026-11-02 15:30:00',55,'succeeded'),(87,3,'2026-11-02 20:00:00',50,'failed'),(88,4,'2026-11-03 20:00:00',50,'failed'),(89,1,'2026-10-18 23:59:00',40,'succeeded'),(90,3,'2026-10-19 00:00:00',40,'succeeded');
INSERT INTO d1115_chargebacks VALUES (1,1),(2,13),(3,25),(4,26),(5,27),(6,37),(7,38),(8,59),(9,69),(10,79),(11,80),(12,81);
CREATE TABLE d1115_riders (user_id INTEGER, signup_date TEXT);
INSERT INTO d1115_riders VALUES (1,'2026-10-01'),(2,'2026-10-02'),(3,'2026-10-05'),(4,'2026-10-07'),(5,'2026-10-08'),(6,'2026-10-10');
CREATE TABLE d1115_rider_rides (ride_id INTEGER, user_id INTEGER, ride_date TEXT);
INSERT INTO d1115_rider_rides VALUES (1,1,'2026-10-05'),(2,1,'2026-10-03'),(3,2,'2026-10-02'),(4,2,'2026-10-02'),(5,3,'2026-10-10'),(6,5,'2026-10-20'),(7,5,'2026-10-09'),(8,5,'2026-10-15'),(9,6,'2026-10-12'),(10,6,'2026-10-16');
CREATE TABLE d1115_pr_rides (ride_id INTEGER, user_id INTEGER, fare REAL);
INSERT INTO d1115_pr_rides VALUES (1,1,15),(2,1,25),(3,2,25),(4,3,40),(5,4,4),(6,4,6),(7,5,50),(8,5,25),(9,6,10),(10,6,15),(11,7,60);
-- 2026-11-16
CREATE TABLE d1116_purchases (user_id INTEGER, product_id INTEGER, purchase_date TEXT);
INSERT INTO d1116_purchases VALUES (1,10,'2026-03-01'),(1,10,'2026-03-05'),(1,20,'2026-03-05'),(2,10,'2026-03-02'),(2,10,'2026-03-02'),(3,20,'2026-03-01'),(3,20,'2026-03-09'),(3,20,'2026-03-09'),(4,10,'2026-03-03'),(4,20,'2026-03-04'),(5,30,'2026-03-01'),(5,30,'2026-03-02'),(5,30,'2026-03-03'),(6,30,'2026-03-05'),(6,10,'2026-03-06'),(6,30,'2026-03-05');
CREATE TABLE d1116_tickets (ticket_id INTEGER, agent TEXT, priority TEXT, resolution_hours REAL);
INSERT INTO d1116_tickets VALUES (1,'Dana','high',4),(2,'Omer','high',6),(3,'Dana','high',NULL),(4,'Noa','medium',10),(5,'Noa','medium',14),(6,'Omer','medium',NULL),(7,'Dana','medium',9),(8,'Omer','low',30),(9,'Noa','low',NULL),(10,'Dana','low',NULL),(11,'Noa','urgent',2);
CREATE TABLE d1116_matches (match_id INTEGER, player TEXT, game TEXT, score INTEGER);
INSERT INTO d1116_matches VALUES (1,'Ari','chess',40),(2,'Ari','go',70),(3,'Ari','chess',20),(4,'Bea','chess',90),(5,'Bea','chess',30),(6,'Cy','go',50),(7,'Cy','poker',50),(8,'Dov','poker',99),(9,'Eli','go',60),(10,'Eli','chess',45),(11,'Eli','poker',NULL);
CREATE TABLE d1116_items (item_id INTEGER, name TEXT, category TEXT, price REAL, stock INTEGER);
INSERT INTO d1116_items VALUES (1,'USB Cable','acc',9.9,50),(2,'Mouse','acc',25,0),(3,'Keyboard Pro','acc',120,5),(4,'Monitor','disp',199.99,3),(5,'Webcam','acc',59,12),(6,'Sticker','misc',2,200),(7,'Gift Card','misc',NULL,999),(8,'Laptop Stand','acc',100,7),(9,'Cleaning Kit','misc',19.99,15),(10,'Dock','acc',NULL,0);
CREATE TABLE d1116_visits (visit_id INTEGER, patient_id INTEGER, clinic TEXT, fee REAL, insurer TEXT);
INSERT INTO d1116_visits VALUES (1,1,'North',200,'Clalit'),(2,2,'North',150,NULL),(3,3,'North',180,NULL),(4,1,'South',90,'Maccabi'),(5,4,'South',110,'Maccabi'),(6,5,'East',300,NULL),(7,6,'East',250,'Clalit'),(8,7,'East',100,NULL),(9,8,'East',120,'Clalit'),(10,9,'West',80,'Clalit');
CREATE TABLE d1116_pp (user_id INTEGER, product_id INTEGER);
INSERT INTO d1116_pp VALUES (1,1),(1,1),(1,2),(1,3),(2,1),(2,2),(2,3),(2,4),(3,1),(3,2),(3,4),(4,1),(4,2),(4,5),(5,2),(5,3),(5,4),(6,3),(6,4),(6,5),(7,3),(7,4);
CREATE TABLE d1116_pinfo (product_id INTEGER, category TEXT);
INSERT INTO d1116_pinfo VALUES (1,'books'),(2,'books'),(3,'toys'),(4,'toys'),(5,'games');
CREATE TABLE d1116_basket (txn_id INTEGER, product TEXT);
INSERT INTO d1116_basket VALUES (1,'bread'),(1,'milk'),(1,'eggs'),(2,'bread'),(2,'milk'),(3,'milk'),(3,'eggs'),(3,'bread'),(3,'bread'),(4,'eggs'),(4,'butter'),(5,'bread'),(5,'butter'),(5,'milk'),(6,'eggs'),(6,'milk'),(7,'butter'),(7,'jam'),(8,'bread'),(8,'jam'),(8,'butter');
CREATE TABLE d1116_staff (name TEXT, occupation TEXT);
INSERT INTO d1116_staff VALUES ('Tal','Doctor'),('Yael','Doctor'),('Amit','Doctor'),('Ben','Professor'),('Gil','Professor'),('Omri','Professor'),('Lior','Professor'),('Noa','Singer'),('Dana','Actor'),('Eden','Actor');
CREATE TABLE d1116_rides2 (ride_id INTEGER, user_id INTEGER, ride_date TEXT);
INSERT INTO d1116_rides2 VALUES (1,1,'2026-10-02'),(2,1,'2026-11-15'),(3,2,'2026-10-31'),(4,3,'2026-10-10'),(5,3,'2026-11-01'),(6,4,'2026-10-20'),(7,4,'2026-12-01'),(8,5,'2026-10-05'),(9,5,'2026-10-06'),(10,6,'2026-10-25'),(11,6,'2026-11-30'),(12,7,'2026-10-15'),(13,8,'2026-09-30'),(14,8,'2026-11-02'),(15,9,'2026-11-10');
CREATE TABLE d1116_hubs (hub_code TEXT, city TEXT, country TEXT);
INSERT INTO d1116_hubs VALUES ('TLV','Tel Aviv','IL'),('HFA','Haifa','IL'),('BER','Berlin','DE'),('MUC','Munich','DE'),('PAR','Paris','FR');
CREATE TABLE d1116_shipments (ship_id INTEGER, origin TEXT, dest TEXT, ship_date TEXT, delivered_date TEXT);
INSERT INTO d1116_shipments VALUES (1,'TLV','BER','2026-03-01','2026-03-04'),(2,'TLV','PAR','2026-03-01','2026-03-09'),(3,'TLV','HFA','2026-03-02',NULL),(4,'HFA','MUC','2026-03-02',NULL),(5,'HFA','BER','2026-03-03','2026-03-08'),(6,'BER','TLV','2026-03-01','2026-03-07'),(7,'MUC','BER','2026-03-01','2026-03-11'),(8,'PAR','TLV','2026-03-05','2026-03-06'),(9,'MUC','PAR','2026-03-04',NULL),(10,'BER','PAR','2026-03-05','2026-03-12');
CREATE TABLE d1116_seats (seat_id INTEGER, free INTEGER);
INSERT INTO d1116_seats VALUES (1,1),(2,0),(3,1),(4,1),(5,1),(6,0),(7,0),(8,1),(9,1),(10,1),(11,0),(12,1);
CREATE TABLE d1116_subs (user_id INTEGER, plan TEXT, start_date TEXT, end_date TEXT);
INSERT INTO d1116_subs VALUES (1,'basic','2026-01-05',NULL),(2,'basic','2026-01-10','2026-01-20'),(3,'basic','2026-01-12','2026-02-10'),(4,'basic','2026-01-20','2026-03-05'),(5,'basic','2026-01-31','2026-04-01'),(6,'basic','2026-02-03',NULL),(7,'basic','2026-02-10','2026-02-28'),(8,'basic','2026-02-14','2026-04-15'),(9,'pro','2026-01-02',NULL),(10,'pro','2026-01-15','2026-01-31'),(11,'pro','2026-01-18','2026-06-30'),(12,'pro','2026-01-30','2026-02-01');
CREATE TABLE d1116_ott_users (user_id INTEGER, signup_date TEXT);
INSERT INTO d1116_ott_users VALUES (1,'2026-01-01'),(2,'2026-01-03'),(3,'2026-01-05'),(4,'2026-01-07'),(5,'2026-01-11'),(6,'2026-01-12'),(7,'2026-01-30'),(8,'2025-12-31'),(9,'2026-02-01');
CREATE TABLE d1116_ott_views (user_id INTEGER, view_date TEXT);
INSERT INTO d1116_ott_views VALUES (1,'2026-02-03'),(1,'2026-02-10'),(2,'2026-01-20'),(3,'2026-02-01'),(4,'2026-03-01'),(5,'2026-02-28'),(7,'2026-02-02'),(8,'2026-02-05'),(9,'2026-02-05');
CREATE TABLE d1116_rider_days (rider_id INTEGER, active_date TEXT);
INSERT INTO d1116_rider_days VALUES (1,'2026-04-01'),(2,'2026-04-01'),(3,'2026-04-01'),(4,'2026-04-01'),(1,'2026-04-02'),(2,'2026-04-02'),(2,'2026-04-03'),(3,'2026-04-03'),(1,'2026-04-08'),(2,'2026-04-08'),(5,'2026-04-08'),(2,'2026-04-09'),(6,'2026-04-09'),(2,'2026-04-10'),(3,'2026-04-10'),(4,'2026-04-10'),(7,'2026-04-10'),(1,'2026-04-11'),(1,'2026-04-15'),(5,'2026-04-15'),(9,'2026-04-15');
CREATE TABLE d1116_wk_orders (order_id INTEGER, user_id INTEGER, order_date TEXT);
INSERT INTO d1116_wk_orders VALUES (1,1,'2026-05-04'),(2,1,'2026-05-06'),(3,2,'2026-05-08'),(4,3,'2026-05-10'),(5,1,'2026-05-11'),(6,2,'2026-05-12'),(7,3,'2026-05-12'),(8,4,'2026-05-15'),(9,5,'2026-05-17'),(10,5,'2026-05-17'),(11,1,'2026-05-18'),(12,2,'2026-05-20'),(13,4,'2026-05-24'),(14,6,'2026-05-22'),(15,6,'2026-05-23'),(16,1,'2026-05-25'),(17,2,'2026-05-27'),(18,7,'2026-05-30'),(19,8,'2026-05-31'),(20,1,'2026-06-01'),(21,1,'2026-06-07'),(22,2,'2026-06-03');
-- 2026-11-17
CREATE TABLE d1117_logins (user_id INTEGER, login_ts TEXT, status TEXT);
INSERT INTO d1117_logins VALUES (1,'2026-11-01 08:00:00','failed'),(1,'2026-11-01 08:05:00','failed'),(1,'2026-11-01 08:10:00','failed'),(1,'2026-11-01 08:20:00','failed'),(1,'2026-11-01 08:30:00','success'),(1,'2026-11-02 09:00:00','failed'),(1,'2026-11-02 09:05:00','failed'),(1,'2026-11-16 10:00:00','failed'),(2,'2026-11-03 09:00:00','failed'),(2,'2026-11-03 09:10:00','success'),(2,'2026-11-04 09:00:00','failed'),(2,'2026-11-05 09:00:00','failed'),(2,'2026-11-05 09:10:00','success'),(2,'2026-11-06 09:00:00','failed'),(3,'2026-10-30 12:00:00','failed'),(3,'2026-10-31 12:00:00','failed'),(3,'2026-11-10 12:00:00','failed'),(3,'2026-11-10 12:01:00','failed'),(3,'2026-11-10 12:02:00','failed'),(4,'2026-11-02 07:00:00','success'),(4,'2026-11-09 07:00:00','success'),(5,'2026-11-12 18:00:00','failed'),(5,'2026-11-13 18:00:00','success'),(5,'2026-11-14 18:00:00','failed'),(5,'2026-11-15 23:30:00','failed'),(5,'2026-11-15 23:50:00','failed'),(5,'2026-11-16 00:00:01','failed');
CREATE TABLE d1117_ret (user_id INTEGER, event_date TEXT, returned INTEGER);
INSERT INTO d1117_ret VALUES (1,'2026-10-01',1),(1,'2026-10-01',1),(2,'2026-10-01',0),(3,'2026-10-01',1),(NULL,'2026-10-01',1),(4,'2026-10-02',0),(5,'2026-10-02',0),(6,'2026-10-02',1),(7,'2026-10-03',1),(8,'2026-10-03',1),(8,'2026-10-03',1),(NULL,'2026-10-03',0);
CREATE TABLE d1117_txns (txn_id INTEGER, user_id INTEGER, amount INTEGER, txn_ts TEXT, status TEXT);
INSERT INTO d1117_txns VALUES (1,1,50,'2026-03-02 10:00:00','ok'),(2,1,70,'2026-03-15 11:00:00','ok'),(3,1,200,'2026-03-20 12:00:00','refunded'),(4,1,500,'2026-02-28 23:59:59','ok'),(5,2,60,'2026-03-01 00:00:00','ok'),(6,2,60,'2026-03-31 23:59:59','ok'),(7,3,100,'2026-03-10 09:00:00','ok'),(8,3,10,'2026-04-01 00:00:00','ok'),(9,4,90,'2026-03-05 09:00:00','ok'),(10,4,29,'2026-03-06 09:00:00','ok'),(11,5,400,'2026-03-07 09:00:00','refunded');
CREATE TABLE d1117_events (event_id INTEGER, user_id INTEGER, event_ts TEXT, event_type TEXT);
INSERT INTO d1117_events VALUES (1,1,'2026-09-03 10:00:00','click'),(2,1,'2026-09-20 11:00:00','click'),(3,2,'2026-09-21 09:00:00','view'),(4,3,'2026-09-30 23:59:59','view'),(5,3,'2026-10-01 00:00:00','view'),(6,2,'2026-10-05 12:00:00','system'),(7,4,'2026-10-05 12:00:00','system'),(8,1,'2026-10-15 08:00:00','click'),(9,1,'2026-10-31 23:00:00','click'),(10,5,'2026-11-02 07:00:00','view'),(11,5,'2026-11-09 07:00:00','click'),(12,1,'2026-11-10 07:00:00','system'),(13,6,'2026-11-11 07:00:00','view'),(14,3,'2026-11-12 07:00:00','click'),(15,7,'2026-11-20 07:00:00','view');
CREATE TABLE d1117_tickets (ticket_id INTEGER, priority TEXT, opened_at TEXT, resolved_at TEXT);
INSERT INTO d1117_tickets VALUES (1,'high','2026-10-01','2026-10-03'),(2,'high','2026-10-02','2026-10-06'),(3,'high','2026-10-05',NULL),(4,'medium','2026-10-01','2026-10-02'),(5,'medium','2026-10-03','2026-10-10'),(6,'medium','2026-10-04',NULL),(7,'medium','2026-10-07',NULL),(8,'low','2026-10-01','2026-10-08'),(9,'low','2026-10-09',NULL),(10,'medium','2026-10-12','2026-10-15');
CREATE TABLE d1117_views (view_id INTEGER, listing_id INTEGER, view_date TEXT);
INSERT INTO d1117_views VALUES (1,101,'2022-07-01'),(2,101,'2022-07-03'),(3,101,'2022-07-10'),(4,101,'2022-07-30'),(5,101,'2022-07-31'),(6,102,'2022-07-02'),(7,102,'2022-07-05'),(8,102,'2022-07-06'),(9,103,'2022-06-30'),(10,103,'2022-08-01'),(11,104,'2022-07-15'),(12,104,'2022-07-15'),(13,104,'2022-07-16'),(14,104,'2022-07-31'),(15,105,'2022-07-08'),(16,105,'2022-07-09');
CREATE TABLE d1117_bookings (booking_id INTEGER, listing_id INTEGER, booking_date TEXT);
INSERT INTO d1117_bookings VALUES (1,101,'2022-07-04'),(2,101,'2022-07-31'),(3,101,'2022-08-02'),(4,103,'2022-07-12'),(5,104,'2022-07-16'),(6,105,'2022-07-09'),(7,105,'2022-07-10'),(8,102,'2022-06-20');
CREATE TABLE d1117_sessions (user_id INTEGER, session_date TEXT);
INSERT INTO d1117_sessions VALUES (1,'2026-01-03'),(1,'2026-01-20'),(1,'2026-02-04'),(2,'2026-01-05'),(2,'2026-01-09'),(3,'2026-02-11'),(4,'2026-01-31'),(5,'2026-01-01'),(5,'2026-03-05'),(6,'2025-12-30'),(7,'2026-01-15'),(7,'2026-02-01');
CREATE TABLE d1117_customers (customer_id INTEGER, name TEXT, country TEXT);
INSERT INTO d1117_customers VALUES (1,'Dana','IL'),(2,'Omar','JO'),(3,'Lena','DE'),(4,'Yossi','IL'),(5,'Maya','FR'),(6,'Noa','IL');
CREATE TABLE d1117_orders (order_id INTEGER, customer_id INTEGER, order_date TEXT, status TEXT);
INSERT INTO d1117_orders VALUES (1,1,'2026-02-10','completed'),(2,1,'2026-05-03','completed'),(3,1,'2026-06-01','cancelled'),(4,1,'2025-12-31','completed'),(5,2,'2026-03-03','cancelled'),(6,4,'2026-01-01','completed'),(7,4,'2026-07-07','completed'),(8,4,'2026-09-09','completed'),(9,5,'2025-06-06','completed'),(10,6,'2026-12-31','completed'),(11,6,'2026-04-04','returned');
CREATE TABLE d1117_auth (user_id INTEGER, country TEXT, success INTEGER, login_date TEXT);
INSERT INTO d1117_auth VALUES (1,'IL',1,'2026-10-01'),(1,'US',1,'2026-10-02'),(1,'US',0,'2026-10-03'),(1,'DE',0,'2026-10-04'),(2,'IL',1,'2026-10-01'),(2,'IL',1,'2026-10-02'),(2,'IL',1,'2026-10-03'),(3,'FR',0,'2026-10-01'),(3,'DE',0,'2026-10-02'),(3,'IT',1,'2026-10-03'),(4,'UK',1,'2026-10-01'),(4,'US',1,'2026-10-02'),(4,'IL',1,'2026-10-03'),(4,'IL',1,'2026-10-04'),(5,NULL,1,'2026-10-01'),(5,'IL',1,'2026-10-02');
CREATE TABLE d1117_stays (listing_id INTEGER, city TEXT, check_in TEXT);
INSERT INTO d1117_stays VALUES (1,'SF','2026-01-10'),(1,'SF','2026-02-10'),(2,'SF','2026-02-03'),(2,'SF','2026-02-20'),(3,'SF','2026-03-05'),(4,'SF','2025-12-31'),(4,'SF','2026-02-01'),(5,'LA','2026-02-14'),(6,'SF','2026-01-31'),(6,'SF','2026-02-01'),(7,'SF','2026-02-27'),(7,'SF','2026-02-28');
CREATE TABLE d1117_listing_months (listing_id INTEGER, city TEXT, month TEXT, is_active INTEGER);
INSERT INTO d1117_listing_months VALUES (1,'SF','2026-01',1),(1,'SF','2026-02',1),(1,'SF','2026-03',1),(1,'SF','2026-04',1),(1,'SF','2026-05',1),(1,'SF','2026-06',1),(2,'SF','2026-01',1),(2,'SF','2026-02',1),(2,'SF','2026-03',1),(2,'SF','2026-04',0),(2,'SF','2026-05',1),(2,'SF','2026-06',1),(3,'SF','2026-01',1),(3,'SF','2026-02',1),(3,'SF','2026-03',1),(3,'SF','2026-04',0),(3,'SF','2026-05',1),(3,'SF','2026-06',1),(4,'SF','2026-01',1),(4,'SF','2026-02',1),(4,'SF','2026-03',0),(4,'SF','2026-04',0),(4,'SF','2026-05',1),(4,'SF','2026-06',1),(5,'SF','2026-01',0),(5,'SF','2026-02',1),(5,'SF','2026-03',1),(5,'SF','2026-04',0),(5,'SF','2026-05',1),(5,'SF','2026-06',1),(6,'SF','2026-01',0),(6,'SF','2026-02',0),(6,'SF','2026-03',0),(6,'SF','2026-04',0),(6,'SF','2026-05',1),(6,'SF','2026-06',1),(7,'SF','2026-01',0),(7,'SF','2026-02',0),(7,'SF','2026-03',0),(7,'SF','2026-04',0),(7,'SF','2026-05',0),(7,'SF','2026-06',1),(9,'LA','2026-01',1),(9,'LA','2026-02',1),(9,'LA','2026-03',0),(9,'LA','2026-04',1),(9,'LA','2026-05',1),(9,'LA','2026-06',1),(10,'LA','2026-01',1),(10,'LA','2026-02',0),(10,'LA','2026-03',0),(10,'LA','2026-04',0),(10,'LA','2026-05',1),(10,'LA','2026-06',1);
CREATE TABLE d1117_cohort_users (user_id INTEGER, signup_date TEXT);
INSERT INTO d1117_cohort_users VALUES (1,'2026-10-01'),(2,'2026-10-01'),(3,'2026-10-01'),(4,'2026-10-02'),(5,'2026-10-02'),(6,'2026-10-03');
CREATE TABLE d1117_cohort_acts (user_id INTEGER, activity_date TEXT);
INSERT INTO d1117_cohort_acts VALUES (1,'2026-10-02'),(1,'2026-10-02'),(2,'2026-10-01'),(2,'2026-10-03'),(3,'2026-10-02'),(4,'2026-10-03'),(6,'2026-10-04');
CREATE TABLE d1117_cat_sales (sale_id INTEGER, category TEXT, sale_date TEXT, amount INTEGER);
INSERT INTO d1117_cat_sales VALUES (1,'books','2026-05-01',40),(2,'toys','2026-05-01',100),(3,'books','2026-05-03',60),(4,'books','2026-05-03',20),(5,'toys','2026-05-02',50),(6,'games','2026-05-04',200),(7,'toys','2026-05-09',150),(8,'books','2026-05-10',80),(9,'games','2026-05-04',100),(10,'games','2026-05-12',100);
CREATE TABLE d1117_cust_month (customer_id INTEGER, month TEXT, spend INTEGER);
INSERT INTO d1117_cust_month VALUES (1,'2026-01',100),(1,'2026-02',80),(1,'2026-03',90),(1,'2026-04',45),(2,'2026-01',50),(2,'2026-03',50),(2,'2026-04',20),(3,'2026-02',10);
-- 2026-11-18
CREATE TABLE d1118_txns (txn_id INTEGER, user_id INTEGER, txn_date TEXT, amount INTEGER);
INSERT INTO d1118_txns VALUES (1,1,'2026-01-05',12),(2,1,'2026-01-20',3),(3,2,'2026-01-21',5),(4,3,'2026-01-30',4),(5,1,'2026-02-02',7),(6,2,'2026-02-10',9),(7,2,'2026-02-11',5),(8,4,'2026-02-28',20),(9,5,'2026-03-01',2),(10,3,'2026-03-15',6),(11,3,'2026-03-16',8),(12,4,'2026-03-31',5);
CREATE TABLE d1118_org (emp_id INTEGER, emp_name TEXT, manager_id INTEGER);
INSERT INTO d1118_org VALUES (1,'Dana',NULL),(2,'Eli',1),(3,'Fay',1),(4,'Gil',1),(5,'Hen',2),(6,'Ivy',2),(7,'Jon',2),(8,'Kai',2),(9,'Lia',3),(10,'Moe',3),(11,'Noa',4),(12,'Omer',5);
CREATE TABLE d1118_rides (ride_id INTEGER, driver_id INTEGER, ride_date TEXT, rating INTEGER, status TEXT);
INSERT INTO d1118_rides VALUES (1,10,'2026-10-02',5,'completed'),(2,10,'2026-10-05',4,'completed'),(3,11,'2026-10-03',5,'completed'),(4,11,'2026-10-09',NULL,'completed'),(5,11,'2026-10-10',4,'cancelled'),(6,12,'2026-10-11',4,'completed'),(7,12,'2026-10-12',5,'completed'),(8,12,'2026-10-31',4,'completed'),(9,13,'2026-10-15',3,'completed'),(10,13,'2026-10-16',4,'completed'),(11,14,'2026-09-30',5,'completed'),(12,14,'2026-10-20',4,'completed'),(13,14,'2026-10-21',5,'completed'),(14,15,'2026-11-01',5,'completed'),(15,15,'2026-10-25',2,'completed'),(16,16,'2026-10-26',4,'completed'),(17,16,'2026-10-27',5,'completed'),(18,10,'2026-10-28',4,'completed');
CREATE TABLE d1118_invoices (invoice_id INTEGER, client TEXT, amount INTEGER, discount INTEGER, status TEXT);
INSERT INTO d1118_invoices VALUES (1,'Acme',120,NULL,'paid'),(2,'Acme',80,10,'paid'),(3,'Beta',200,50,'paid'),(4,'Beta',60,NULL,'open'),(5,'Cyan',90,NULL,'paid'),(6,'Cyan',40,5,'paid'),(7,'Delta',500,NULL,'void'),(8,'Acme',30,NULL,'open');
CREATE TABLE d1118_members (member_id INTEGER, name TEXT, email TEXT, city TEXT);
INSERT INTO d1118_members VALUES (1,'Avi','avi@gmail.com','Haifa'),(2,'Bat','bat@walla.co.il','Haifa'),(3,'Gal','gal@gmail.com','Haifa'),(4,'Dor','dor@gmail.com','Eilat'),(5,'Hila','hila@gmail.com','Eilat'),(6,'Tal','tal@gmail.com',NULL),(7,'Yoni','yoni@gmail.com.il','Eilat'),(8,'Lior','lior@gmail.com','Haifa'),(9,'Mia',NULL,'Eilat'),(10,'Nir','nir@gmail.com','Safed');
CREATE TABLE d1118_store_staff (staff_id INTEGER, staff_name TEXT, manager_id INTEGER);
INSERT INTO d1118_store_staff VALUES (1,'Ron',NULL),(2,'Sue',1),(3,'Tom',1),(4,'Uri',2),(5,'Vic',2),(6,'Wes',3),(7,'Xia',3),(8,'Yan',4),(9,'Zed',4),(10,'Amit',2),(11,'Bo',3);
CREATE TABLE d1118_ad_spend (campaign_id TEXT, month TEXT, clicks INTEGER, spend INTEGER);
INSERT INTO d1118_ad_spend VALUES ('A','2026-07',100,50),('A','2026-08',80,40),('A','2026-09',120,60),('A','2026-10',90,45),('B','2026-07',200,70),('B','2026-08',150,60),('B','2026-09',160,65),('B','2026-10',170,66),('C','2026-07',300,90),('C','2026-08',310,95),('C','2026-10',280,85),('D','2026-07',50,20),('D','2026-08',0,0),('D','2026-09',60,25),('D','2026-10',55,22),('E','2026-07',80,30),('E','2026-08',80,30),('E','2026-09',80,30),('E','2026-10',80,30);
CREATE TABLE d1118_reps (rep_id INTEGER, rep_name TEXT, annual_quota INTEGER);
INSERT INTO d1118_reps VALUES (101,'Ann',1000),(102,'Ben',800),(103,'Cy',500),(104,'Dee',600),(105,'Eve',900);
CREATE TABLE d1118_deals (deal_id INTEGER, rep_id INTEGER, deal_amount INTEGER, deal_year INTEGER);
INSERT INTO d1118_deals VALUES (1,101,600,2026),(2,101,400,2026),(3,102,500,2026),(4,102,200,2026),(5,102,900,2025),(6,103,500,2026),(7,105,1200,2025),(8,105,700,2026);
CREATE TABLE d1118_web_orders (order_id INTEGER, customer_id INTEGER, amount INTEGER);
INSERT INTO d1118_web_orders VALUES (1,1,50),(2,2,30),(3,3,80),(4,1,20),(5,5,10);
CREATE TABLE d1118_store_orders (order_id INTEGER, customer_id INTEGER, amount INTEGER);
INSERT INTO d1118_store_orders VALUES (1,1,40),(2,3,25),(3,4,60),(4,3,15),(5,6,70),(6,2,35);
CREATE TABLE d1118_tickets (ticket_id INTEGER, team TEXT, opened_date TEXT, closed_date TEXT);
INSERT INTO d1118_tickets VALUES (1,'billing','2026-10-01','2026-10-02'),(2,'billing','2026-10-03','2026-10-08'),(3,'billing','2026-10-05',NULL),(4,'billing','2026-10-06','2026-10-07'),(5,'login','2026-10-02','2026-10-02'),(6,'login','2026-10-04','2026-10-05'),(7,'login','2026-10-07',NULL),(8,'search','2026-10-01','2026-10-04'),(9,'search','2026-10-02',NULL);
CREATE TABLE d1118_drv (driver_id INTEGER, driver_name TEXT, city TEXT);
INSERT INTO d1118_drv VALUES (1,'Ami','TLV'),(2,'Bar','TLV'),(3,'Cal','TLV'),(4,'Dan','HFA'),(5,'Eli','HFA');
CREATE TABLE d1118_earn (ride_id INTEGER, driver_id INTEGER, ride_date TEXT, earnings INTEGER);
INSERT INTO d1118_earn VALUES (1,1,'2026-10-05',40),(2,1,'2026-10-11',60),(3,2,'2026-10-06',70),(4,2,'2026-10-07',30),(5,3,'2026-10-08',90),(6,4,'2026-10-05',50),(7,5,'2026-10-09',80),(8,1,'2026-10-12',50),(9,2,'2026-10-18',120),(10,3,'2026-10-14',50),(11,3,'2026-10-15',20),(12,4,'2026-10-13',60),(13,5,'2026-10-14',60);
CREATE TABLE d1118_wm_users (user_id INTEGER, city TEXT);
INSERT INTO d1118_wm_users VALUES (1,'Phoenix'),(2,'Phoenix'),(3,'SF'),(4,'SF'),(5,'Austin');
CREATE TABLE d1118_wm_rides (ride_id INTEGER, user_id INTEGER, ride_date TEXT, rating INTEGER);
INSERT INTO d1118_wm_rides VALUES (1,1,'2026-05-03',5),(2,1,'2026-05-20',4),(3,1,'2026-07-01',3),(4,1,'2026-08-10',4),(5,2,'2026-06-02',4),(6,2,'2026-07-04',NULL),(7,2,'2026-08-09',3),(8,2,'2026-08-20',5),(9,3,'2026-05-01',2),(10,3,'2026-05-02',3),(11,3,'2026-06-05',4),(12,4,'2026-05-10',5),(13,4,'2026-06-11',5),(14,4,'2026-07-12',1),(15,5,'2026-04-01',5);
CREATE TABLE d1118_rev (sale_id INTEGER, sale_date TEXT, amount INTEGER);
INSERT INTO d1118_rev VALUES (1,'2026-06-03',100),(2,'2026-06-20',50),(3,'2026-07-01',90),(4,'2026-07-15',60),(5,'2026-07-30',30),(6,'2026-08-05',100),(7,'2026-08-25',80),(8,'2026-09-10',50),(9,'2026-09-12',60),(10,'2026-10-02',130),(11,'2026-10-20',70);
CREATE TABLE d1118_signups (user_id INTEGER, signup_date TEXT);
INSERT INTO d1118_signups VALUES (1,'2026-07-02'),(2,'2026-07-10'),(3,'2026-07-31'),(4,'2026-08-04'),(5,'2026-08-15'),(6,'2026-09-12');
CREATE TABLE d1118_visits (user_id INTEGER, visit_date TEXT);
INSERT INTO d1118_visits VALUES (1,'2026-07-05'),(1,'2026-07-20'),(1,'2026-08-03'),(1,'2026-09-10'),(2,'2026-07-02'),(2,'2026-08-15'),(3,'2026-07-31'),(4,'2026-08-04'),(4,'2026-09-05'),(4,'2026-10-01'),(4,'2026-11-02'),(5,'2026-08-20'),(5,'2026-10-10'),(6,'2026-09-15'),(6,'2026-10-16');
CREATE TABLE d1118_events (user_id INTEGER, event_ts TEXT);
INSERT INTO d1118_events VALUES (1,'2026-11-03 10:00:00'),(1,'2026-11-03 10:10:00'),(1,'2026-11-03 10:25:00'),(1,'2026-11-03 11:10:00'),(1,'2026-11-03 11:20:00'),(2,'2026-11-03 09:00:00'),(2,'2026-11-03 09:30:00'),(2,'2026-11-03 10:01:00'),(3,'2026-11-03 08:00:00');
-- 2026-11-19
CREATE TABLE d1119_bank_balances (bank TEXT, account TEXT, start_date TEXT, end_date TEXT, balance REAL);
INSERT INTO d1119_bank_balances VALUES ('Harbor','001234','2026-02-01','2026-02-28',150.00),('Harbor','001234','2026-01-01','2026-01-31',100.00),('Harbor','1234','2026-01-01','2026-03-31',999.00),('Summit','001234','2026-01-01','2026-04-30',777.00),('Harbor','001235','2026-01-01','2026-05-31',50.00);
CREATE TABLE d1119_requested (bank TEXT, account TEXT);
INSERT INTO d1119_requested VALUES ('Harbor','001234');
CREATE TABLE d1119_inv_orders (order_id INTEGER, customer_id INTEGER, order_date TEXT, invoice INTEGER);
INSERT INTO d1119_inv_orders VALUES (1,10,'2026-08-05',25),(2,10,'2026-08-15',30),(3,11,'2026-08-20',15),(4,11,'2026-09-03',20),(5,12,'2026-09-10',21),(6,12,'2026-09-11',40),(7,13,'2026-09-30',22),(8,10,'2026-10-01',19),(9,14,'2026-10-12',100),(10,14,'2026-10-13',10),(11,13,'2026-08-31',21);
CREATE TABLE d1119_spend (user_id INTEGER, spend_date TEXT, amount INTEGER);
INSERT INTO d1119_spend VALUES (1,'2026-10-19',500),(1,'2026-10-25',40),(1,'2026-11-10',60),(2,'2026-10-20',50),(2,'2026-11-01',50),(3,'2026-11-05',70),(3,'2026-11-18',30),(4,'2026-11-19',900),(5,'2026-10-30',99),(6,'2026-11-02',60),(6,'2026-11-03',40),(7,'2026-11-10',10);
CREATE TABLE d1119_tickets (ticket_id INTEGER, agent TEXT, priority TEXT, resolved_hours REAL);
INSERT INTO d1119_tickets VALUES (1,'Dana','high',2.5),(2,'Dana','high',NULL),(3,'Omer','high',4.0),(4,'Omer','high',3.0),(5,'Dana','low',10.0),(6,'Omer','low',NULL),(7,'Omer','low',NULL),(8,'Dana','medium',5.0),(9,'Omer','medium',7.5),(10,'Dana','low',12.0);
CREATE TABLE d1119_games (game_id INTEGER, title TEXT, genre TEXT, price REAL, release_year INTEGER);
INSERT INTO d1119_games VALUES (1,'The Long Road','rpg',29.99,2024),(2,'Star Quest','rpg',19.99,2025),(3,'Dash Dash','arcade',9.99,2025),(4,'Blocky','puzzle',NULL,2024),(5,'Mind Maze','puzzle',19.99,2024),(6,'Old Pong','arcade',4.99,2019),(7,'Space Farm','sim',30.00,2024),(8,'Mega Racer','racing',45.00,2025),(9,'Tiny Town','sim',30.01,2026);
CREATE TABLE d1119_dd_orders (order_id INTEGER, customer_id INTEGER, order_date TEXT, amount INTEGER);
INSERT INTO d1119_dd_orders VALUES (1,1,'2026-09-01',30),(2,1,'2026-09-05',20),(3,1,'2026-09-20',25),(4,2,'2026-09-02',40),(5,2,'2026-09-14',50),(6,3,'2026-09-03',90),(7,4,'2026-09-04',45),(8,4,'2026-09-15',45),(9,5,'2026-09-06',10),(10,1,'2026-10-02',60),(11,1,'2026-10-09',60),(12,2,'2026-10-04',70),(13,2,'2026-10-11',40),(14,3,'2026-10-05',50),(15,3,'2026-10-12',60),(16,3,'2026-10-19',30),(17,3,'2026-10-26',10),(18,4,'2026-10-07',110),(19,5,'2026-10-08',110),(20,6,'2026-10-09',20);
CREATE TABLE d1119_transfers (transfer_id INTEGER, bank TEXT, user_id INTEGER, amount INTEGER);
INSERT INTO d1119_transfers VALUES (1,'Alef',1,500),(2,'Alef',1,200),(3,'Alef',2,300),(4,'Alef',3,100),(5,'Bet',4,400),(6,'Bet',4,350),(7,'Bet',5,450),(8,'Gimel',6,900),(9,'Gimel',7,50),(10,'Gimel',7,20);
CREATE TABLE d1119_shop_customers (customer_id INTEGER, name TEXT, country TEXT);
INSERT INTO d1119_shop_customers VALUES (1,'Avi','IL'),(2,'Bella','IL'),(3,'Chen','US'),(4,'Dina','US'),(5,'Eli','FR'),(6,'Fay','IL');
CREATE TABLE d1119_shop_orders (order_id INTEGER, customer_id INTEGER, order_date TEXT, amount INTEGER);
INSERT INTO d1119_shop_orders VALUES (1,1,'2026-09-03',120),(2,1,'2026-10-04',80),(3,2,'2026-09-10',200),(4,3,'2026-09-30',100),(5,3,'2026-10-31',60),(6,4,'2026-09-15',99),(7,4,'2026-08-31',300),(8,5,'2026-10-01',150),(9,2,'2026-09-20',30),(10,6,'2026-08-10',55);
CREATE TABLE d1119_web_signups (user_id INTEGER, signup_date TEXT);
INSERT INTO d1119_web_signups VALUES (1,'2026-10-05'),(2,'2026-10-07'),(3,'2026-10-09'),(3,'2026-10-12'),(4,'2026-10-20');
CREATE TABLE d1119_app_signups (user_id INTEGER, signup_date TEXT);
INSERT INTO d1119_app_signups VALUES (2,'2026-10-03'),(3,'2026-10-09'),(5,'2026-10-15'),(6,'2026-10-18'),(1,'2026-10-05');
CREATE TABLE d1119_rev (customer_id INTEGER, month TEXT, revenue INTEGER);
INSERT INTO d1119_rev VALUES (1,'2026-07',100),(2,'2026-07',100),(3,'2026-07',80),(1,'2026-08',50),(2,'2026-08',90),(3,'2026-08',90),(4,'2026-08',20),(1,'2026-09',70),(2,'2026-09',30),(3,'2026-09',70),(1,'2026-10',10),(2,'2026-10',60),(3,'2026-10',40);
CREATE TABLE d1119_ledger_a (account TEXT, month TEXT, balance REAL);
INSERT INTO d1119_ledger_a VALUES ('A1','2026-08',100.00),('A1','2026-09',150.50),('A1','2026-10',120.00),('A2','2026-08',70.00),('A2','2026-09',70.00),('A3','2026-10',10.00);
CREATE TABLE d1119_ledger_b (account TEXT, month TEXT, balance REAL);
INSERT INTO d1119_ledger_b VALUES ('A1','2026-08',100.00),('A1','2026-09',150.00),('A1','2026-10',120.004),('A2','2026-09',70.00),('A2','2026-10',5.00),('A4','2026-08',1.00);
CREATE TABLE d1119_opening (account TEXT, balance INTEGER);
INSERT INTO d1119_opening VALUES ('X',100),('Y',0);
CREATE TABLE d1119_acct_tx (tx_id INTEGER, account TEXT, ts TEXT, kind TEXT, amount INTEGER);
INSERT INTO d1119_acct_tx VALUES (3,'X','2026-11-01 09:00:00','withdrawal',30),(1,'X','2026-11-01 09:00:00','deposit',50),(2,'X','2026-10-31 18:00:00','fee',5),(4,'X','2026-11-02 10:00:00','deposit',20),(5,'Y','2026-11-01 08:00:00','deposit',40),(7,'Y','2026-11-01 08:00:00','fee',10),(6,'Y','2026-11-01 08:00:00','deposit',15);
CREATE TABLE d1119_usage (customer_id INTEGER, month TEXT, units INTEGER);
INSERT INTO d1119_usage VALUES (1,'2026-09',100),(1,'2026-10',180),(2,'2026-09',200),(2,'2026-10',210),(3,'2026-09',50),(3,'2026-10',40),(4,'2026-09',80),(4,'2026-10',160),(5,'2026-09',60),(5,'2026-10',90),(6,'2026-09',300),(6,'2026-10',270),(7,'2026-09',40),(7,'2026-10',80),(8,'2026-09',10),(8,'2026-10',20),(9,'2026-09',0),(9,'2026-10',50),(10,'2026-09',70),(11,'2026-10',70);
-- 2026-11-20

CREATE TABLE d1120_lemon_sales (sale_id INTEGER, flavor TEXT, qty INTEGER, unit_price REAL);
INSERT INTO d1120_lemon_sales VALUES (1,'Classic',10,2.50),(2,'Mint',4,3.20),(3,'Classic',6,2.75),(4,'Strawberry',8,3.10),(5,'Ginger',3,3.50),(6,'Mint',12,3.20),(7,'Mango',5,4.00),(8,'Strawberry',2,3.10),(9,'Ginger',NULL,3.50),(10,'Mango',7,3.95);
CREATE TABLE d1120_station (id INTEGER, city TEXT, state TEXT, lat_n REAL);
INSERT INTO d1120_station VALUES (1,'Tulsa','OK',36.1),(2,'Omaha','NE',41.2),(3,'Tulsa','OK',36.2),(4,'Boise','ID',43.6),(5,'Anchorage','AK',61.2),(6,'Reno','NV',39.5),(7,'Phoenix','AZ',33.4),(8,'Denver','CO',39.7),(9,'Miami','FL',25.8),(10,'Honolulu','HI',21.3),(11,'Albany','NY',42.6),(12,NULL,'TX',30.0),(13,'Dallas','TX',32.8),(14,'Atlanta','GA',33.7),(15,'Boise','ID',43.7);
CREATE TABLE d1120_companies (company_id INTEGER, name TEXT, industry TEXT, employees INTEGER);
INSERT INTO d1120_companies VALUES (1,'NovaTech Labs','software',120),(2,'Techno Foods','food',45),(3,'Green Fields','agri',300),(4,'Bio-Tech Partners','health',60),(5,'Alpha FINTECH','finance',200),(6,'Delta Logistics','transport',80),(7,'Pentech Systems','hardware',NULL),(8,'MedTECH Group','health',55);
CREATE TABLE d1120_purchases (purchase_id INTEGER, customer_id INTEGER, purchase_date TEXT, amount INTEGER, status TEXT);
INSERT INTO d1120_purchases VALUES (1,101,'2026-01-05',50,'completed'),(2,101,'2026-02-10',30,'completed'),(3,101,'2026-03-01',15,'completed'),(4,102,'2026-01-20',80,'completed'),(5,102,'2026-04-11',20,'refunded'),(6,103,'2026-02-02',40,'completed'),(7,103,'2026-02-20',60,'completed'),(8,103,'2026-03-30',25,'completed'),(9,104,'2026-05-05',100,'completed'),(10,105,'2026-06-06',45,'completed'),(11,105,'2026-06-20',55,'completed'),(12,106,'2025-12-31',70,'completed'),(13,106,'2026-01-02',70,'completed'),(14,107,'2026-07-01',20,'completed'),(15,107,'2026-07-02',20,'completed');
CREATE TABLE d1120_appts (appt_id INTEGER, clinic TEXT, patient_id INTEGER, status TEXT);
INSERT INTO d1120_appts VALUES (1,'North',102,'attended'),(2,'North',103,'attended'),(3,'North',104,'attended'),(4,'North',105,'attended'),(5,'North',106,'attended'),(6,'North',107,'no_show'),(7,'North',108,'no_show'),(8,'North',109,'cancelled'),(9,'North',110,'cancelled'),(10,'South',111,'attended'),(11,'South',112,'attended'),(12,'South',113,'attended'),(13,'South',114,'no_show'),(14,'South',115,'no_show'),(15,'South',116,'no_show'),(16,'East',117,'attended'),(17,'East',118,'attended'),(18,'East',119,'no_show'),(19,'East',120,'cancelled'),(20,'East',121,'cancelled'),(21,'East',122,'cancelled'),(22,'West',123,'attended'),(23,'West',124,'attended'),(24,'West',125,'attended'),(25,'West',126,'attended'),(26,'West',127,'attended'),(27,'West',128,'attended'),(28,'West',129,'no_show');
CREATE TABLE d1120_cust (customer_id INTEGER, name TEXT, signup_date TEXT);
INSERT INTO d1120_cust VALUES (1,'Noa','2026-01-10'),(2,'Omer','2026-01-15'),(3,'Lior','2026-02-01'),(4,'Maya','2026-02-20'),(5,'Tal','2026-03-05'),(6,'Dan','2026-01-02'),(7,'Yael','2026-02-11'),(8,'Guy','2026-09-10');
CREATE TABLE d1120_orders (order_id INTEGER, customer_id INTEGER, order_date TEXT, amount INTEGER);
INSERT INTO d1120_orders VALUES (1,1,'2026-03-01',40),(2,2,'2026-02-28',55),(3,3,'2026-08-31',20),(4,4,'2026-09-01',75),(5,6,'2026-05-10',30),(6,6,'2026-01-01',10),(7,7,'2026-04-04',60),(8,8,'2026-09-15',25),(9,1,'2026-01-12',15);
CREATE TABLE d1120_game_orders (order_id INTEGER, customer_id INTEGER, status TEXT);
INSERT INTO d1120_game_orders VALUES (1,1,'delivered'),(2,1,'delivered'),(3,1,'delivered'),(4,1,'delivered'),(5,2,'delivered'),(6,2,'delivered'),(7,2,'delivered'),(8,3,'delivered'),(9,3,'delivered'),(10,4,'delivered'),(11,4,'delivered'),(12,4,'cancelled'),(13,5,'delivered'),(14,5,'delivered'),(15,5,'delivered'),(16,5,'delivered'),(17,6,'delivered'),(18,7,'delivered');
CREATE TABLE d1120_returns (return_id INTEGER, order_id INTEGER, status TEXT);
INSERT INTO d1120_returns VALUES (1,1,'approved'),(2,2,'refunded'),(3,2,'approved'),(4,3,'rejected'),(5,5,'approved'),(6,6,'refunded'),(7,8,'approved'),(8,10,'refunded'),(9,11,'approved'),(10,12,'approved'),(11,13,'approved'),(12,17,'approved'),(13,18,'pending');
CREATE TABLE d1120_prices (ticker TEXT, trade_date TEXT, close_price REAL);
INSERT INTO d1120_prices VALUES ('AAA','2026-06-12',400),('AAA','2026-06-14',404),('AAA','2026-06-15',101),('AAA','2026-06-16',103),('BBB','2026-06-12',50),('BBB','2026-06-15',52),('CCC','2026-04-30',80.5),('CCC','2026-05-01',41),('CCC','2026-05-02',42.3);
CREATE TABLE d1120_splits (ticker TEXT, split_date TEXT, ratio INTEGER);
INSERT INTO d1120_splits VALUES ('AAA','2026-06-15',4),('CCC','2026-05-01',2);
CREATE TABLE d1120_clients (client_id INTEGER, client_name TEXT, country TEXT);
INSERT INTO d1120_clients VALUES (1,'Acme','US'),(2,'Birch','UK'),(3,'Cobalt','IL'),(4,'Delta','DE'),(5,'Ember','FR');
CREATE TABLE d1120_projects (project_id INTEGER, client_id INTEGER, project_name TEXT, budget INTEGER, status TEXT);
INSERT INTO d1120_projects VALUES (1,1,'Site',5000,'active'),(2,1,'App',12000,'done'),(3,1,'Old',3000,'cancelled'),(4,2,'CRM',8000,'active'),(5,2,'Audit',NULL,'active'),(6,3,'Brand',2000,'cancelled'),(7,4,'Data',8000,'done');
CREATE TABLE d1120_pubs (publisher_id INTEGER, name TEXT, country TEXT);
INSERT INTO d1120_pubs VALUES (1,'DailyNews','US'),(2,'TechBlog','IL'),(3,'SportsHub','UK'),(4,'FoodieMag','FR'),(5,'TravelLog','DE'),(6,'NewSite','US');
CREATE TABLE d1120_impr (impr_id INTEGER, publisher_id INTEGER, day TEXT, clicks INTEGER);
INSERT INTO d1120_impr VALUES (1,1,'2026-09-05',10),(2,1,'2026-10-01',12),(3,2,'2026-09-10',7),(4,2,'2026-09-11',9),(5,3,'2026-10-15',20),(6,4,'2026-08-20',5),(7,5,'2026-09-30',8),(8,3,'2026-10-20',4);
CREATE TABLE d1120_buys (customer_id INTEGER, purchase_date TEXT);
INSERT INTO d1120_buys VALUES (1,'2026-01-10'),(1,'2026-01-25'),(1,'2026-02-03'),(1,'2026-03-15'),(1,'2026-05-01'),(1,'2026-06-01'),(2,'2025-11-05'),(2,'2025-12-20'),(2,'2026-01-02'),(2,'2026-02-14'),(2,'2026-04-01'),(3,'2026-01-01'),(3,'2026-03-01'),(3,'2026-05-01'),(4,'2026-07-01'),(4,'2026-08-31'),(4,'2026-09-01'),(5,'2026-02-10'),(5,'2026-03-10'),(6,'2025-12-15'),(6,'2026-02-15'),(6,'2026-03-15'),(6,'2026-04-15'),(6,'2026-05-15'),(6,'2026-06-15');
CREATE TABLE d1120_ltv_orders (order_id INTEGER, customer_id INTEGER, order_date TEXT, amount INTEGER);
INSERT INTO d1120_ltv_orders VALUES (1,1,'2025-02-11',220),(2,2,'2025-03-12',90),(3,3,'2025-04-13',260),(4,3,'2025-12-13',43),(5,4,'2025-05-14',130),(6,5,'2025-06-15',300),(7,6,'2025-07-16',170),(8,6,'2025-11-16',46),(9,7,'2025-08-17',340),(10,7,'2025-10-31',37),(11,8,'2025-01-18',210),(12,9,'2025-02-10',80),(13,9,'2025-12-19',49),(14,10,'2025-03-11',250),(15,10,'2026-01-01',25),(16,11,'2025-04-12',120),(17,12,'2025-05-13',290),(18,12,'2025-11-22',52),(19,13,'2025-06-14',160),(20,14,'2025-07-15',330),(21,14,'2025-10-31',44),(22,15,'2025-08-16',200),(23,15,'2025-12-10',55),(24,16,'2025-01-17',70),(25,17,'2025-02-18',240),(26,18,'2025-03-10',110),(27,18,'2025-11-13',58),(28,19,'2025-04-11',280),(29,20,'2025-05-12',150),(30,20,'2026-01-01',25),(31,21,'2025-06-13',320),(32,21,'2025-12-16',61),(33,21,'2025-10-31',51),(34,22,'2025-07-14',190),(35,23,'2025-08-15',60),(36,24,'2025-01-16',230),(37,24,'2025-11-19',64),(38,25,'2025-02-17',100),(39,26,'2025-03-18',270),(40,27,'2025-04-10',140),(41,27,'2025-12-22',67),(42,28,'2025-05-11',310),(43,28,'2025-10-31',58),(44,29,'2025-06-12',180),(45,30,'2025-07-13',50),(46,30,'2025-11-10',70),(47,30,'2026-01-01',25);
CREATE TABLE d1120_prod_sales (product TEXT, sale_month TEXT, revenue INTEGER);
INSERT INTO d1120_prod_sales VALUES ('Lamp','2026-01',100),('Lamp','2026-01',50),('Lamp','2026-02',120),('Lamp','2026-04',80),('Desk','2026-01',300),('Desk','2026-03',200),('Desk','2026-03',100),('Desk','2026-04',400),('Chair','2026-02',60),('Chair','2026-03',90);
CREATE TABLE d1120_admissions (admission_id INTEGER, patient_id INTEGER, hospital TEXT, admit_date TEXT, discharge_date TEXT);
INSERT INTO d1120_admissions VALUES (1,1,'Ichilov','2026-01-02','2026-01-06'),(2,1,'Ichilov','2026-02-05','2026-02-08'),(3,1,'Sheba','2026-03-11','2026-03-12'),(4,2,'Sheba','2026-01-10','2026-01-15'),(5,2,'Sheba','2026-03-01','2026-03-05'),(6,3,'Ichilov','2026-02-01','2026-02-04'),(7,3,'Ichilov','2026-03-06','2026-03-09'),(8,3,'Hadassah','2026-03-30','2026-04-02'),(9,4,'Hadassah','2026-05-01','2026-05-03'),(10,5,'Sheba','2026-04-10','2026-04-14'),(11,5,'Sheba','2026-05-14','2026-05-20'),(12,6,'Hadassah','2026-06-01','2026-06-02'),(13,6,'Ichilov','2026-06-20','2026-06-25'),(14,7,'Ichilov','2026-07-01','2026-07-04');
CREATE TABLE d1120_bom (assembly TEXT, component TEXT, qty INTEGER);
INSERT INTO d1120_bom VALUES ('bike','frame',1),('bike','wheel',2),('bike','seat',1),('wheel','rim',1),('wheel','spoke',32),('wheel','tire',1),('frame','tube',4),('frame','weld_kit',1),('trike','frame',1),('trike','wheel',3),('trike','seat',1),('seat','foam',1),('seat','cover',1),('scooter','wheel',2),('scooter','deck',1);
CREATE TABLE d1120_part_cost (part TEXT, unit_cost REAL);
INSERT INTO d1120_part_cost VALUES ('rim',12.5),('spoke',0.1),('tire',9),('tube',6),('weld_kit',4),('foam',3),('cover',5),('deck',15);
-- 2026-11-21
CREATE TABLE d1121_app_events (app_id INTEGER, event_type TEXT, ts TEXT);
INSERT INTO d1121_app_events VALUES (101,'impression','2026-03-01'),(101,'impression','2026-03-02'),(101,'impression','2026-04-02'),(101,'click','2026-03-03'),(101,'impression','2026-05-11'),(102,'impression','2026-02-01'),(102,'impression','2026-03-05'),(102,'impression','2026-03-06'),(102,'click','2026-03-06'),(102,'click','2026-03-09'),(102,'impression','2026-03-10'),(103,'impression','2026-03-12'),(103,'impression','2026-03-13'),(103,'impression','2026-03-14'),(103,'impression','2026-03-15'),(103,'impression','2026-03-16'),(103,'impression','2026-03-17'),(103,'click','2026-03-18'),(104,'click','2026-03-20'),(104,'impression','2025-12-30'),(104,'click','2025-12-31');
CREATE TABLE d1121_staff (name TEXT, occupation TEXT);
INSERT INTO d1121_staff VALUES ('Dana','Doctor'),('Eli','Actor'),('Noa','Professor'),('Yair','Doctor'),('Maya','Singer'),('Omer','Actor'),('Lior','Professor'),('Tal','Singer'),('Gil','Doctor'),('Shir','Actor'),('Ron','Chef');
CREATE TABLE d1121_scores (player TEXT, pts INTEGER);
INSERT INTO d1121_scores VALUES ('a',90),('b',120),('c',120),('d',85),('e',NULL),('f',100),('g',100),('h',NULL);
CREATE TABLE d1121_items (sku TEXT, name TEXT, category TEXT, price REAL);
INSERT INTO d1121_items VALUES ('s1','Desk Lamp','home',30),('s2','Mug','home',8),('s3','Rug','home',NULL),('s4','Novel','books',12),('s5','Atlas','books',45),('s6','Cookbook','books',20),('s7','Cable','tech',5),('s8','Mouse','tech',NULL),('s9','Webcam','tech',NULL),('s10','Plant Pot','garden',15),('s11','Gloves','garden',9),('s12','Hose','garden',25),('s13','Seeds','garden',3);
CREATE TABLE d1121_tickets (id INTEGER, priority TEXT, status TEXT);
INSERT INTO d1121_tickets VALUES (1,'high','open'),(2,'high','closed'),(3,'high','closed'),(4,'high','pending'),(5,'low','closed'),(6,'low','closed'),(7,'low','open'),(8,'medium','open'),(9,'medium','pending'),(10,'medium','closed'),(11,'medium','closed'),(12,'medium','closed');
CREATE TABLE d1121_users (users_id INTEGER, banned TEXT, role TEXT);
INSERT INTO d1121_users VALUES (1,'No','client'),(2,'Yes','client'),(3,'No','client'),(4,'No','client'),(10,'No','driver'),(11,'No','driver'),(12,'No','driver'),(13,'Yes','driver');
CREATE TABLE d1121_trips (id INTEGER, client_id INTEGER, driver_id INTEGER, status TEXT, request_at TEXT);
INSERT INTO d1121_trips VALUES (1,1,10,'completed','2013-10-01'),(2,2,11,'cancelled_by_driver','2013-10-01'),(3,3,12,'completed','2013-10-01'),(4,4,13,'cancelled_by_client','2013-10-01'),(5,1,10,'completed','2013-10-02'),(6,3,11,'completed','2013-10-02'),(7,4,12,'cancelled_by_driver','2013-10-02'),(8,1,12,'completed','2013-10-03'),(9,3,10,'cancelled_by_client','2013-10-03'),(10,4,11,'cancelled_by_driver','2013-10-03'),(11,3,12,'completed','2013-10-04'),(12,1,11,'cancelled_by_client','2013-09-30'),(13,4,10,'cancelled_by_driver','2013-10-03');
CREATE TABLE d1121_bst (n INTEGER, p INTEGER);
INSERT INTO d1121_bst VALUES (1,2),(3,2),(6,8),(9,8),(2,5),(8,5),(5,NULL),(12,9);
CREATE TABLE d1121_emp (id INTEGER, name TEXT, mgr_id INTEGER, salary INTEGER);
INSERT INTO d1121_emp VALUES (1,'Ayelet',NULL,30000),(2,'Boaz',1,25000),(3,'Carmel',1,32000),(4,'Daniel',2,26000),(5,'Einat',2,24000),(6,'Fadi',3,31000),(7,'Galia',3,33000),(8,'Hadar',4,26000);
CREATE TABLE d1121_credits (acct TEXT, dt TEXT, amt REAL);
INSERT INTO d1121_credits VALUES ('A','2026-01-05',100),('A','2026-01-20',50),('A','2026-02-03',200),('B','2026-02-10',70),('B','2026-04-01',30);
CREATE TABLE d1121_debits (acct TEXT, dt TEXT, amt REAL);
INSERT INTO d1121_debits VALUES ('A','2026-01-07',40),('A','2026-03-02',60),('B','2026-02-11',20),('B','2026-03-15',45),('B','2026-04-02',10);
CREATE TABLE d1121_meas (id INTEGER, measured_at TEXT, value REAL);
INSERT INTO d1121_meas VALUES (1,'2026-07-10 09:00',10.5),(2,'2026-07-10 11:30',20),(3,'2026-07-10 08:00',5.25),(4,'2026-07-10 15:00',8),(5,'2026-07-10 17:45',3),(6,'2026-07-11 10:00',40),(7,'2026-07-11 12:00',2.5),(8,'2026-07-12 07:15',9),(9,'2026-07-12 22:00',1),(10,'2026-07-12 13:00',6),(11,'2026-07-12 14:00',4),(12,'2026-07-12 20:00',7);
CREATE TABLE d1121_search_freq (searches INTEGER, num_users INTEGER);
INSERT INTO d1121_search_freq VALUES (1,2),(2,2),(3,1),(4,1),(6,3),(9,1);
CREATE TABLE d1121_user_actions (user_id INTEGER, event_date TEXT, event_type TEXT);
INSERT INTO d1121_user_actions VALUES (1,'2026-05-03','login'),(1,'2026-06-10','like'),(1,'2026-07-02','comment'),(1,'2026-07-20','login'),(2,'2026-05-15','login'),(2,'2026-07-04','login'),(2,'2026-08-09','like'),(3,'2026-06-01','login'),(3,'2026-06-28','like'),(3,'2026-07-14','comment'),(3,'2026-08-30','login'),(4,'2026-06-05','login'),(4,'2026-08-02','login'),(5,'2026-07-01','login'),(5,'2026-08-15','like'),(5,'2026-08-16','like'),(5,'2026-09-01','login'),(6,'2026-08-31','login'),(6,'2026-09-01','comment'),(6,'2026-09-30','like');
CREATE TABLE d1121_stadium (id INTEGER, visit_date TEXT, people INTEGER);
INSERT INTO d1121_stadium VALUES (1,'2026-01-01',10),(2,'2026-01-02',109),(3,'2026-01-03',150),(4,'2026-01-04',99),(5,'2026-01-05',145),(7,'2026-01-07',199),(8,'2026-01-08',188),(9,'2026-01-09',100),(10,'2026-01-10',95),(12,'2026-01-12',120),(13,'2026-01-13',130),(14,'2026-01-14',140);
CREATE TABLE d1121_logins (user_id INTEGER, login_date TEXT);
INSERT INTO d1121_logins VALUES (1,'2026-10-01'),(1,'2026-10-02'),(1,'2026-10-02'),(1,'2026-10-03'),(1,'2026-10-07'),(1,'2026-10-08'),(2,'2026-10-01'),(2,'2026-10-03'),(2,'2026-10-04'),(2,'2026-10-10'),(2,'2026-10-11'),(3,'2026-09-29'),(3,'2026-09-30'),(3,'2026-10-01'),(3,'2026-10-02'),(3,'2026-10-20'),(3,'2026-10-21'),(3,'2026-10-22'),(3,'2026-10-23');
CREATE TABLE d1121_cust (cid INTEGER, name TEXT);
INSERT INTO d1121_cust VALUES (1,'Avi'),(2,'Bat'),(3,'Gal'),(4,'Dor'),(5,'Hen');
CREATE TABLE d1121_ord (oid INTEGER, cid INTEGER, odate TEXT);
INSERT INTO d1121_ord VALUES (1,1,'2026-07-05'),(2,1,'2026-10-12'),(3,2,'2026-08-20'),(4,3,'2026-09-30'),(5,3,'2026-10-01'),(6,4,'2026-07-01'),(7,4,'2026-07-02'),(8,5,'2026-11-03');
-- 2026-11-22
CREATE TABLE d1122_shipments (shipment_id INTEGER, warehouse TEXT, due_date TEXT, delivered_date TEXT);
INSERT INTO d1122_shipments VALUES (1,'Haifa','2026-11-03','2026-11-02'),(2,'Haifa','2026-11-05','2026-11-05'),(3,'Haifa','2026-11-07','2026-11-09'),(4,'Haifa','2026-11-10',NULL),(5,'Haifa','2026-11-12','2026-11-11'),(6,'Ashdod','2026-11-02','2026-11-01'),(7,'Ashdod','2026-11-04','2026-11-04'),(8,'Ashdod','2026-11-06','2026-11-05'),(9,'Ashdod','2026-11-09','2026-11-12'),(10,'Eilat','2026-11-03','2026-11-02'),(11,'Eilat','2026-11-05','2026-11-04'),(12,'Eilat','2026-11-08','2026-11-10'),(13,'Eilat','2026-11-11',NULL),(14,'Beer Sheva','2026-11-02','2026-11-02'),(15,'Beer Sheva','2026-11-06','2026-11-05'),(16,'Beer Sheva','2026-11-09','2026-11-08'),(17,'Tiberias','2026-11-01','2026-10-31'),(18,'Tiberias','2026-11-04','2026-11-03'),(19,'Tiberias','2026-11-07','2026-11-07'),(20,'Tiberias','2026-11-10','2026-11-13');
CREATE TABLE d1122_products (product_id INTEGER, name TEXT, category TEXT, price REAL, discount_pct REAL);
INSERT INTO d1122_products VALUES (1,'USB-C Cable','Accessories',39.90,NULL),(2,'Laptop Stand','Accessories',89.00,25),(3,'Mouse Pad','Accessories',24.50,NULL),(4,'Webcam HD','Video',129.00,50),(5,'Ring Light','Video',64.90,20),(6,'Mic Arm','Audio',79.00,40),(7,'Headset Pro','Audio',199.00,NULL),(8,'Cable Tidy','Accessories',12.00,10),(9,'Tripod Mini','Video',54.00,0),(10,'Pop Filter','Audio',32.00,NULL);
CREATE TABLE d1122_appointments (appt_id INTEGER, doctor TEXT, status TEXT, appt_date TEXT);
INSERT INTO d1122_appointments VALUES (1,'Dr. Levi','completed','2026-10-01'),(2,'Dr. Levi','completed','2026-10-02'),(3,'Dr. Levi','no_show','2026-10-03'),(4,'Dr. Levi','completed','2026-10-04'),(5,'Dr. Levi','cancelled','2026-10-05'),(6,'Dr. Levi','cancelled','2026-10-06'),(7,'Dr. Cohen','completed','2026-10-01'),(8,'Dr. Cohen','completed','2026-10-02'),(9,'Dr. Cohen','completed','2026-10-03'),(10,'Dr. Cohen','no_show','2026-10-04'),(11,'Dr. Cohen','completed','2026-10-05'),(12,'Dr. Cohen','cancelled','2026-10-06'),(13,'Dr. Mizrahi','no_show','2026-10-01'),(14,'Dr. Mizrahi','completed','2026-10-02'),(15,'Dr. Mizrahi','no_show','2026-10-03'),(16,'Dr. Mizrahi','completed','2026-10-04'),(17,'Dr. Peretz','completed','2026-10-01'),(18,'Dr. Peretz','cancelled','2026-10-02'),(19,'Dr. Peretz','no_show','2026-10-03'),(20,'Dr. Peretz','cancelled','2026-10-04'),(21,'Dr. Peretz','cancelled','2026-10-05');
CREATE TABLE d1122_matches (match_id INTEGER, player TEXT, game_mode TEXT, kills INTEGER, played_on TEXT);
INSERT INTO d1122_matches VALUES (1,'NinjaFox','duel',7,'2026-09-01'),(2,'NinjaFox','duel',4,'2026-09-02'),(3,'NinjaFox','arena',10,'2026-09-03'),(4,'xx_ninja_xx','arena',3,'2026-09-03'),(5,'xx_ninja_xx','arena',NULL,'2026-09-04'),(6,'xx_ninja_xx','raid',8,'2026-09-05'),(7,'DarkNINJA','duel',5,'2026-09-05'),(8,'DarkNINJA','raid',NULL,'2026-09-06'),(9,'Viking','duel',12,'2026-09-06'),(10,'Mage99','arena',9,'2026-09-07'),(11,'Viking','raid',6,'2026-09-07'),(12,'DarkNINJA','arena',6,'2026-09-08'),(13,'NinjaFox','solo',15,'2026-09-09');
CREATE TABLE d1122_txns (transaction_id INTEGER, day TEXT, amount INTEGER);
INSERT INTO d1122_txns VALUES (8,'2026-04-02 10:00:00',150),(9,'2026-04-04 08:00:00',90),(2,'2026-04-04 16:30:00',90),(1,'2026-04-04 09:15:00',60),(3,'2026-04-02 13:00:00',100),(4,'2026-04-05 07:45:00',65),(5,'2026-04-05 18:20:00',65),(6,'2026-04-05 22:00:00',45),(7,'2026-04-06 11:00:00',30),(10,'2026-04-02 20:10:00',150);
CREATE TABLE d1122_items (item_id INTEGER, item_name TEXT, item_category TEXT);
INSERT INTO d1122_items VALUES (1,'Beanie','Hat'),(2,'Cap','Hat'),(3,'Scarf','Accessories'),(4,'Gloves','Accessories'),(5,'Thermal Jacket','Outerwear'),(6,'Umbrella','Rain Gear');
CREATE TABLE d1122_orders (order_id INTEGER, customer_id INTEGER, order_date TEXT, item_id INTEGER, quantity INTEGER);
INSERT INTO d1122_orders VALUES (1,1,'2026-11-02',1,3),(2,2,'2026-11-02',3,2),(3,3,'2026-11-03',2,1),(4,1,'2026-11-04',5,1),(5,4,'2026-11-05',4,4),(6,2,'2026-11-06',1,2),(7,5,'2026-11-07',3,5),(8,3,'2026-11-08',5,2),(9,6,'2026-11-09',2,3),(10,1,'2026-11-09',4,1),(11,4,'2026-11-10',3,2),(12,5,'2026-11-12',1,6),(13,2,'2026-11-14',5,1),(14,6,'2026-11-15',2,2);
CREATE TABLE d1122_staff_exp (employee_id INTEGER, name TEXT, experience_years INTEGER);
INSERT INTO d1122_staff_exp VALUES (1,'Khaled',3),(2,'Ali',2),(3,'John',3),(4,'Doe',2),(5,'Dana',4),(6,'Eli',4),(7,'Fay',1);
CREATE TABLE d1122_project_members (project_id INTEGER, employee_id INTEGER);
INSERT INTO d1122_project_members VALUES (1,1),(1,2),(1,3),(2,1),(2,4),(3,5),(3,6),(3,7),(4,7);
CREATE TABLE d1122_members (member_id INTEGER, name TEXT);
INSERT INTO d1122_members VALUES (1,'Alice'),(2,'Bob'),(3,'Charlie'),(4,'Dina'),(5,'Eve'),(6,'Fay'),(7,'Gil');
CREATE TABLE d1122_visits (visit_id INTEGER, member_id INTEGER, visit_date TEXT);
INSERT INTO d1122_visits VALUES (1,1,'2026-08-01'),(2,1,'2026-08-05'),(3,1,'2026-08-09'),(4,1,'2026-08-12'),(5,2,'2026-08-02'),(6,2,'2026-08-06'),(7,2,'2026-08-10'),(8,3,'2026-08-01'),(9,3,'2026-08-03'),(10,3,'2026-08-05'),(11,3,'2026-08-07'),(12,3,'2026-08-09'),(13,5,'2026-08-04'),(14,5,'2026-08-08'),(15,5,'2026-08-11'),(16,6,'2026-08-03'),(17,6,'2026-08-13'),(18,7,'2026-08-02'),(19,7,'2026-08-07'),(20,7,'2026-08-14');
CREATE TABLE d1122_purchases_v (visit_id INTEGER, charged_amount INTEGER);
INSERT INTO d1122_purchases_v VALUES (1,100),(3,60),(8,90),(9,35),(10,200),(11,45),(13,70),(16,120),(17,80),(18,55),(20,310);
CREATE TABLE d1122_staff (emp_id INTEGER, name TEXT, manager_id INTEGER);
INSERT INTO d1122_staff VALUES (1,'Noa',NULL),(2,'Omer',1),(3,'Pnina',1),(4,'Ron',2),(5,'Sigal',2),(6,'Tal',3),(7,'Uri',4),(8,'Vered',4),(9,'Yoav',5),(10,'Zohar',6),(11,'Hila',1);
CREATE TABLE d1122_product_spend (category TEXT, product TEXT, user_id INTEGER, spend REAL, transaction_date TEXT);
INSERT INTO d1122_product_spend VALUES ('appliance','Fridge',1,800,'2022-03-05'),('appliance','Fridge',2,500,'2022-07-19'),('appliance','Blender',3,120,'2022-01-10'),('appliance','Blender',4,130,'2022-09-09'),('appliance','Toaster',5,90,'2022-05-05'),('appliance','Toaster',6,400,'2023-02-02'),('appliance','Oven',7,700,'2022-11-11'),('appliance','Oven',8,650,'2021-12-31'),('appliance','Oven',9,100,'2022-12-31'),('electronics','Phone',10,900,'2022-02-02'),('electronics','Phone',11,700,'2022-06-06'),('electronics','Tablet',12,600,'2022-04-04'),('electronics','Tablet',13,650,'2022-08-08'),('electronics','Camera',14,1300,'2022-10-10'),('electronics','Camera',15,300,'2023-01-01'),('electronics','Watch',16,200,'2022-03-03'),('electronics','Watch',17,250,'2022-12-12');
CREATE TABLE d1122_medal_users (user_id INTEGER, mail TEXT, name TEXT);
INSERT INTO d1122_medal_users VALUES (1,'sara@mail.test','Sara'),(2,'bob@mail.test','Bob'),(3,'alice@mail.test','Alice'),(4,'quinn@mail.test','Quinn'),(5,'dan@mail.test','Dan'),(6,'eli@mail.test','Eli'),(7,'fay@mail.test','Fay'),(8,'gus@mail.test','Gus'),(9,'hana@mail.test','Hana');
CREATE TABLE d1122_medal_contests (contest_id INTEGER, gold_medal INTEGER, silver_medal INTEGER, bronze_medal INTEGER);
INSERT INTO d1122_medal_contests VALUES (190,1,2,3),(191,4,3,5),(192,1,3,6),(193,2,4,5),(194,4,5,7),(196,1,7,8),(197,2,8,4),(198,6,8,7),(199,2,1,9);
CREATE TABLE d1122_hackers (hacker_id INTEGER, name TEXT);
INSERT INTO d1122_hackers VALUES (1,'Ari'),(2,'Bea'),(3,'Cal'),(4,'Dov'),(5,'Eve');
CREATE TABLE d1122_submissions (submission_date TEXT, submission_id INTEGER, hacker_id INTEGER, score INTEGER);
INSERT INTO d1122_submissions VALUES ('2026-10-01',1,1,20),('2026-10-01',2,1,35),('2026-10-01',3,2,10),('2026-10-01',4,3,50),('2026-10-01',5,4,0),('2026-10-02',6,1,40),('2026-10-02',7,2,15),('2026-10-02',8,2,25),('2026-10-02',9,3,60),('2026-10-02',10,3,5),('2026-10-02',11,5,30),('2026-10-03',12,1,45),('2026-10-03',13,2,55),('2026-10-03',14,3,70),('2026-10-03',15,3,80),('2026-10-03',16,4,10),('2026-10-04',17,1,90),('2026-10-04',18,3,20),('2026-10-04',19,5,35),('2026-10-04',20,5,65),('2026-10-05',21,1,25),('2026-10-05',22,1,85),('2026-10-05',23,3,30),('2026-10-05',24,5,40),('2026-10-06',25,3,100),('2026-10-06',26,5,45);
CREATE TABLE d1122_wh_actions (action_id INTEGER, warehouse TEXT, action TEXT, quantity INTEGER, action_ts TEXT);
INSERT INTO d1122_wh_actions VALUES (1,'Rotterdam','load',100,'2026-06-10 08:00:00'),(2,'Rotterdam','unload',40,'2026-06-12 09:00:00'),(3,'Rotterdam','load',70,'2026-06-14 10:00:00'),(4,'Rotterdam','unload',120,'2026-06-15 12:00:00'),(5,'Rotterdam','load',30,'2026-06-16 01:00:00'),(6,'Singapore','load',50,'2026-06-01 07:00:00'),(7,'Singapore','load',50,'2026-06-05 07:00:00'),(8,'Singapore','unload',80,'2026-06-15 23:59:59'),(9,'Singapore','unload',20,'2026-06-17 10:00:00'),(10,'Chicago','load',200,'2026-06-16 00:00:00'),(11,'Dubai','load',60,'2026-06-02 11:00:00'),(12,'Dubai','unload',60,'2026-06-03 11:00:00'),(13,'Dubai','load',10,'2026-06-16 00:00:00');
CREATE TABLE d1122_purchases (purchase_id INTEGER, customer_id INTEGER, purchase_date TEXT);
INSERT INTO d1122_purchases VALUES (1,1,'2026-06-01'),(2,1,'2026-06-20'),(3,1,'2026-08-10'),(4,1,'2026-09-15'),(5,1,'2026-10-10'),(6,2,'2026-05-01'),(7,2,'2026-05-15'),(8,2,'2026-06-01'),(9,3,'2026-03-01'),(10,3,'2026-05-15'),(11,3,'2026-08-01'),(12,4,'2026-07-01'),(13,4,'2026-08-01'),(14,4,'2026-08-31'),(15,5,'2026-10-01'),(16,6,'2026-01-10'),(17,6,'2026-02-20'),(18,6,'2026-02-20'),(19,6,'2026-10-25');
CREATE TABLE d1122_hires (emp_id INTEGER, dept TEXT, hire_date TEXT, salary INTEGER);
INSERT INTO d1122_hires VALUES (1,'Eng','2024-01-10',100),(2,'Eng','2024-03-01',120),(3,'Eng','2024-03-01',90),(4,'Eng','2025-02-01',140),(5,'Sales','2023-05-05',70),(6,'Sales','2024-06-06',80),(7,'Sales','2025-07-07',65),(8,'Ops','2022-02-02',60),(9,'Ops','2023-03-03',60),(10,'Ops','2023-03-03',75),(11,'Ops','2024-04-04',55);
-- 2026-11-23
CREATE TABLE d1123_followers (user_id INTEGER, follower_id INTEGER);
INSERT INTO d1123_followers VALUES (1,5),(1,6),(1,7),(1,8),(2,5),(2,6),(3,7),(4,5),(4,6),(4,7),(9,1),(10,1),(10,2);
CREATE TABLE d1123_contacts (contact_id INTEGER, full_name TEXT, email TEXT);
INSERT INTO d1123_contacts VALUES (1,'Dana','dana@x.com'),(2,'Dan','DANA@x.com'),(3,'Ron','ron@x.com'),(4,'Lee',NULL),(5,'Noa',NULL),(6,'Dana L','dana@x.com'),(7,'Yael','yael@y.org'),(8,'Yael B','yael@y.org'),(9,'Omer','omer@z.net');
CREATE TABLE d1123_claims (claim_id INTEGER, patient_id INTEGER, amount INTEGER, paid_date TEXT);
INSERT INTO d1123_claims VALUES (1,101,50,'2026-03-02'),(2,101,400,NULL),(3,102,1200,'2026-03-10'),(4,102,99,'2026-03-11'),(5,103,100,NULL),(6,103,2500,'2026-04-01'),(7,104,NULL,NULL),(8,104,999,'2026-04-03'),(9,105,1000,NULL),(10,105,75,NULL),(11,106,300,'2026-04-05'),(12,101,20,NULL);
CREATE TABLE d1123_matches (match_id INTEGER, player TEXT, game TEXT, score INTEGER, played_on TEXT);
INSERT INTO d1123_matches VALUES (1,'ann','chess',1200,'2026-10-01'),(2,'bob','chess',1350,'2026-10-02'),(3,'ann','chess',1300,'2026-10-05'),(4,'cat','chess',1100,'2026-10-06'),(5,'dan','chess',NULL,'2026-10-07'),(6,'dan','go',50,'2026-10-01'),(7,'eli','go',70,'2026-10-03'),(8,'ann','racing',300,'2026-10-02'),(9,'bob','racing',280,'2026-10-03'),(10,'bob','racing',310,'2026-10-04'),(11,'cat','racing',305,'2026-10-05'),(12,'dan','racing',290,'2026-10-06'),(13,'cat','puzzle',10,'2026-10-01'),(14,'cat','puzzle',12,'2026-10-02'),(15,'cat','puzzle',12,'2026-10-03');
CREATE TABLE d1123_drivers (driver_id INTEGER, driver_name TEXT);
INSERT INTO d1123_drivers VALUES (1,'Avi'),(2,'Bella'),(3,'Gil'),(4,'Dor'),(5,'Hila'),(6,'Noam'),(7,'Tal');
CREATE TABLE d1123_trips (trip_id INTEGER, driver_id INTEGER, trip_date TEXT, distance_km INTEGER, fuel_l INTEGER);
INSERT INTO d1123_trips VALUES (1,1,'2026-02-01',100,10),(2,1,'2026-05-01',90,10),(3,1,'2026-08-01',120,10),(4,1,'2026-11-01',110,10),(5,1,'2025-09-09',10,10),(6,2,'2026-03-01',80,8),(7,2,'2026-09-01',60,8),(8,3,'2026-01-10',100,10),(9,3,'2026-03-10',90,10),(10,4,'2026-01-15',50,10),(11,4,'2026-07-15',50,10),(12,5,'2026-06-30',200,20),(13,5,'2026-07-01',150,10),(14,5,'2026-12-31',120,10),(15,6,'2026-04-10',30,10),(16,6,'2026-10-10',40,10),(17,7,'2026-08-08',70,10);
CREATE TABLE d1123_orders (order_id INTEGER, customer_id INTEGER, ordered_at TEXT, rating INTEGER);
INSERT INTO d1123_orders VALUES (1,1,'2026-09-01 12:00:00',5),(2,1,'2026-09-02 19:30:00',4),(3,1,'2026-09-03 13:59:00',NULL),(4,1,'2026-09-04 20:59:00',5),(5,1,'2026-09-05 15:00:00',NULL),
(6,2,'2026-09-01 14:00:00',5),(7,2,'2026-09-02 21:00:00',5),(8,2,'2026-09-03 18:00:00',5),(9,2,'2026-09-04 11:00:00',5),
(10,3,'2026-09-01 12:15:00',4),(11,3,'2026-09-02 18:45:00',4),(12,3,'2026-09-03 13:00:00',NULL),
(13,4,'2026-09-01 12:00:00',5),(14,4,'2026-09-02 19:00:00',NULL),(15,4,'2026-09-03 20:00:00',NULL),
(16,5,'2026-09-01 12:00:00',5),(17,5,'2026-09-02 19:00:00',5),
(18,6,'2026-09-01 12:00:00',4),(19,6,'2026-09-02 12:30:00',3),(20,6,'2026-09-03 19:00:00',4),(21,6,'2026-09-04 10:59:00',4),
(22,7,'2026-09-01 11:30:00',4),(23,7,'2026-09-02 12:30:00',NULL),(24,7,'2026-09-03 18:30:00',5),(25,7,'2026-09-04 19:30:00',4),(26,7,'2026-09-05 09:00:00',NULL),(27,7,'2026-09-06 22:00:00',NULL);
CREATE TABLE d1123_emp_pay (emp_id INTEGER, dept TEXT, salary INTEGER);
INSERT INTO d1123_emp_pay VALUES (1,'Eng',100),(2,'Eng',120),(3,'Eng',120),(4,'Eng',90),(15,'Eng',NULL),(5,'Sales',70),(6,'Sales',70),(7,'Ops',60),(8,'Ops',80),(9,'Ops',80),(10,'Ops',60),(11,'HR',55),(12,'Data',150),(13,'Data',140),(14,'Data',140);
CREATE TABLE d1123_subs (user_id INTEGER, signup_date TEXT, upgraded_date TEXT);
INSERT INTO d1123_subs VALUES (1,'2026-08-03','2026-08-10'),(2,'2026-08-15','2026-08-23'),(3,'2026-08-20',NULL),(4,'2026-08-31','2026-09-02'),(5,'2026-09-01','2026-09-01'),(6,'2026-09-10','2026-10-01'),(7,'2026-09-12',NULL),(8,'2026-09-30','2026-10-05'),(9,'2026-09-30',NULL),(10,'2026-10-02','2026-10-03');
CREATE TABLE d1123_clients (client_id INTEGER, name TEXT);
INSERT INTO d1123_clients VALUES (1,'Acme'),(2,'Beta'),(3,'Cora'),(4,'Dyno'),(5,'Ezra');
CREATE TABLE d1123_invoices (invoice_id INTEGER, client_id INTEGER, amount INTEGER, paid_on TEXT);
INSERT INTO d1123_invoices VALUES (1,1,500,'2026-05-01'),(2,1,300,NULL),(3,2,700,NULL),(4,2,200,NULL),(5,3,100,'2026-06-01'),(6,4,50,NULL),(7,3,400,'2026-07-01');
CREATE TABLE d1123_logins (user_id INTEGER, login_date TEXT);
INSERT INTO d1123_logins VALUES (1,'2026-10-01'),(1,'2026-10-02'),(1,'2026-10-03'),(1,'2026-10-03'),(1,'2026-10-05'),(1,'2026-10-06'),(2,'2026-10-01'),(2,'2026-10-03'),(2,'2026-10-05'),(3,'2026-10-10'),(3,'2026-10-11'),(3,'2026-10-12'),(3,'2026-10-13'),(3,'2026-10-14'),(3,'2026-10-16'),(3,'2026-10-17'),(4,'2026-10-01'),(4,'2026-10-02'),(4,'2026-10-04'),(4,'2026-10-05'),(5,'2026-10-30'),(5,'2026-10-31'),(5,'2026-11-01'),(5,'2026-11-02'),(6,'2026-10-20');
CREATE TABLE d1123_rest_sales (restaurant TEXT, month TEXT, sales INTEGER);
INSERT INTO d1123_rest_sales VALUES ('Falafel House','2026-05',1000),('Falafel House','2026-06',1200),('Falafel House','2026-07',900),('Falafel House','2026-09',1500),('Falafel House','2026-10',1500),('Sushi Bar','2026-06',0),('Sushi Bar','2026-07',500),('Sushi Bar','2026-08',600),('Pasta Co','2026-08',800);
CREATE TABLE d1123_monthly_sales (sale_id INTEGER, sale_date TEXT, amount INTEGER);
INSERT INTO d1123_monthly_sales VALUES (1,'2025-11-05',100),(2,'2025-11-20',50),(3,'2025-12-15',200),(4,'2026-01-10',300),(5,'2026-02-02',80),(6,'2026-02-27',20),(7,'2026-04-18',400),(8,'2026-05-09',150);
CREATE TABLE d1123_product_sales (sale_id INTEGER, product TEXT, sale_date TEXT, revenue INTEGER);
INSERT INTO d1123_product_sales VALUES (1,'Widget','2026-10-01',100),(2,'Widget','2026-10-01',50),(3,'Widget','2026-10-03',200),(4,'Widget','2026-10-07',50),(5,'Gadget','2026-10-02',300),(6,'Gadget','2026-10-02',100),(7,'Gadget','2026-10-05',100),(8,'Gizmo','2026-10-04',70);
CREATE TABLE d1123_td_drivers (driver_id INTEGER, driver_name TEXT, fuel_type TEXT, accidents INTEGER);
INSERT INTO d1123_td_drivers VALUES (1,'d1','Diesel',0),(2,'d2','Diesel',1),(3,'d3','Diesel',0),(4,'d4','Electric',2),(5,'d5','Electric',1),(6,'d6','Electric',1),(7,'d7','Petrol',0);
CREATE TABLE d1123_td_trips (trip_id INTEGER, driver_id INTEGER, distance_km INTEGER, rating INTEGER);
INSERT INTO d1123_td_trips VALUES (1,1,100,4),(2,1,50,5),(3,2,200,5),(4,2,100,4),(5,3,80,3),(6,4,120,5),(7,4,80,5),(8,5,200,5),(9,7,60,4);
-- 2026-11-24
CREATE TABLE d1124_contacts (contact_id INTEGER, full_name TEXT, city TEXT, phone TEXT);
INSERT INTO d1124_contacts VALUES (1,'Dana Levi','Haifa','050-111'),(2,'Dana Levi','Haifa','050-112'),(3,'Dana Levi','Tel Aviv','050-113'),(4,'Omer Katz','Haifa','050-114'),(5,'Omer Katz','Haifa','050-115'),(6,'Omer Katz','Haifa','050-116'),(7,'Noa Peretz','Eilat','050-117'),(8,'Noa Peretz','Eilat','050-118'),(9,'Yoav Dan','Eilat','050-119'),(10,'Lior Azar','Haifa',NULL),(11,'Lior Azar','Haifa',NULL);
CREATE TABLE d1124_app_users (user_id INTEGER, country TEXT, signup_date TEXT, email TEXT, is_premium INTEGER);
INSERT INTO d1124_app_users VALUES (1,'IL','2026-01-05','a@x.com',1),(2,'IL','2026-01-09',NULL,0),(3,'IL','2026-02-11','c@x.com',0),(4,'IL','2026-03-01','d@x.com',1),(5,'US','2026-01-20','e@x.com',0),(6,'US','2026-02-02',NULL,0),(7,'US','2026-02-14',NULL,1),(8,'FR','2026-03-03','h@x.com',1),(9,'DE','2026-03-08','i@x.com',0),(10,'DE','2026-03-09','j@x.com',0),(11,'DE','2026-04-01',NULL,1),(12,'DE','2026-04-02','l@x.com',0);
CREATE TABLE d1124_it_emps (emp_id INTEGER, name TEXT, dept TEXT, salary INTEGER, hire_date TEXT, bonus INTEGER);
INSERT INTO d1124_it_emps VALUES (1,'Aviv','Data',12000,'2024-03-01',3500),(2,'Bar','Data',11000,'2023-12-31',5000),(3,'Carmel','Cloud',14000,'2025-01-15',NULL),(4,'Dor','Cloud',9000,'2024-06-10',7000),(5,'Eden','Cloud',15500,'2025-07-01',0),(6,'Fadi','Security',16000,'2025-02-02',4000),(7,'Gal','Data',10000,'2024-01-01',5000),(8,'Hila','Data',8000,'2026-01-10',NULL),(9,'Idan','Cloud',12000,'2026-02-20',3000),(10,'Julia','Data',13000,'2025-09-09',2500);
CREATE TABLE d1124_menu (item_id INTEGER, item TEXT, category TEXT, price INTEGER);
INSERT INTO d1124_menu VALUES (1,'Falafel','Main',42),(2,'Shawarma','Main',58),(3,'Burger','Main',58),(4,'Salad','Starter',32),(5,'Soup','Starter',28),(6,'Hummus','Starter',32),(7,'Baklava','Dessert',24),(8,'Ice Cream','Dessert',NULL),(9,'Kunafa','Dessert',24),(10,'Cake','Dessert',22);
CREATE TABLE d1124_payments (pay_id INTEGER, method TEXT, amount INTEGER, fee INTEGER, status TEXT);
INSERT INTO d1124_payments VALUES (1,'card',500,10,'ok'),(2,'card',300,NULL,'ok'),(3,'card',200,5,'failed'),(4,'paypal',400,8,'ok'),(5,'paypal',650,9,'ok'),(6,'paypal',150,3,'ok'),(7,'bank',1000,NULL,'ok'),(8,'bank',700,0,'refunded'),(9,'bank',100,2,'ok'),(10,'crypto',60,1,'failed');
CREATE TABLE d1124_az_products (product_id INTEGER, category TEXT);
INSERT INTO d1124_az_products VALUES (1,'Compute'),(2,'Compute'),(3,'Storage'),(4,'Network'),(5,'Network'),(6,'AI');
CREATE TABLE d1124_az_contracts (contract_id INTEGER, customer_id INTEGER, product_id INTEGER, monthly_fee INTEGER);
INSERT INTO d1124_az_contracts VALUES (1,101,1,100),(2,101,3,40),(3,101,4,30),(4,101,6,200),(5,102,1,90),(6,102,2,60),(7,102,3,45),(8,102,4,25),(9,103,2,70),(10,103,3,50),(11,103,5,35),(12,103,6,180),(13,104,1,110),(14,104,1,115),(15,104,3,40),(16,104,4,30),(17,104,6,210),(18,105,6,150),(19,106,1,95),(20,106,3,42),(21,106,4,28),(22,106,5,33),(23,106,6,190);
CREATE TABLE d1124_day_orders (order_id INTEGER, customer_id INTEGER, order_date TEXT);
INSERT INTO d1124_day_orders VALUES (1,1,'2026-10-01'),(2,1,'2026-10-02'),(3,1,'2026-10-02'),(4,1,'2026-10-03'),(5,1,'2026-10-10'),(6,2,'2026-10-05'),(7,2,'2026-10-07'),(8,2,'2026-10-09'),(9,3,'2026-10-30'),(10,3,'2026-10-31'),(11,3,'2026-11-01'),(12,4,'2026-10-12'),(13,4,'2026-10-12'),(14,5,'2026-11-02'),(15,5,'2026-11-03');
CREATE TABLE d1124_staff (emp_id INTEGER, name TEXT, dept TEXT, salary INTEGER);
INSERT INTO d1124_staff VALUES (1,'Ari','A',100),(2,'Bina','A',200),(3,'Chen','A',300),(4,'Dani','B',50),(5,'Eli','B',50),(6,'Fay','B',80),(7,'Guy','B',90),(8,'Hen','C',70),(9,'Ido','D',10),(10,'Jo','D',NULL),(11,'Kim','D',30);
CREATE TABLE d1124_members (member_id INTEGER, country TEXT, joined TEXT);
INSERT INTO d1124_members VALUES (1,'IL','2026-01-02'),(2,'IL','2026-01-15'),(3,'IL','2026-02-01'),(4,'US','2026-01-20'),(5,'US','2026-02-10'),(6,'US','2026-03-05'),(7,'US','2026-03-06'),(8,'UK','2026-02-02'),(9,'UK','2026-02-03'),(10,'JP','2026-04-01');
CREATE TABLE d1124_member_posts (post_id INTEGER, member_id INTEGER, posted_at TEXT);
INSERT INTO d1124_member_posts VALUES (1,1,'2026-02-01'),(2,1,'2026-02-05'),(3,2,'2026-02-07'),(4,4,'2026-03-01'),(5,5,'2026-03-02'),(6,6,'2026-03-03'),(7,6,'2026-03-04'),(8,6,'2026-03-09'),(9,8,'2026-03-10'),(10,9,'2026-03-11');
CREATE TABLE d1124_sales_lines (sale_id INTEGER, sale_date TEXT, amount INTEGER);
INSERT INTO d1124_sales_lines VALUES (1,'2026-09-03',500),(2,'2026-09-28',300),(3,'2026-10-15',400),(4,'2026-11-02',250);
CREATE TABLE d1124_refunds (refund_id INTEGER, refund_date TEXT, amount INTEGER);
INSERT INTO d1124_refunds VALUES (1,'2026-10-20',100),(2,'2026-10-31',50),(3,'2026-12-01',75);
CREATE TABLE d1124_user_actions (user_id INTEGER, event_type TEXT, event_date TEXT);
INSERT INTO d1124_user_actions VALUES (1,'post','2026-08-03'),(1,'like','2026-09-02'),(1,'comment','2026-09-20'),(1,'post','2026-10-11'),(1,'comment','2026-11-05'),(2,'post','2026-08-15'),(2,'post','2026-09-09'),(2,'post','2026-11-21'),(3,'impression','2026-08-12'),(3,'post','2026-09-14'),(3,'impression','2026-10-03'),(3,'post','2026-11-08'),(4,'post','2026-09-01'),(4,'post','2026-10-02'),(5,'like','2026-08-20'),(5,'like','2026-10-25'),(5,'like','2026-11-30'),(6,'comment','2026-09-30'),(6,'comment','2026-10-01'),(6,'comment','2026-11-17'),(7,'post','2026-10-10'),(7,'post','2026-11-10'),(8,'post','2026-08-28');
CREATE TABLE d1124_region_sales (rep_id INTEGER, rep TEXT, region TEXT, revenue INTEGER);
INSERT INTO d1124_region_sales VALUES (1,'Ann','North',900),(2,'Ben','North',900),(3,'Cal','North',800),(4,'Dee','North',700),(5,'Eli','South',600),(6,'Fay','South',550),(7,'Gus','South',550),(8,'Hal','South',500),(9,'Ira','East',300),(10,'Joe','West',400),(11,'Kay','West',400),(12,'Lou','West',400);
CREATE TABLE d1124_cat_sales (sale_month TEXT, category TEXT, revenue INTEGER);
INSERT INTO d1124_cat_sales VALUES ('2026-06','Toys',1000),('2026-07','Toys',1200),('2026-08','Toys',900),('2026-09','Toys',950),('2026-10','Toys',800),('2026-06','Books',500),('2026-07','Books',500),('2026-08','Books',450),('2026-09','Books',600),('2026-10','Books',590),('2026-06','Games',300),('2026-07','Games',350),('2026-08','Games',400),('2026-09','Games',420),('2026-10','Games',430);
CREATE TABLE d1124_stock_px (ticker TEXT, trade_date TEXT, close_px REAL);
INSERT INTO d1124_stock_px VALUES ('AAA','2026-11-02',10),('AAA','2026-11-03',11),('AAA','2026-11-04',12),('AAA','2026-11-05',11),('AAA','2026-11-06',12),('AAA','2026-11-09',13),('AAA','2026-11-10',14),('AAA','2026-11-11',13),('BBB','2026-11-02',20),('BBB','2026-11-03',19),('BBB','2026-11-04',18),('BBB','2026-11-05',18),('BBB','2026-11-06',19),('CCC','2026-11-02',5),('CCC','2026-11-03',5),('CCC','2026-11-04',5);
CREATE TABLE d1124_clicks (user_id INTEGER, click_ts TEXT, page TEXT);
INSERT INTO d1124_clicks VALUES (1,'2026-11-10 09:00:00','home'),(1,'2026-11-10 09:10:00','search'),(1,'2026-11-10 09:40:00','item'),(1,'2026-11-10 10:30:00','home'),(1,'2026-11-10 10:35:00','cart'),(2,'2026-11-10 08:00:00','home'),(2,'2026-11-11 08:00:00','home'),(3,'2026-11-10 12:00:00','home'),(3,'2026-11-10 12:05:00','item'),(3,'2026-11-10 12:31:00','cart'),(3,'2026-11-10 12:50:00','pay'),(3,'2026-11-10 13:21:00','home'),(3,'2026-11-10 13:25:00','search');
-- 2026-11-25
CREATE TABLE d1125_products (product_id INTEGER PRIMARY KEY, name TEXT, description TEXT);
INSERT INTO d1125_products VALUES (1,'Laptop','Laptop 14 inch SN1234-5678 refurbished'),(2,'Mouse','Mouse wireless sn1234-5678'),(3,'Cable','Cable USB-C SN123-4567'),(4,'Dock','Dock station SN9876-1234'),(5,'Hub','Hub 7 ports SN12345-6789'),(6,'Phone','Phone replaced SN2468-1357 old SN1111-2222'),(7,'Camera','Camera SN1234-56789 boxed'),(8,'Monitor','Monitor XSN1234-5678 grade A'),(9,'Keyboard','Keyboard SN4321-8765 SN'),(10,'Printer',NULL),(11,'Tablet','Tablet SN1234-567A new');
CREATE TABLE d1125_staff (employee_id INTEGER PRIMARY KEY, name TEXT, dept TEXT);
INSERT INTO d1125_staff VALUES (1,'Dana','Sales'),(2,'Eli','Sales'),(3,'Gil','Product'),(4,'Hila','Product'),(5,'Ido','Ops'),(6,'Noa','Ops');
CREATE TABLE d1125_meetings (meeting_id INTEGER PRIMARY KEY, employee_id INTEGER, meeting_date TEXT, hours REAL);
INSERT INTO d1125_meetings VALUES (1,1,'2026-11-02',8),(2,1,'2026-11-03',7),(3,1,'2026-11-05',6.5),(4,1,'2026-11-09',10),(5,1,'2026-11-13',10),(6,1,'2026-11-16',9),(7,1,'2026-11-18',8),(8,1,'2026-11-20',4),(9,1,'2026-11-23',11),(10,1,'2026-11-29',11),(11,2,'2026-11-04',10),(12,2,'2026-11-08',11),(13,2,'2026-11-10',12),(14,2,'2026-11-12',10),(15,3,'2026-11-03',12),(16,3,'2026-11-06',8.5),(17,3,'2026-11-10',15),(18,3,'2026-11-17',5),(19,4,'2026-11-02',20),(20,4,'2026-11-16',10),(21,4,'2026-11-17',10),(22,4,'2026-11-24',19.5),(23,5,'2026-11-11',21),(24,5,'2026-11-24',15),(25,5,'2026-11-26',15),(26,5,'2026-11-18',2);
CREATE TABLE d1125_shifts (shift_id INTEGER PRIMARY KEY, employee_id INTEGER, shift_date TEXT, start_time TEXT, end_time TEXT);
INSERT INTO d1125_shifts VALUES (1,1,'2026-11-10','09:00','13:00'),(2,1,'2026-11-10','12:00','16:00'),(3,1,'2026-11-10','12:30','14:00'),(4,1,'2026-11-11','08:00','12:00'),(5,1,'2026-11-11','12:00','18:00'),(6,2,'2026-11-10','08:00','12:00'),(7,2,'2026-11-10','11:00','15:00'),(8,2,'2026-11-12','10:00','11:00'),(9,2,'2026-11-12','10:30','12:00'),(10,3,'2026-11-10','09:00','10:00'),(11,3,'2026-11-10','10:00','11:00'),(12,4,'2026-11-10','06:00','14:00'),(13,4,'2026-11-10','08:00','10:00'),(14,4,'2026-11-11','09:00','12:00'),(15,4,'2026-11-11','09:00','12:00'),(16,5,'2026-11-10','09:00','17:00'),(17,5,'2026-11-11','09:00','17:00');
-- 2026-11-26
CREATE TABLE d1126_claims (claim_id INTEGER PRIMARY KEY, policy_type TEXT, claim_date TEXT, amount INTEGER, status TEXT);
INSERT INTO d1126_claims VALUES (1,'Auto','2025-01-14',1200,'paid'),(2,'Auto','2025-03-02',800,'paid'),(3,'Auto','2025-06-21',5000,'rejected'),(4,'Auto','2024-12-30',9000,'paid'),(5,'Home','2025-02-11',4000,'paid'),(6,'Home','2025-08-19',NULL,'open'),(7,'Home','2025-09-05',2500,'paid'),(8,'Home','2025-12-31',3000,'open'),(9,'Life','2025-05-05',20000,'paid'),(10,'Life','2024-05-05',15000,'paid'),(11,'Travel','2025-07-07',300,'paid'),(12,'Travel','2025-07-30',450,'rejected'),(13,'Pet','2025-04-04',250,'paid'),(14,'Pet','2025-04-20',251,'open'),(15,'Pet','2025-11-11',NULL,'paid');
CREATE TABLE d1126_friendships (user_a INTEGER, user_b INTEGER);
INSERT INTO d1126_friendships VALUES (1,2),(3,1),(2,3),(4,5),(6,1);
CREATE TABLE d1126_likes (like_id INTEGER PRIMARY KEY, liker_id INTEGER, owner_id INTEGER, like_date TEXT);
INSERT INTO d1126_likes VALUES (1,1,2,'2026-11-06'),(2,2,1,'2026-11-06'),(3,4,1,'2026-11-06'),(4,3,1,'2026-11-07'),(5,1,3,'2026-11-13'),(6,1,3,'2026-11-13'),(7,5,4,'2026-11-13'),(8,6,5,'2026-11-13'),(9,2,3,'2026-11-20'),(10,3,2,'2026-11-18'),(11,6,1,'2026-11-27'),(12,1,6,'2026-11-27'),(13,4,5,'2026-11-27'),(14,1,1,'2026-11-27');
CREATE TABLE d1126_purchases (purchase_id INTEGER PRIMARY KEY, customer_id INTEGER, purchase_date TEXT, product TEXT);
INSERT INTO d1126_purchases VALUES (1,1,'2026-01-05','phone'),(2,1,'2026-01-05','case'),(3,1,'2026-02-10','charger'),(4,2,'2026-01-06','phone'),(5,2,'2026-01-20','charger'),(6,2,'2026-02-01','case'),(7,3,'2026-01-07','case'),(8,3,'2026-01-30','phone'),(9,4,'2026-02-02','phone'),(10,4,'2026-03-03','case'),(11,4,'2026-03-20','phone'),(12,4,'2026-03-21','case'),(13,5,'2026-02-14','watch'),(14,5,'2026-02-15','case'),(15,6,'2026-03-01','phone'),(16,6,'2026-04-01','phone'),(17,6,'2026-04-02','case'),(18,7,'2026-03-09','charger');
-- 2026-11-27
CREATE TABLE d1127_rush_calls (call_id INTEGER PRIMARY KEY, request_id INTEGER, call_type TEXT, created_on TEXT);
INSERT INTO d1127_rush_calls VALUES (1,101,'initial','2026-03-02 15:00:00'),(2,101,'update','2026-03-02 16:10:00'),(3,101,'update','2026-03-02 17:59:59'),(4,101,'update','2026-03-03 09:00:00'),(5,102,'initial','2026-03-02 14:59:59'),(6,102,'update','2026-03-02 15:30:00'),(7,102,'update','2026-03-02 16:45:00'),(8,103,'initial','2026-03-02 15:20:00'),(9,103,'update','2026-03-03 15:20:00'),(10,103,'update','2026-03-04 15:20:00'),(11,103,'update','2026-03-05 18:00:00'),(12,104,'initial','2026-03-04 16:00:00'),(13,104,'update','2026-03-04 16:05:00'),(14,105,'initial','2026-03-05 17:00:00'),(15,105,'update','2026-03-05 17:15:00'),(16,105,'update','2026-03-05 17:30:00'),(17,105,'update','2026-03-05 17:45:00'),(18,105,'update','2026-03-05 18:30:00'),(19,106,'initial','2026-03-06 12:00:00'),(20,106,'update','2026-03-06 13:00:00'),(21,106,'update','2026-03-06 19:00:00');
CREATE TABLE d1127_staff (worker_id INTEGER PRIMARY KEY, first_name TEXT, dept TEXT, salary INTEGER);
INSERT INTO d1127_staff VALUES (1,'Dana','ops',9000),(2,'Eli','ops',12000),(3,'Noa','dev',12000),(4,'Omer','dev',15000),(5,'Lior','hr',9000),(6,'Maya','hr',NULL),(7,'Yair','dev',NULL),(8,'Tal','ops',12000),(9,'Shir','dev',11000),(10,'Gil','hr',15000),(11,'Ron','ops',8000);
CREATE TABLE d1127_hall_events (hall_id INTEGER, start_day TEXT, end_day TEXT);
INSERT INTO d1127_hall_events VALUES (1,'2026-01-01','2026-01-03'),(1,'2026-01-03','2026-01-06'),(1,'2026-01-05','2026-01-05'),(1,'2026-01-08','2026-01-09'),(1,'2026-01-10','2026-01-12'),(1,'2026-01-11','2026-01-20'),(1,'2026-01-14','2026-01-15'),(1,'2026-01-22','2026-01-22'),(2,'2026-01-01','2026-01-10'),(2,'2026-01-02','2026-01-03'),(2,'2026-01-04','2026-01-04'),(2,'2026-01-11','2026-01-12'),(2,'2026-01-12','2026-01-12'),(2,'2026-01-30','2026-02-02'),(2,'2026-02-02','2026-02-04'),(3,'2026-03-01','2026-03-01'),(3,'2026-03-01','2026-03-01'),(3,'2026-03-03','2026-03-04'),(4,'2026-02-10','2026-02-14'),(4,'2026-02-10','2026-02-12');
-- 2026-11-28
CREATE TABLE d1128_team (emp_id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO d1128_team VALUES (1,'Avi'),(2,'Bat'),(3,'Gad'),(4,'Dina');
CREATE TABLE d1128_attendance (emp_id INTEGER, work_date TEXT, status TEXT);
INSERT INTO d1128_attendance VALUES (1,'2026-10-28','present'),(2,'2026-10-28','present'),(3,'2026-10-28','present'),(4,'2026-10-28','present'),(1,'2026-10-29','present'),(3,'2026-10-29','present'),(4,'2026-10-29','present'),(1,'2026-10-30','present'),(2,'2026-10-30','present'),(3,'2026-10-30','present'),(4,'2026-10-30','present'),(1,'2026-10-31','present'),(2,'2026-10-31','present'),(3,'2026-10-31','present'),(4,'2026-10-31','present'),(1,'2026-11-01','present'),(2,'2026-11-01','present'),(3,'2026-11-01','present'),(4,'2026-11-01','present'),(1,'2026-11-02','present'),(2,'2026-11-02','present'),(3,'2026-11-02','present'),(4,'2026-11-02','present'),(1,'2026-11-03','present'),(2,'2026-11-03','present'),(3,'2026-11-03','present'),(4,'2026-11-03','present'),(1,'2026-11-04','present'),(2,'2026-11-04','present'),(3,'2026-11-04','absent'),(4,'2026-11-04','present'),(1,'2026-11-05','present'),(2,'2026-11-05','present'),(3,'2026-11-05','present'),(4,'2026-11-05','present'),(1,'2026-11-06','present'),(1,'2026-11-06','present'),(2,'2026-11-06','present'),(3,'2026-11-06','present'),(4,'2026-11-06','present'),(1,'2026-11-07','present'),(2,'2026-11-07','present'),(3,'2026-11-07','present'),(4,'2026-11-07','present'),(1,'2026-11-08','present'),(2,'2026-11-08','present'),(3,'2026-11-08','present'),(4,'2026-11-08','present'),(1,'2026-11-09','present'),(3,'2026-11-09','present'),(4,'2026-11-09','absent'),(1,'2026-11-10','present'),(2,'2026-11-10','present'),(3,'2026-11-10','present'),(4,'2026-11-10','present'),(1,'2026-11-11','present'),(2,'2026-11-11','present'),(3,'2026-11-11','present'),(4,'2026-11-11','present'),(2,'2026-11-12','present'),(3,'2026-11-12','present'),(4,'2026-11-12','present'),(1,'2026-11-13','present'),(2,'2026-11-13','present'),(3,'2026-11-13','present'),(4,'2026-11-13','present'),(1,'2026-11-14','present'),(2,'2026-11-14','present'),(3,'2026-11-14','present'),(4,'2026-11-14','present'),(1,'2026-11-15','present'),(2,'2026-11-15','present'),(3,'2026-11-15','present'),(4,'2026-11-15','absent'),(1,'2026-11-16','present'),(2,'2026-11-16','present'),(3,'2026-11-16','present'),(4,'2026-11-16','present');
CREATE TABLE d1128_countries (code TEXT PRIMARY KEY, country_name TEXT);
INSERT INTO d1128_countries VALUES ('IL','Israel'),('DE','Germany'),('FR','France'),('BR','Brazil'),('JP','Japan');
CREATE TABLE d1128_payroll_bookings (booking_id INTEGER PRIMARY KEY, country TEXT, booked_on TEXT, status TEXT, amount REAL);
INSERT INTO d1128_payroll_bookings VALUES (1,'IL','2026-08-31',  'posted',1200.5),(2,'IL','2026-09-15','posted',800),(3,'IL','2026-09-30','posted',450.25),(4,'IL','2026-10-02','void',9000),(5,'IL','2026-10-20','void',700),(6,'DE','2026-10-05','posted',2000),(7,'DE','2026-10-28','posted',1500.75),(8,'DE','2026-10-29','void',300),(9,'DE','2026-09-01','posted',999),(10,'FR','2026-07-14','posted',640),(11,'FR','2026-11-01','void',100),(12,'BR','2026-11-02','void',500),(13,'BR','2026-11-03','void',250),(14,'JP','2026-06-30','posted',3000),(15,'JP','2026-06-01','posted',1000.4),(16,'JP','2026-05-31','posted',77);
CREATE TABLE d1128_loans (loan_id INTEGER PRIMARY KEY, branch TEXT, member_id INTEGER, loaned_on TEXT, due_on TEXT, returned_on TEXT);
INSERT INTO d1128_loans VALUES (1,'North',11,'2026-10-01','2026-10-15','2026-10-14'),(2,'North',12,'2026-10-01','2026-10-15','2026-10-16'),(3,'North',13,'2026-10-20','2026-11-03',NULL),(4,'North',14,'2026-11-10','2026-11-24',NULL),(5,'North',11,'2026-11-01','2026-11-15','2026-11-15'),(6,'South',15,'2026-10-05','2026-10-19','2026-10-30'),(7,'South',16,'2026-10-06','2026-10-20',NULL),(8,'South',17,'2026-11-18','2026-12-02',NULL),(9,'South',18,'2026-09-10','2026-09-24','2026-09-24'),(10,'East',19,'2026-10-10','2026-10-24','2026-10-23'),(11,'East',20,'2026-11-01','2026-11-15','2026-11-14'),(12,'East',21,'2026-11-20','2026-12-04',NULL),(13,'West',22,'2026-11-01','2026-11-20',NULL),(14,'West',23,'2026-10-01','2026-10-15','2026-10-25'),(15,'West',24,'2026-10-02','2026-10-16','2026-11-02'),(16,'West',25,'2026-11-05','2026-11-19','2026-11-19');
-- 2026-11-29
CREATE TABLE d1129_av_trips (trip_id INTEGER PRIMARY KEY, vehicle_id TEXT, model TEXT, miles REAL, kwh REAL, trip_date TEXT);
INSERT INTO d1129_av_trips VALUES (1,'V01','I-Pace',12.0,4.0,'2026-11-01'),(2,'V01','I-Pace',30.0,11.0,'2026-11-02'),(3,'V02','I-Pace',8.0,NULL,'2026-11-02'),(4,'V02','I-Pace',20.0,7.5,'2026-11-03'),(5,'V03','Zeekr',15.0,5.0,'2026-11-01'),(6,'V03','Zeekr',25.0,8.0,'2026-11-04'),(7,'V04','Zeekr',10.0,0,'2026-11-04'),(8,'V04','Zeekr',40.0,12.5,'2026-11-05'),(9,'V04','Zeekr',5.0,2.0,'2026-11-06'),(10,'V05','Ioniq5',22.0,6.0,'2026-11-01'),(11,'V05','Ioniq5',18.0,5.0,'2026-11-02'),(12,'V06','Pacifica',9.0,5.0,'2026-11-03'),(13,'V06','Pacifica',14.0,7.0,'2026-11-04'),(14,'V06','Pacifica',16.0,NULL,'2026-11-05'),(15,'V06','Pacifica',11.0,6.5,'2026-11-06'),(16,'V07','Pacifica',20.0,9.0,'2026-11-07');
CREATE TABLE d1129_ride_users (user_id INTEGER PRIMARY KEY, city TEXT);
INSERT INTO d1129_ride_users VALUES (1,'Phoenix'),(2,'Phoenix'),(3,'Phoenix'),(4,'Phoenix'),(5,'Phoenix'),(6,'Austin'),(7,'Austin'),(8,'Austin'),(9,'Atlanta'),(10,'Atlanta'),(11,'Atlanta'),(12,'Miami'),(13,'Miami');
CREATE TABLE d1129_ride_log (ride_id INTEGER PRIMARY KEY, user_id INTEGER, status TEXT, ride_date TEXT);
INSERT INTO d1129_ride_log VALUES (1,1,'completed','2026-10-01'),(2,1,'completed','2026-10-05'),(3,2,'completed','2026-10-02'),(4,3,'cancelled','2026-10-03'),(5,3,'cancelled','2026-10-09'),(6,4,'completed','2026-10-04'),(7,4,'cancelled','2026-10-10'),(8,6,'completed','2026-10-06'),(9,6,'completed','2026-10-07'),(10,6,'completed','2026-10-08'),(11,7,'completed','2026-10-09'),(12,9,'completed','2026-10-10'),(13,9,'completed','2026-10-11'),(14,10,'completed','2026-10-12'),(15,12,'completed','2026-10-13'),(16,12,'completed','2026-10-14'),(17,13,'completed','2026-10-15'),(18,13,'completed','2026-10-16');
CREATE TABLE d1129_riders (user_id INTEGER PRIMARY KEY, city TEXT, registered_on TEXT);
INSERT INTO d1129_riders VALUES (1,'Phoenix','2026-01-10'),(2,'Phoenix','2026-02-11'),(3,'Phoenix','2026-03-05'),(4,'Phoenix','2026-11-10'),(5,'Phoenix','2026-11-20'),(6,'Austin','2026-04-01'),(7,'Austin','2026-05-02'),(8,'Austin','2026-11-21'),(9,'Austin','2026-11-25'),(10,'Miami','2026-06-06'),(11,'Miami','2026-07-07'),(12,'Miami','2026-11-15'),(13,'Miami','2026-11-26'),(14,'Atlanta','2026-12-01');
CREATE TABLE d1129_rider_trips (trip_id INTEGER PRIMARY KEY, user_id INTEGER, trip_date TEXT);
INSERT INTO d1129_rider_trips VALUES (1,1,'2026-11-23'),(2,1,'2026-11-10'),(3,2,'2026-11-20'),(4,2,'2026-11-22'),(5,3,'2026-11-16'),(6,4,'2026-11-28'),(7,6,'2026-11-22'),(8,6,'2026-11-29'),(9,7,'2026-11-18'),(10,7,'2026-11-09'),(11,8,'2026-11-22'),(12,10,'2026-11-05'),(13,11,'2026-11-26'),(14,11,'2026-11-15'),(15,12,'2026-11-17'),(16,13,'2026-11-28'),(17,9,'2026-11-29');
-- 2026-11-30
CREATE TABLE d1130_sales_raw (sale_id INTEGER PRIMARY KEY, product_name TEXT, sale_date TEXT);
INSERT INTO d1130_sales_raw VALUES (1,'  Phone','2026-01-05'),(2,'PHONE','2026-01-20'),(3,'phone ','2026-02-03'),(4,'LCD','2026-01-11'),(5,'lcd','2026-01-31'),(6,' LcD ','2026-03-01'),(7,'Mac','2026-02-14'),(8,'  MAC','2026-02-28'),(9,'mac ','2026-02-01'),(10,'Phone','2026-01-15'),(11,'Tablet','2026-03-09'),(12,'tablet','2026-03-10'),(13,'TABLET ','2026-03-31'),(14,'Mac','2026-04-01'),(15,'Phone','2026-02-27');
CREATE TABLE d1130_points (point_id INTEGER PRIMARY KEY, x INTEGER, y INTEGER);
INSERT INTO d1130_points VALUES (1,2,8),(2,4,7),(3,2,3),(4,6,3),(5,4,9),(6,6,7),(7,2,7),(8,8,3),(9,4,3);
CREATE TABLE d1130_sessions (session_id INTEGER PRIMARY KEY, account_id INTEGER, ip TEXT, login TEXT, logout TEXT);
INSERT INTO d1130_sessions VALUES (1,1,'10.0.0.1','2026-11-01 08:00:00','2026-11-01 10:00:00'),(2,1,'10.0.0.2','2026-11-01 09:30:00','2026-11-01 09:50:00'),(3,1,'10.0.0.3','2026-11-01 09:00:00','2026-11-01 11:00:00'),(4,2,'10.0.1.1','2026-11-02 08:00:00','2026-11-02 09:00:00'),(5,2,'10.0.1.1','2026-11-02 08:30:00','2026-11-02 09:30:00'),(6,2,'10.0.1.2','2026-11-02 09:30:00','2026-11-02 10:00:00'),(7,3,'10.0.2.1','2026-11-03 12:00:00','2026-11-03 13:00:00'),(8,3,'10.0.2.2','2026-11-03 13:01:00','2026-11-03 14:00:00'),(9,4,'10.0.3.1','2026-11-04 07:00:00','2026-11-04 08:00:00'),(10,4,'10.0.3.2','2026-11-04 08:00:00','2026-11-04 09:00:00'),(11,5,'10.0.4.1','2026-11-05 20:00:00','2026-11-05 23:00:00'),(12,5,'10.0.4.2','2026-11-05 21:00:00','2026-11-05 22:00:00'),(13,5,'10.0.4.2','2026-11-05 21:00:00','2026-11-05 22:00:00'),(14,6,'10.0.5.1','2026-11-06 10:00:00','2026-11-06 11:00:00'),(15,6,'10.0.5.1','2026-11-06 12:00:00','2026-11-06 13:00:00');
-- 2026-12-01
CREATE TABLE d1201_notes (note_id INTEGER PRIMARY KEY, body TEXT);
INSERT INTO d1201_notes VALUES (1,'customer asked for a refund today'),(2,'refund refund please'),(3,'refunds are processed in 5 days'),(4,'Refund pending after chargeback review'),(5,'we issued a refund. thanks'),(6,'chargeback filed by customer'),(7,'no chargebacks this month'),(8,'please refund'),(9,'refunded yesterday'),(10,'chargeback and refund both requested'),(11,'pre-refund check'),(12,'all good');
CREATE TABLE d1201_products (product_id INTEGER PRIMARY KEY, category TEXT);
INSERT INTO d1201_products VALUES (1,'books'),(2,'books'),(3,'books'),(4,'games'),(5,'games'),(6,'games'),(7,'garden');
CREATE TABLE d1201_buys (buy_id INTEGER PRIMARY KEY, user_id INTEGER, product_id INTEGER);
INSERT INTO d1201_buys VALUES (1,10,1),(2,10,2),(3,10,3),(4,10,4),(5,20,1),(6,20,2),(7,20,2),(8,20,4),(9,20,5),(10,30,2),(11,30,3),(12,30,5),(13,30,6),(14,40,4),(15,40,5),(16,40,6),(17,40,7),(18,50,7),(19,50,1),(20,60,5),(21,60,6),(22,60,7),(23,60,3);
CREATE TABLE d1201_reqs (project_id INTEGER, skill TEXT, importance INTEGER);
INSERT INTO d1201_reqs VALUES (1,'python',5),(1,'sql',4),(1,'tableau',3),(2,'sql',5),(2,'excel',2),(3,'python',3),(3,'r',4);
CREATE TABLE d1201_skills (candidate_id INTEGER, skill TEXT, proficiency INTEGER);
INSERT INTO d1201_skills VALUES (1,'python',5),(1,'sql',5),(1,'tableau',2),(1,'excel',5),(2,'python',4),(2,'sql',4),(2,'tableau',3),(3,'python',5),(3,'sql',3),(3,'tableau',4),(4,'sql',5),(4,'excel',3),(4,'python',3),(5,'sql',4),(5,'excel',2),(5,'r',5),(6,'python',3),(6,'r',4),(7,'r',5),(7,'python',2),(8,'sql',5),(8,'excel',2);
-- 2026-12-02
CREATE TABLE d1202_requests (req_id INTEGER PRIMARY KEY, endpoint TEXT, status_code INTEGER, latency_ms INTEGER);
INSERT INTO d1202_requests VALUES (1,'/login',200,351),(2,'/login',200,174),(3,'/login',500,424),(4,'/login',503,686),(5,'/login',NULL,69),(6,'/login',200,94),(7,'/search',200,860),(8,'/search',200,568),(9,'/search',200,116),(10,'/search',404,394),(11,'/search',500,616),(12,'/cart',200,79),(13,'/cart',502,539),(14,'/cart',200,239),(15,'/cart',200,58),(16,'/pay',500,108),(17,'/pay',500,464),(18,'/pay',500,448),(19,'/home',200,91),(20,'/home',200,266),(21,'/home',404,112),(22,'/home',200,584),(23,'/home',404,454),(24,'/home',200,80),(25,'/home',200,866),(26,'/profile',200,599),(27,'/profile',500,146),(28,'/profile',200,248),(29,'/profile',200,665),(30,'/export',NULL,662),(31,'/export',200,616),(32,'/export',200,83),(33,'/export',200,610),(34,'/export',200,619),(35,'/export',200,426),(36,'/export',200,70),(37,'/export',200,246);
CREATE TABLE d1202_parking (lot_id INTEGER, car_id INTEGER, entry_time TEXT, exit_time TEXT, fee_paid REAL);
INSERT INTO d1202_parking VALUES (1,101,'2026-11-03 08:00:00','2026-11-03 10:30:00',12.5),(1,101,'2026-11-04 09:00:00','2026-11-04 09:45:00',4.0),(2,101,'2026-11-05 12:00:00','2026-11-05 15:10:00',15.0),(2,102,'2026-11-03 07:30:00','2026-11-03 17:30:00',40.0),(3,102,'2026-11-04 08:00:00','2026-11-04 12:00:00',16.0),(1,103,'2026-11-03 18:00:00','2026-11-03 19:00:00',5.0),(2,103,'2026-11-04 18:00:00','2026-11-04 19:00:00',6.0),(3,104,'2026-11-03 10:05:00','2026-11-03 10:35:00',2.5),(3,104,'2026-11-04 10:00:00','2026-11-04 10:55:00',4.5),(1,104,'2026-11-05 22:00:00','2026-11-06 01:20:00',11.0),(2,105,'2026-11-06 06:00:00','2026-11-06 06:20:00',1.5),(3,101,'2026-11-07 13:00:00','2026-11-07 13:50:00',3.5);
CREATE TABLE d1202_posts (post_id INTEGER PRIMARY KEY, user_id INTEGER, post_date TEXT);
INSERT INTO d1202_posts VALUES (1,1,'2024-02-03'),(2,1,'2024-02-03'),(3,1,'2024-02-04'),(4,1,'2024-02-05'),(5,1,'2024-02-12'),(6,1,'2024-02-20'),(7,1,'2024-02-27'),(8,1,'2024-02-28'),(9,2,'2024-02-02'),(10,2,'2024-02-09'),(11,2,'2024-02-16'),(12,2,'2024-02-23'),(13,3,'2024-02-10'),(14,3,'2024-02-11'),(15,3,'2024-02-12'),(16,3,'2024-02-13'),(17,3,'2024-02-14'),(18,3,'2024-02-15'),(19,3,'2024-02-16'),(20,3,'2024-01-30'),(21,3,'2024-01-29'),(22,4,'2024-02-01'),(23,4,'2024-02-08'),(24,4,'2024-02-15'),(25,4,'2024-02-22'),(26,4,'2024-02-29'),(27,4,'2024-02-29'),(28,5,'2024-02-06'),(29,5,'2024-02-07'),(30,5,'2024-02-07'),(31,5,'2024-02-08'),(32,5,'2024-02-21'),(33,6,'2024-02-14'),(34,6,'2024-02-14'),(35,6,'2024-02-14'),(36,6,'2024-02-14');
INSERT INTO d1202_posts VALUES (37,2,'2024-03-01'),(38,2,'2024-03-02'),(39,4,'2024-03-01');
-- 2026-12-03
CREATE TABLE d1203_stations (station_id INTEGER PRIMARY KEY, name TEXT, lat REAL, long_w REAL);
INSERT INTO d1203_stations VALUES (1,'Haifa North',32.83,34.99),(2,'Eilat Port',29.55,34.95),(3,'Safed Hill',32.96,35.50),(4,'Arad Ridge',31.26,35.21),(5,'Metula',33.28,35.58),(6,'Golan Peak',33.12,35.77),(7,'Nitzana',30.88,34.43),(8,'Beer Sheva',31.25,34.79),(9,'Unknown Buoy',NULL,34.10),(10,'Tiberias',32.79,35.53),(11,'Dead Sea South',31.05,35.38);
CREATE TABLE d1203_exams (exam_id INTEGER PRIMARY KEY, student_id INTEGER, subject TEXT, exam_date TEXT, score INTEGER);
INSERT INTO d1203_exams VALUES (1,1,'Math','2026-01-10',60),(2,1,'Math','2026-03-12',75),(3,1,'Math','2026-02-01',50),(4,1,'Physics','2026-02-05',80),(5,2,'Math','2026-01-15',90),(6,2,'Math','2026-04-15',85),(7,2,'Math','2026-02-20',95),(8,2,'Art','2026-03-03',70),(9,2,'Art','2026-05-03',88),(10,3,'Physics','2026-01-20',55),(11,3,'Physics','2026-06-20',55),(12,3,'Math','2026-02-02',40),(13,3,'Math','2026-02-09',65),(14,4,'Art','2026-03-30',92),(15,4,'Physics','2026-01-05',60),(16,4,'Physics','2026-02-05',72),(17,4,'Physics','2026-03-05',68),(18,4,'Physics','2026-04-05',74);
CREATE TABLE d1203_reviews (review_id INTEGER PRIMARY KEY, employee_id INTEGER, review_date TEXT, rating INTEGER);
INSERT INTO d1203_reviews VALUES (1,1,'2025-01-15',2),(2,1,'2025-07-15',3),(3,1,'2026-01-15',4),(4,1,'2026-07-15',5),(5,2,'2025-02-01',3),(6,2,'2025-08-01',3),(7,2,'2026-02-01',4),(8,3,'2025-03-10',1),(9,3,'2025-09-10',2),(10,3,'2026-03-10',2),(11,3,'2026-09-10',5),(12,4,'2025-06-01',4),(13,4,'2026-06-01',5),(14,5,'2024-12-01',1),(15,5,'2025-12-01',4),(16,5,'2025-06-01',2),(17,5,'2026-06-01',5),(18,6,'2025-04-04',5),(19,6,'2025-10-04',4),(20,6,'2026-04-04',3),(21,7,'2025-05-05',1),(22,7,'2025-11-05',3),(23,7,'2026-05-05',4);
-- 2026-12-04
CREATE TABLE d1204_tickets (ticket_id INTEGER PRIMARY KEY, priority TEXT, opened_at TEXT, resolved_at TEXT);
INSERT INTO d1204_tickets VALUES (1,'high','2026-03-01 08:00','2026-03-01 12:00'),(2,'high','2026-03-01 09:00','2026-03-01 16:00'),(3,'high','2026-03-02 09:00',NULL),(4,'medium','2026-03-02 10:00','2026-03-03 10:00'),(5,'medium','2026-03-02 11:00','2026-03-02 13:00'),(6,'medium','2026-03-04 09:00','2026-03-04 12:00'),(7,'low','2026-03-05 08:00','2026-03-07 08:00'),(8,'low','2026-03-08 09:00','2026-03-08 21:00'),(9,'low','2026-03-09 09:00',NULL),(10,'urgent','2026-03-06 14:00','2026-03-06 14:30'),(11,'urgent','2026-03-06 15:00',NULL);
CREATE TABLE d1204_quiz (attempt_id INTEGER PRIMARY KEY, student TEXT, score INTEGER);
INSERT INTO d1204_quiz VALUES (1,'Avi',5),(2,'Bat',12),(3,'Gal',19),(4,'Dan',40),(5,'Hila',45),(6,'Dana',52),(7,'Zeev',59),(8,'Tal',60),(9,'Yoni',61),(10,'Noa',75),(11,'Omer',79),(12,'Rami',80),(13,'Lior',85),(14,'Mor',92),(15,'Eli',100),(16,'Shir',NULL),(17,'Ben',NULL);
CREATE TABLE d1204_impr (row_id INTEGER PRIMARY KEY, campaign_id TEXT, impr_date TEXT, impressions INTEGER);
INSERT INTO d1204_impr VALUES (1,'A','2026-03-01',100),(2,'A','2026-03-01',50),(3,'A','2026-03-02',200),(4,'A','2026-03-05',90),(5,'B','2026-03-03',40),(6,'B','2026-03-04',60),(7,'B','2026-03-09',100),(8,'C','2026-03-02',500),(9,'D','2026-03-01',0),(10,'D','2026-03-02',30),(11,'E','2026-03-06',80),(12,'E','2026-03-07',70),(13,'E','2026-03-08',95),(14,'E','2026-03-10',60),(15,'F','2026-03-02',120),(16,'F','2026-03-03',90);
-- 2026-12-05
CREATE TABLE d1205_cities (state TEXT, city TEXT, PRIMARY KEY (state, city));
INSERT INTO d1205_cities VALUES ('Texas','Houston'),('Texas','Austin'),('Texas','Dallas'),('Ohio','Toledo'),('Ohio','Akron'),('Nevada','Reno'),('Oregon','Salem'),('Oregon','Bend'),('Oregon','Portland'),('Oregon','Eugene'),('Utah','Provo');
CREATE TABLE d1205_purchases (purchase_id INTEGER PRIMARY KEY, user_id INTEGER, purchase_date TEXT, amount REAL);
INSERT INTO d1205_purchases VALUES (1,11,'2026-02-27',90),(2,12,'2026-03-02',40),(3,13,'2026-03-06',120),(4,14,'2026-03-06',80.5),(5,11,'2026-03-07',15),(6,15,'2026-03-13',60),(7,12,'2026-03-14',22),(8,16,'2026-03-20',35),(9,17,'2026-03-20',45),(10,13,'2026-03-20',10),(11,14,'2026-03-30',70),(12,15,'2026-03-31',55),(13,16,'2026-04-03',200);
CREATE TABLE d1205_access_log (log_id INTEGER PRIMARY KEY, ip TEXT, status INTEGER);
INSERT INTO d1205_access_log VALUES (1,'192.168.1.10',200),(2,'256.10.0.1',404),(3,'10.0.0.1',200),(4,'192.168.01.1',200),(5,'256.10.0.1',500),(6,'172.16.0',200),(7,'8.8.8.8',200),(8,'0.0.0.0',200),(9,'10.0.0.1.5',404),(10,'192.168.01.1',403),(11,'300.1.1.1',200),(12,'1.2.3.4',200),(13,'172.16.0',200),(14,'00.0.0.0',200),(15,'255.255.255.255',200),(16,'1.2.3.256',200);
-- 2026-12-06
CREATE TABLE d1206_loans (loan_id INTEGER PRIMARY KEY, member_id INTEGER, genre TEXT, loan_date TEXT, return_date TEXT);
INSERT INTO d1206_loans VALUES (1,101,'Fantasy','2026-10-01','2026-10-15'),(2,102,'Fantasy','2026-10-03','2026-10-10'),(3,103,'Fantasy','2026-10-20',NULL),(4,101,'Fantasy','2026-11-01','2026-11-04'),(5,104,'History','2026-10-05','2026-10-26'),(6,105,'History','2026-10-12',NULL),(7,102,'History','2026-11-02','2026-11-12'),(8,106,'Cooking','2026-10-09','2026-10-16'),(9,107,'Cooking','2026-10-18',NULL),(10,103,'Science','2026-10-02','2026-10-09'),(11,108,'Science','2026-10-30',NULL),(12,104,'Science','2026-11-03','2026-11-10'),(13,105,'Science','2026-11-05',NULL),(14,109,'Poetry','2026-10-11','2026-10-14'),(15,110,'Poetry','2026-11-08',NULL),(16,106,'Science','2026-11-09','2026-11-20');
CREATE TABLE d1206_dc_capacity (datacenter_id INTEGER, month TEXT, capacity INTEGER);
INSERT INTO d1206_dc_capacity VALUES (1,'2026-01',500),(1,'2026-02',500),(2,'2026-01',300),(2,'2026-02',350),(3,'2026-01',200),(3,'2026-02',200);
CREATE TABLE d1206_dc_demand (customer_id INTEGER, datacenter_id INTEGER, month TEXT, demand INTEGER);
INSERT INTO d1206_dc_demand VALUES (11,1,'2026-01',120),(12,1,'2026-01',200),(13,1,'2026-02',150),(11,2,'2026-01',100),(14,2,'2026-01',90),(12,2,'2026-02',210),(15,2,'2026-02',160),(13,3,'2026-02',230),(16,1,'2026-02',90);
CREATE TABLE d1206_staff (employee_id INTEGER PRIMARY KEY, title TEXT, salary INTEGER);
INSERT INTO d1206_staff VALUES (1,'Engineer',100),(2,'Engineer',105),(3,'Engineer',95),(4,'Engineer',110),(5,'Engineer',260),(6,'Engineer',40),(7,'Analyst',70),(8,'Analyst',72),(9,'Analyst',68),(10,'Analyst',140),(11,'Designer',50),(12,'Designer',400),(13,'Manager',200),(14,'Manager',210),(15,'Manager',205);
-- 2026-12-07
CREATE TABLE d1207_trips (trip_id INTEGER PRIMARY KEY, city TEXT, status TEXT);
INSERT INTO d1207_trips VALUES (1,'Haifa','completed'),(2,'Haifa','completed'),(3,'Haifa','completed'),(4,'Haifa','cancelled_by_driver'),(5,'Haifa','completed'),(6,'Haifa','completed'),(7,'Haifa','cancelled_by_rider'),(8,'Haifa','completed'),(9,'Haifa','completed'),(10,'Haifa','completed'),(11,'Tel Aviv','completed'),(12,'Tel Aviv','completed'),(13,'Tel Aviv','cancelled_by_driver'),(14,'Tel Aviv','cancelled_by_driver'),(15,'Tel Aviv','cancelled_by_rider'),(16,'Tel Aviv','completed'),(17,'Tel Aviv','completed'),(18,'Tel Aviv','completed'),(19,'Tel Aviv','cancelled_by_driver'),(20,'Tel Aviv','completed'),(21,'Eilat','completed'),(22,'Eilat','completed'),(23,'Eilat','completed'),(24,'Eilat','completed'),(25,'Eilat','completed'),(26,'Jerusalem','completed'),(27,'Jerusalem','cancelled_by_rider'),(28,'Jerusalem','cancelled_by_driver'),(29,'Jerusalem','cancelled_by_rider'),(30,'Jerusalem','completed'),(31,'Jerusalem','cancelled_by_driver'),(32,'Jerusalem','completed'),(33,'Jerusalem','completed'),(34,'Beer Sheva','completed'),(35,'Beer Sheva','completed'),(36,'Beer Sheva','cancelled_by_driver'),(37,'Beer Sheva','cancelled_by_rider');
CREATE TABLE d1207_emp_names (employee_id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO d1207_emp_names VALUES (2,'Kim'),(4,'Noa'),(5,'Omer'),(7,'Dana'),(8,'Yuval'),(11,'Lior');
CREATE TABLE d1207_emp_salaries (employee_id INTEGER PRIMARY KEY, salary INTEGER);
INSERT INTO d1207_emp_salaries VALUES (5,8000),(1,9500),(4,7200),(9,6100),(11,10400),(12,5500);
CREATE TABLE d1207_ledger (txn_id INTEGER PRIMARY KEY, account_id INTEGER, txn_date TEXT, amount INTEGER);
INSERT INTO d1207_ledger VALUES (1,1,'2026-01-02',500),(2,1,'2026-01-05',-300),(3,1,'2026-01-09',-400),(4,1,'2026-01-15',-100),(5,1,'2026-01-20',900),(6,1,'2026-01-25',-1000),
(7,2,'2026-01-03',200),(8,2,'2026-01-10',-200),(9,2,'2026-01-12',150),
(10,3,'2026-01-04',-50),(11,3,'2026-01-04',80),(12,3,'2026-01-18',-60),(13,3,'2026-02-01',-20),
(14,4,'2026-01-06',1000),(15,4,'2026-01-07',-1000),(16,4,'2026-01-08',-1),(17,4,'2026-01-08',1),(18,4,'2026-01-30',300),(19,5,'2026-01-09',-30),(20,5,'2026-01-14',-20),(21,5,'2026-01-21',10);
-- 2026-12-08
CREATE TABLE d1208_tickets (ticket_id INTEGER PRIMARY KEY, agent TEXT, priority TEXT, opened_on TEXT, closed_on TEXT);
INSERT INTO d1208_tickets VALUES (1,'Dana','high','2026-11-01','2026-11-03'),(2,'Dana','low','2026-11-02',NULL),(3,'Dana','medium','2026-11-05',NULL),(4,'Dana','low','2026-11-06','2026-11-07'),
(5,'Eli','high','2026-11-01',NULL),(6,'Eli','medium','2026-11-03',NULL),(7,'Eli','low','2026-11-04',NULL),
(8,'Gal','low','2026-11-02','2026-11-04'),(9,'Gal','medium','2026-11-03','2026-11-05'),(10,'Gal','high','2026-11-07',NULL),(11,'Gal','low','2026-11-08','2026-11-09'),
(12,'Hila','high','2026-11-01',NULL),(13,'Hila','low','2026-11-05','2026-11-06'),
(14,'Itay','medium','2026-11-02',NULL),(15,'Itay','low','2026-11-03',NULL),(16,'Itay','high','2026-11-09',NULL),(17,'Itay','medium','2026-11-10','2026-11-12'),(18,'Itay','low','2026-11-11',NULL),
(19,'Noa','high','2026-11-01','2026-11-02'),(20,'Noa','low','2026-11-02','2026-11-03'),(21,'Noa','medium','2026-11-04','2026-11-06');
CREATE TABLE d1208_app_users (user_id INTEGER PRIMARY KEY, is_paying TEXT);
INSERT INTO d1208_app_users VALUES (1,'yes'),(2,'no'),(3,'no'),(4,'yes'),(5,'no'),(6,'yes'),(7,'no'),(8,'no');
CREATE TABLE d1208_downloads (user_id INTEGER, dl_date TEXT, downloads INTEGER);
INSERT INTO d1208_downloads VALUES (1,'2026-12-01',5),(2,'2026-12-01',3),(3,'2026-12-01',4),(4,'2026-12-01',2),
(1,'2026-12-02',6),(6,'2026-12-02',4),(2,'2026-12-02',3),(5,'2026-12-02',4),
(2,'2026-12-03',7),(7,'2026-12-03',2),(8,'2026-12-03',1),
(4,'2026-12-04',3),(6,'2026-12-04',5),(3,'2026-12-04',2),
(1,'2026-12-05',2),(3,'2026-12-05',9),(5,'2026-12-05',1),(4,'2026-12-05',2),
(8,'2026-12-06',6),(7,'2026-12-06',3);
CREATE TABLE d1208_subs (sub_id INTEGER PRIMARY KEY, user_id INTEGER, start_date TEXT, end_date TEXT);
INSERT INTO d1208_subs VALUES (1,1,'2026-01-01','2026-01-31'),(2,1,'2026-03-01','2026-03-10'),(3,2,'2026-01-20','2026-02-10'),(4,3,'2026-02-10','2026-02-20'),(5,3,'2026-02-15','2026-02-28'),
(6,4,'2026-04-01','2026-04-30'),(7,4,'2026-05-01',NULL),(8,5,'2026-04-10','2026-04-12'),(9,5,'2026-06-01',NULL),(10,6,'2026-03-05','2026-03-15'),(11,6,'2026-08-01','2026-08-31'),(12,7,'2026-07-01','2026-07-31');
-- 2026-12-09
CREATE TABLE d1209_salary_log (rec_id INTEGER PRIMARY KEY, emp_id INTEGER, salary INTEGER, recorded_on TEXT);
INSERT INTO d1209_salary_log VALUES (1,1,3000,'2024-01-01'),(2,1,3500,'2025-01-01'),(3,1,4200,'2026-01-01'),(4,2,5000,'2025-06-01'),
(5,3,4000,'2025-01-01'),(6,3,4000,'2026-01-01'),(7,4,2500,'2025-03-01'),(8,4,2800,'2026-03-01'),
(9,5,6100,'2023-01-01'),(10,5,6100,'2024-01-01'),(11,5,6800,'2025-01-01'),(12,5,7000,'2026-01-01'),
(13,6,3900,'2025-02-01'),(14,6,4000,'2026-02-01'),(15,7,4500,'2026-04-01');
CREATE TABLE d1209_staff (emp_id INTEGER PRIMARY KEY, dept TEXT);
INSERT INTO d1209_staff VALUES (1,'Sales'),(2,'Sales'),(3,'Sales'),(4,'Eng'),(5,'Eng'),(6,'Eng'),(7,'Eng'),(8,'HR'),(9,'HR'),(10,'Ops');
CREATE TABLE d1209_bonus (bonus_id INTEGER PRIMARY KEY, emp_id INTEGER, amount INTEGER);
INSERT INTO d1209_bonus VALUES (1,1,500),(2,1,300),(3,2,NULL),(4,3,0),(5,4,1000),(6,5,200),(7,5,250),(8,5,100),(9,9,150),(10,99,400);
CREATE TABLE d1209_orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER, order_ts TEXT, amount INTEGER);
INSERT INTO d1209_orders VALUES (1,1,'2026-01-05 10:00',100),(2,1,'2026-02-01 09:00',150),(3,1,'2026-03-10 12:00',120),(4,2,'2026-01-07 08:00',80),
(5,3,'2026-01-09 10:00',60),(6,3,'2026-01-09 10:00',90),(7,3,'2026-01-20 10:00',60),
(9,4,'2026-02-02 11:00',200),(8,4,'2026-02-02 11:00',50),(10,5,'2026-03-01 00:00',40),(11,5,'2026-02-01 00:00',55);
-- 2026-12-10
CREATE TABLE d1210_reviews (review_id INTEGER PRIMARY KEY, business_id INTEGER, stars INTEGER);
INSERT INTO d1210_reviews VALUES (1,1,5),(2,1,4),(3,1,5),(4,2,4),(5,2,4),(6,3,5),(7,3,3),(8,3,5),(9,4,4),
(10,5,2),(11,5,1),(12,6,5),(13,6,NULL),(14,6,4),(15,7,NULL),(16,8,3),(17,8,4),(18,9,5),(19,9,5),(20,9,5),(21,9,5),(22,10,4),(23,10,5);
CREATE TABLE d1210_activities (activity_id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO d1210_activities VALUES (1,'Chess'),(2,'Yoga'),(3,'Hiking'),(4,'Cooking'),(5,'Painting'),(6,'Karaoke'),(7,'Pottery');
CREATE TABLE d1210_signups (signup_id INTEGER PRIMARY KEY, person_id INTEGER, activity_id INTEGER);
INSERT INTO d1210_signups VALUES (1,1,2),(2,2,2),(3,3,2),(4,4,2),(5,5,2),(6,1,3),(7,2,3),(8,6,3),(9,7,3),(10,8,3),
(11,3,1),(12,4,1),(13,9,1),(14,3,1),(15,5,4),(16,6,4),(17,7,4),(18,8,5),(19,9,6),(20,10,6);
CREATE TABLE d1210_team_points (team_id INTEGER PRIMARY KEY, name TEXT, points INTEGER);
INSERT INTO d1210_team_points VALUES (1,'Atlas',80),(2,'Boreal',75),(3,'Cobalt',75),(4,'Delta',70),(5,'Ember',60),(6,'Flux',60),(7,'Gamma',55),(8,'Helix',40);
CREATE TABLE d1210_points_change (team_id INTEGER PRIMARY KEY, points_change INTEGER);
INSERT INTO d1210_points_change VALUES (1,-10),(2,5),(3,0),(4,5),(5,20),(6,-5),(7,15);
-- 2026-12-11
CREATE TABLE d1211_posts (post_id INTEGER PRIMARY KEY, user_id INTEGER, posted_at TEXT, body TEXT);
INSERT INTO d1211_posts VALUES (1,101,'2026-11-01 00:00:00','Training day done #Marathon'),(2,102,'2026-11-03 08:15:00','Long run before work #Marathon'),(3,103,'2026-11-09 19:40:00','Race bib collected #Marathon'),(4,101,'2026-11-21 07:05:00','Finished the course #Marathon'),
(5,104,'2026-11-02 09:00:00','Need caffeine #CoffeeTime'),(6,105,'2026-11-05 10:30:00','Flat white again #CoffeeTime'),(7,102,'2026-11-12 15:20:00','Second cup today #CoffeeTime'),
(8,106,'2026-11-04 12:00:00','Unboxing my gadget #NewPhone'),(9,107,'2026-11-15 13:10:00','Camera test #NewPhone'),(10,104,'2026-11-30 23:59:59','Battery is great #NewPhone'),
(11,108,'2026-11-06 06:30:00','Up before the sun #Sunrise'),(12,105,'2026-11-18 06:45:00','Golden light over the bay #Sunrise'),(13,109,'2026-11-25 06:20:00','Quiet morning #Sunrise'),
(14,110,'2026-11-10 21:00:00','Late dinner #Foodie'),(15,103,'2026-11-11 18:00:00','Just thinking out loud'),(16,106,'2026-10-31 23:59:59','Last coffee of October #CoffeeTime'),
(17,107,'2026-12-01 00:00:00','December begins #CoffeeTime'),(18,108,'2026-10-15 10:00:00','Old news #Foodie'),(19,101,'2026-12-03 10:00:00','Winter menu #Foodie');
CREATE TABLE d1211_hosts (host_id INTEGER PRIMARY KEY, name TEXT, gender TEXT, nationality TEXT);
INSERT INTO d1211_hosts VALUES (1,'Noa','F','Israel'),(2,'Dan','M','Israel'),(3,'Eli','M','Spain'),(4,'Mia','F','Spain'),(5,'Omar','M','Egypt'),(6,'Yael','F',NULL);
CREATE TABLE d1211_guests (guest_id INTEGER PRIMARY KEY, name TEXT, gender TEXT, nationality TEXT);
INSERT INTO d1211_guests VALUES (1,'Lior','F','Israel'),(2,'Amit','M','Israel'),(3,'Tal','F','Israel'),(4,'Carlos','M','Spain'),(5,'Sara','F','Spain'),(6,'Ben','M','France'),(7,'Dina','F',NULL),(8,'Ali','M','Egypt'),(9,'Gal','M','Israel');
CREATE TABLE d1211_bookings (booking_id INTEGER PRIMARY KEY, host_id INTEGER, guest_id INTEGER);
INSERT INTO d1211_bookings VALUES (1,1,1),(2,1,2),(3,3,4),(4,5,8),(5,2,1),(6,6,7);
CREATE TABLE d1211_secret_santa (giver_id INTEGER PRIMARY KEY, receiver_id INTEGER, gift_value INTEGER);
INSERT INTO d1211_secret_santa VALUES (1,2,20),(2,3,30),(3,1,25),(4,5,40),(5,4,15),(6,7,10),(7,8,12),(8,9,18),(9,6,20),(10,11,35),(11,10,20),(12,13,50),(13,14,5);
-- 2026-12-12
CREATE TABLE d1212_olympic_entries (entry_id INTEGER PRIMARY KEY, athlete_id INTEGER, games TEXT, sport TEXT);
INSERT INTO d1212_olympic_entries VALUES (1,1,'2012 Summer','Swimming'),(2,1,'2012 Summer','Relay'),(3,2,'2012 Summer','Running'),(4,3,'2012 Summer','Swimming'),(5,4,'2012 Summer','Judo'),(6,5,'2012 Summer','Judo'),
(7,1,'2016 Summer','Swimming'),(8,2,'2016 Summer','Running'),(9,3,'2016 Summer','Swimming'),(10,8,'2016 Summer','Fencing'),(11,9,'2016 Summer','Fencing'),(12,9,'2016 Summer','Relay'),
(13,6,'2014 Winter','Ski'),(14,6,'2014 Winter','Biathlon'),(15,6,'2014 Winter','Relay'),(16,7,'2014 Winter','Ski'),(17,7,'2014 Winter','Biathlon'),(18,7,'2014 Winter','Relay'),(19,2,'2014 Winter','Ski'),(20,2,'2014 Winter','Biathlon'),
(21,6,'2018 Winter','Ski'),(22,7,'2018 Winter','Ski'),(23,10,'2018 Winter','Skating'),(24,11,'2018 Winter','Skating');
CREATE TABLE d1212_charges (charge_id INTEGER PRIMARY KEY, customer_id INTEGER, status TEXT, created_at TEXT);
INSERT INTO d1212_charges VALUES (1,1,'failed','2026-03-01 10:00:00'),(2,1,'failed','2026-03-01 10:05:00'),(3,1,'succeeded','2026-03-01 10:20:00'),(4,1,'failed','2026-03-02 09:00:00'),
(5,2,'succeeded','2026-03-01 09:00:00'),(6,2,'failed','2026-03-01 09:10:00'),(7,2,'succeeded','2026-03-01 09:12:00'),
(8,3,'failed','2026-03-01 12:00:00'),
(9,4,'failed','2026-03-01 23:50:00'),(10,4,'succeeded','2026-03-02 00:20:00'),
(11,5,'failed','2026-03-03 08:00:00'),(12,5,'succeeded','2026-03-03 08:30:00'),(13,5,'failed','2026-03-03 08:40:00'),(14,5,'succeeded','2026-03-03 09:40:00'),
(15,6,'succeeded','2026-03-03 11:00:00');
CREATE TABLE d1212_org (emp_id INTEGER PRIMARY KEY, name TEXT, manager_id INTEGER, salary INTEGER);
INSERT INTO d1212_org VALUES (1,'Dana',NULL,20000),(2,'Eyal',1,15000),(3,'Gil',1,14000),(4,'Hila',1,11000),(5,'Itay',2,9000),(6,'Lior',2,9000),(7,'Maya',3,9000),(8,'Noam',3,8000),(9,'Omer',5,6000),(10,'Pnina',5,6000),(11,'Ron',9,5000),(12,'Shir',4,7000);
-- 2026-12-13
CREATE TABLE d1213_listings (listing_id INTEGER PRIMARY KEY, city TEXT, price INTEGER);
INSERT INTO d1213_listings VALUES (1,'Haifa',400),(2,'Haifa',450),(3,'Haifa',500),(4,'Tel Aviv',900),(5,'Tel Aviv',1100),(6,'Tel Aviv',1000),(7,'Tel Aviv',700),(8,'Jerusalem',560),(9,'Jerusalem',580),(10,'Jerusalem',NULL),(11,'Eilat',300),(12,'Eilat',350),(13,'Beer Sheva',350),(14,'Beer Sheva',400),(15,'Beer Sheva',380),(16,'Beer Sheva',420),(17,'Netanya',600),(18,'Netanya',640),(19,'Netanya',560);
CREATE TABLE d1213_vars (name TEXT PRIMARY KEY, value INTEGER);
INSERT INTO d1213_vars VALUES ('x',66),('y',77),('z',-5),('w',66),('t',0);
CREATE TABLE d1213_exprs (left_operand TEXT, operator TEXT, right_operand TEXT);
INSERT INTO d1213_exprs VALUES ('x','>','y'),('x','<','y'),('x','=','y'),('y','>','x'),('y','<','x'),('x','=','x'),('x','=','w'),('z','<','t'),('t','>','z'),('z','=','t');
CREATE TABLE d1213_ct (transaction_id INTEGER PRIMARY KEY, customer_id INTEGER, transaction_date TEXT, amount INTEGER, transaction_type TEXT);
INSERT INTO d1213_ct VALUES
(1,1,'2026-01-05',120,'purchase'),(2,1,'2026-01-20',80,'purchase'),(3,1,'2026-02-10',200,'purchase'),(4,1,'2026-03-01',60,'purchase'),(5,1,'2026-03-20',90,'purchase'),(6,1,'2026-03-25',80,'refund'),
(7,2,'2026-01-02',50,'purchase'),(8,2,'2026-01-10',70,'purchase'),(9,2,'2026-01-25',65,'purchase'),
(10,3,'2026-02-01',300,'purchase'),(11,3,'2026-02-15',150,'purchase'),(12,3,'2026-03-03',100,'purchase'),
(13,4,'2026-01-10',40,'purchase'),(14,4,'2026-02-10',45,'purchase'),(15,4,'2026-03-10',55,'purchase'),(16,4,'2026-04-10',35,'purchase'),(17,4,'2026-04-20',40,'refund'),
(18,5,'2026-01-01',90,'purchase'),(19,5,'2026-03-15',110,'purchase'),(20,5,'2026-03-16',30,'refund'),
(21,6,'2026-01-03',20,'purchase'),(22,6,'2026-01-30',25,'purchase'),(23,6,'2026-02-20',30,'purchase'),(24,6,'2026-03-10',35,'purchase'),(25,6,'2026-04-05',45,'purchase'),(26,6,'2026-04-08',20,'refund'),
(27,7,'2026-01-05',60,'purchase'),(28,7,'2026-02-05',60,'purchase'),(29,7,'2026-03-05',60,'purchase'),(30,7,'2026-03-10',60,'refund'),(31,7,'2026-03-11',60,'refund'),
(32,8,'2026-04-01',75,'purchase'),(33,8,'2026-04-15',80,'purchase'),(34,8,'2026-04-30',85,'purchase'),
(35,9,'2026-02-01',500,'refund'),(36,9,'2026-02-05',40,'purchase'),(37,9,'2026-03-20',45,'purchase'),(38,9,'2026-03-25',55,'purchase');
-- 2026-12-14
CREATE TABLE d1214_commits (commit_id INTEGER PRIMARY KEY, author TEXT, repo TEXT, commit_date TEXT, lines_changed INTEGER);
INSERT INTO d1214_commits VALUES
(1,'noa','api','2026-10-30',40),(2,'noa','web','2026-10-31',15),(3,'noa','api','2026-11-01',60),(4,'noa','api','2026-11-12',22),(5,'noa','infra','2026-11-28',9),
(6,'ido','web','2026-11-02',120),(7,'ido','web','2026-11-03',35),(8,'ido','web','2026-11-20',18),(9,'ido','docs','2026-11-30',5),
(10,'maya','api','2026-11-05',70),(11,'maya','infra','2026-11-06',44),(12,'maya','docs','2026-11-15',12),(13,'maya','api','2026-11-29',31),
(14,'tal','api','2026-10-15',200),(15,'tal','api','2026-10-20',90),(16,'tal','web','2026-10-31',66),
(17,'gil','docs','2026-11-10',8),(18,'gil','web','2026-11-30',27),(19,'lior','infra','2026-11-07',52),(20,'lior','infra','2026-11-08',14),(21,'lior','api','2026-11-09',33),(22,'lior','api','2026-11-30',71);
CREATE TABLE d1214_countries (name TEXT, country_code TEXT);
INSERT INTO d1214_countries VALUES ('Peru','51'),('Israel','972'),('Chile','56'),('Spain','34'),('Kenya','254');
CREATE TABLE d1214_people (id INTEGER PRIMARY KEY, name TEXT, phone_number TEXT);
INSERT INTO d1214_people VALUES
(1,'Ana','51-5550101'),(2,'Beni','972-5550102'),(3,'Carla','56-5550103'),(4,'Dov','972-5550104'),(5,'Elena','34-5550105'),(6,'Felipe','51-5550106'),(7,'Gad','254-5550107'),(8,'Hana','34-5550108');
CREATE TABLE d1214_calls (caller_id INTEGER, callee_id INTEGER, duration INTEGER);
INSERT INTO d1214_calls VALUES
(1,2,60),(1,3,45),(2,4,20),(4,2,15),(3,5,30),(5,8,25),(6,7,50),(7,1,10),(8,5,35),(6,4,40),(2,5,12),(3,6,55);
CREATE TABLE d1214_staff (staff_id INTEGER PRIMARY KEY, role TEXT, name TEXT);
INSERT INTO d1214_staff VALUES
(101,'nurse','Rina'),(102,'doctor','Amit'),(103,'nurse','Shir'),(104,'admin','Yael'),(105,'doctor','Eli'),(106,'nurse','Dana'),(107,'admin','Oren'),(108,'nurse','Uri'),(109,'doctor','Lea'),(110,'doctor','Zvi');
-- 2026-12-15
CREATE TABLE d1215_events (id INTEGER PRIMARY KEY, event_type TEXT, event_date TEXT);
INSERT INTO d1215_events VALUES
(1,'workout','2026-12-05'),(2,'workout','2026-12-06'),(3,'workout','2026-12-07'),(4,'workout','2026-12-12'),(5,'workout','2026-12-09'),(6,'workout','2026-12-13'),(7,'steps','2026-12-01'),(8,'steps','2026-12-02'),(9,'steps','2026-12-03'),(10,'steps','2026-12-04'),(11,'steps','2026-12-05'),(12,'steps','2026-12-08'),(13,'steps','2026-12-10'),(14,'sleep','2026-12-07'),(15,'sleep','2026-12-08'),(16,'sleep','2026-12-09'),(17,'sleep','2026-12-10'),(18,'sleep','2026-12-11'),(19,'meditation','2026-12-06'),(20,'meditation','2026-12-13'),(21,'meditation','2026-12-12'),(22,'meditation','2026-12-14'),(23,'hydration','2026-12-12'),(24,'hydration','2026-12-03'),(25,'hydration','2026-12-04');
CREATE TABLE d1215_logins (user_id INTEGER, login_ts TEXT);
INSERT INTO d1215_logins VALUES
(1,'2025-11-03 09:00:00'),(1,'2025-11-20 18:30:00'),(1,'2025-12-02 08:15:00'),(1,'2026-02-10 21:00:00'),(2,'2026-01-05 10:00:00'),(2,'2026-01-06 10:05:00'),(2,'2026-01-31 23:59:59'),(3,'2026-01-15 12:00:00'),(3,'2026-02-15 12:00:00'),(3,'2026-03-15 12:00:00'),(3,'2026-04-01 00:00:00'),(4,'2026-02-01 00:00:00'),(4,'2026-04-30 23:00:00'),(4,'2026-04-02 07:00:00'),(5,'2026-03-03 11:00:00'),(5,'2026-03-04 11:00:00'),(5,'2026-05-20 13:00:00'),(5,'2026-05-21 13:00:00'),(5,'2026-06-30 23:30:00');
CREATE TABLE d1215_builds (build_id INTEGER PRIMARY KEY, repo TEXT, status TEXT, built_at TEXT);
INSERT INTO d1215_builds VALUES
(1,'api','ok','2026-11-01 10:00:00'),(2,'api','ok','2026-11-02 10:00:00'),(3,'api','fail','2026-11-03 10:00:00'),(4,'api','ok','2026-11-04 10:00:00'),(5,'api','ok','2026-11-05 10:00:00'),(6,'api','fail','2026-11-06 10:00:00'),(7,'api','ok','2026-11-07 10:00:00'),(8,'api','ok','2026-11-08 10:00:00'),(9,'api','fail','2026-11-09 10:00:00'),(10,'web','ok','2026-11-10 10:00:00'),(11,'web','ok','2026-11-11 10:00:00'),(12,'web','ok','2026-11-12 10:00:00'),(13,'web','ok','2026-11-13 10:00:00'),(14,'web','ok','2026-11-14 10:00:00'),(15,'web','ok','2026-11-15 10:00:00'),(16,'web','ok','2026-11-16 10:00:00'),(17,'web','fail','2026-11-17 10:00:00'),(18,'docs','fail','2026-11-01 10:00:00'),(19,'docs','fail','2026-11-02 10:00:00'),(20,'infra','fail','2026-11-05 10:00:00'),(21,'infra','ok','2026-11-06 10:00:00'),(22,'infra','fail','2026-11-07 10:00:00'),(23,'infra','ok','2026-11-08 10:00:00'),(24,'infra','ok','2026-11-09 10:00:00'),(25,'infra','fail','2026-11-10 10:00:00'),(26,'mobile','ok','2026-11-03 10:00:00'),(27,'mobile','ok','2026-11-04 10:00:00'),(28,'mobile','ok','2026-11-05 10:00:00'),(29,'mobile','ok','2026-11-06 10:00:00'),(30,'mobile','ok','2026-11-07 10:00:00'),(31,'mobile','ok','2026-11-08 10:00:00'),(32,'ml','fail','2026-11-20 10:00:00'),(33,'ml','fail','2026-11-21 10:00:00'),(34,'ml','fail','2026-11-22 10:00:00'),(35,'ml','ok','2026-11-23 10:00:00'),(36,'ml','ok','2026-11-24 10:00:00'),(37,'tie','fail','2026-11-20 08:00:00'),(38,'tie','ok','2026-11-21 08:00:00'),(39,'tie','ok','2026-11-22 08:00:00'),(40,'tie','fail','2026-11-23 08:00:00'),(41,'tie','ok','2026-11-25 09:00:00');

-- 2026-12-16
CREATE TABLE d1216_minute_orders (minute INTEGER PRIMARY KEY, order_count INTEGER);
INSERT INTO d1216_minute_orders VALUES (1,3),(2,0),(3,4),(4,2),(5,6),(6,1),(7,1),(8,5),(9,2),(10,0),(11,7),(12,3),(13,2),(14,4),(15,4),(16,0),(17,2),(18,1),(19,1),(20,8);
CREATE TABLE d1216_courses (course_id INTEGER PRIMARY KEY, seats INTEGER);
INSERT INTO d1216_courses VALUES (1,10),(2,40),(3,39),(4,5),(5,100),(6,200),(7,69);
CREATE TABLE d1216_thresholds (min_score INTEGER PRIMARY KEY, applicants INTEGER);
INSERT INTO d1216_thresholds VALUES (975,10),(930,25),(880,40),(820,40),(760,70),(700,95);
CREATE TABLE d1216_accounts (account_id INTEGER PRIMARY KEY, max_income INTEGER);
INSERT INTO d1216_accounts VALUES (1,1000),(2,1000),(3,2000),(4,500),(5,800),(6,1000),(7,100),(8,300);
CREATE TABLE d1216_transactions (tx_id INTEGER PRIMARY KEY, account_id INTEGER, type TEXT, amount INTEGER, day TEXT);
INSERT INTO d1216_transactions VALUES (1,1,'Creditor',600,'2026-01-05'),(2,1,'Creditor',500,'2026-01-20'),(3,1,'Creditor',1200,'2026-02-10'),(4,1,'Debtor',5000,'2026-03-03'),(5,2,'Creditor',1500,'2026-01-09'),(6,2,'Creditor',800,'2026-02-11'),(7,2,'Creditor',1600,'2026-03-12'),(8,3,'Creditor',3000,'2025-12-15'),(9,3,'Creditor',2001,'2026-01-02'),(10,4,'Creditor',500,'2026-01-14'),(11,4,'Creditor',500,'2026-02-14'),(12,5,'Creditor',900,'2026-01-08'),(13,5,'Debtor',9999,'2026-02-08'),(14,5,'Creditor',900,'2026-03-08'),(15,6,'Creditor',1100,'2026-04-01'),(16,6,'Creditor',1100,'2026-05-01'),(17,6,'Creditor',1100,'2026-06-30'),(18,8,'Creditor',200,'2026-01-03'),(19,8,'Creditor',200,'2026-01-29'),(20,8,'Creditor',350,'2026-02-17');
-- 2026-12-17
CREATE TABLE d1217_items (item_id INTEGER PRIMARY KEY, item_name TEXT, price INTEGER);
INSERT INTO d1217_items VALUES (1,'Latte Mug',45),(2,'Tea Sampler',60),(3,'Gift Card',100),(4,'Coffee Grinder',250),(5,'Advent Calendar',80),(6,'Wool Scarf',120),(7,'Candle Set',70);
CREATE TABLE d1217_orders (order_id INTEGER PRIMARY KEY, item_id INTEGER, order_date TEXT);
INSERT INTO d1217_orders VALUES (1,1,'2026-12-01'),(2,1,'2026-12-31'),(3,2,'2026-11-30'),(4,2,'2026-12-05'),(5,3,'2026-12-12'),(6,5,'2027-01-01'),(7,6,'2026-12-15'),(8,6,'2027-01-02'),(9,7,'2026-12-31'),(10,7,'2026-12-31'),(11,3,'2026-12-20');
CREATE TABLE d1217_players (player_id INTEGER PRIMARY KEY, player_name TEXT);
INSERT INTO d1217_players VALUES (1,'Dana'),(2,'Omer'),(3,'Lior'),(4,'Noa'),(5,'Yael'),(6,'Gil');
CREATE TABLE d1217_majors (season INTEGER PRIMARY KEY, australian_winner INTEGER, french_winner INTEGER, wimbledon_winner INTEGER, us_winner INTEGER);
INSERT INTO d1217_majors VALUES (2019,1,2,1,3),(2020,1,NULL,NULL,2),(2021,3,2,1,1),(2022,1,2,2,3),(2023,3,2,1,1),(2024,2,2,3,1);
CREATE TABLE d1217_staff (emp_id INTEGER PRIMARY KEY, emp_name TEXT, yearly_salary INTEGER);
INSERT INTO d1217_staff VALUES (1,'Avi',73000),(2,'Bat',109500),(3,'Carmel',54750),(4,'Dov',146000),(5,'Eden',91250);
CREATE TABLE d1217_projects (project_id INTEGER PRIMARY KEY, title TEXT, start_date TEXT, end_date TEXT, budget INTEGER);
INSERT INTO d1217_projects VALUES (1,'Atlas','2026-01-01','2026-03-31',40000),(2,'Beacon','2026-02-01','2026-02-28',12000),(3,'Comet','2026-04-01','2026-06-29',25000),(4,'Delta','2026-05-01','2026-05-10',5000),(5,'Echo','2026-07-01','2026-07-31',9000);
CREATE TABLE d1217_assign (emp_id INTEGER, project_id INTEGER, alloc_pct INTEGER);
INSERT INTO d1217_assign VALUES (1,1,100),(2,1,50),(4,1,100),(2,2,50),(3,2,100),(5,2,100),(1,3,100),(4,3,50),(5,3,100),(3,4,100),(1,5,50);
-- 2026-12-18
CREATE TABLE d1218_pupils (pupil_id INTEGER PRIMARY KEY, pupil_name TEXT, score INTEGER);
INSERT INTO d1218_pupils VALUES (1,'Bobby',82),(2,'Amanda',91),(3,'Robby',76),(4,'Dana',75),(5,'Wanda',88),(6,'Hannah',79),(7,'Yoav',64),(8,'Ronit',NULL),(9,'Lior',95),(10,'Sandy',77),(11,'Randy',90),(12,'Mandy',76),(13,'Gali',81),(14,'Tamar',70),(15,'Moran',100);
CREATE TABLE d1218_listens (listen_id INTEGER PRIMARY KEY, user_id INTEGER, started_at TEXT, ended_at TEXT);
INSERT INTO d1218_listens VALUES (1,1,'2026-12-01 08:00:00','2026-12-01 08:30:00'),(2,1,'2026-12-01 09:00:00','2026-12-01 09:45:00'),(3,1,'2026-12-02 18:00:00','2026-12-02 18:20:00'),(4,2,'2026-12-01 08:10:00','2026-12-01 08:40:00'),(5,2,'2026-12-03 07:00:00','2026-12-03 07:50:00'),(6,3,'2026-12-01 12:00:00','2026-12-01 12:15:00'),(7,3,'2026-12-01 12:15:00','2026-12-01 13:00:00'),(8,4,'2026-12-04 21:00:00','2026-12-04 22:00:00'),(9,1,'2026-12-05 06:00:00','2026-12-05 06:10:00');
CREATE TABLE d1218_sponsor_spots (spot_id INTEGER PRIMARY KEY, user_id INTEGER, played_at TEXT);
INSERT INTO d1218_sponsor_spots VALUES (1,1,'2026-12-01 08:15:00'),(2,1,'2026-12-01 09:45:00'),(3,2,'2026-12-01 08:09:59'),(4,2,'2026-12-03 07:20:00'),(5,2,'2026-12-03 07:21:00'),(6,3,'2026-12-01 12:15:00'),(7,3,'2026-12-01 13:00:01'),(8,1,'2026-12-02 18:00:00'),(9,4,'2026-12-04 20:59:59'),(10,2,'2026-12-01 12:30:00'),(11,1,'2026-12-05 06:11:00');
CREATE TABLE d1218_lots (lot_id INTEGER PRIMARY KEY, item TEXT, received_date TEXT, qty INTEGER, unit_cost REAL);
INSERT INTO d1218_lots VALUES (1,'widget','2026-11-01',10,5.0),(2,'widget','2026-11-10',20,6.5),(3,'widget','2026-11-20',15,7.0),(4,'gadget','2026-11-05',8,12.0),(5,'gadget','2026-11-25',12,10.0),(6,'bolt','2026-11-02',100,0.25);
CREATE TABLE d1218_issues (issue_id INTEGER PRIMARY KEY, item TEXT, issue_date TEXT, qty INTEGER);
INSERT INTO d1218_issues VALUES (1,'widget','2026-11-12',8),(2,'gadget','2026-11-26',6),(3,'widget','2026-11-22',12),(4,'widget','2026-11-23',10),(5,'gadget','2026-11-27',5),(6,'bolt','2026-12-01',40),(7,'widget','2026-12-02',5),(8,'bolt','2026-12-03',60),(9,'gadget','2026-12-04',3);
-- 2026-12-19
CREATE TABLE d1219_judge_scores (entry_id INTEGER PRIMARY KEY, score_a INTEGER, score_b INTEGER, score_c INTEGER);
INSERT INTO d1219_judge_scores VALUES (1,7,9,8),(2,5,5,9),(3,10,6,6),(4,4,4,4),(5,3,8,10),(6,9,2,9),(7,6,7,5);
CREATE TABLE d1219_app_log (event_id INTEGER PRIMARY KEY, user_id INTEGER, session_id TEXT, event_ts TEXT, event_type TEXT, amount INTEGER);
INSERT INTO d1219_app_log VALUES (1,1,'S101','2026-12-01 10:00:00','open',NULL),(2,1,'S101','2026-12-01 10:05:00','swipe',NULL),(3,1,'S101','2026-12-01 10:10:00','swipe',NULL),(4,1,'S101','2026-12-01 10:15:00','swipe',NULL),(5,1,'S101','2026-12-01 10:17:00','tap',NULL),(6,1,'S101','2026-12-01 10:20:00','swipe',NULL),(7,1,'S101','2026-12-01 10:25:00','swipe',NULL),(8,1,'S101','2026-12-01 10:35:00','swipe',NULL),(9,1,'S101','2026-12-01 10:40:00','close',NULL),(10,2,'S102','2026-12-01 11:00:00','open',NULL),(11,2,'S102','2026-12-01 11:03:00','swipe',NULL),(12,2,'S102','2026-12-01 11:06:00','swipe',NULL),(13,2,'S102','2026-12-01 11:09:00','swipe',NULL),(14,2,'S102','2026-12-01 11:12:00','swipe',NULL),(15,2,'S102','2026-12-01 11:15:00','swipe',NULL),(16,2,'S102','2026-12-01 11:18:00','swipe',NULL),(17,2,'S102','2026-12-01 11:21:00','swipe',NULL),(18,2,'S102','2026-12-01 11:24:00','swipe',NULL),(19,2,'S102','2026-12-01 11:30:00','close',NULL),(20,3,'S103','2026-12-01 12:00:00','open',NULL),(21,3,'S103','2026-12-01 12:05:00','tap',NULL),(22,3,'S103','2026-12-01 12:06:00','swipe',NULL),(23,3,'S103','2026-12-01 12:12:00','swipe',NULL),(24,3,'S103','2026-12-01 12:18:00','swipe',NULL),(25,3,'S103','2026-12-01 12:24:00','swipe',NULL),(26,3,'S103','2026-12-01 12:30:00','swipe',NULL),(27,3,'S103','2026-12-01 12:36:00','swipe',NULL),(28,3,'S103','2026-12-01 12:42:00','swipe',NULL),(29,3,'S103','2026-12-01 12:48:00','swipe',NULL),(30,3,'S103','2026-12-01 12:54:00','swipe',NULL),(31,3,'S103','2026-12-01 12:58:00','swipe',NULL),(32,3,'S103','2026-12-01 12:52:00','tap',NULL),(33,3,'S103','2026-12-01 13:00:00','close',NULL),(34,4,'S104','2026-12-02 09:00:00','open',NULL),(35,4,'S104','2026-12-02 09:04:00','tap',NULL),(36,4,'S104','2026-12-02 09:05:00','swipe',NULL),(37,4,'S104','2026-12-02 09:10:00','swipe',NULL),(38,4,'S104','2026-12-02 09:15:00','swipe',NULL),(39,4,'S104','2026-12-02 09:20:00','swipe',NULL),(40,4,'S104','2026-12-02 09:25:00','swipe',NULL),(41,4,'S104','2026-12-02 09:30:00','swipe',NULL),(42,4,'S104','2026-12-02 09:35:00','swipe',NULL),(43,4,'S104','2026-12-02 09:42:00','buy',39),(44,4,'S104','2026-12-02 09:50:00','close',NULL),(45,5,'S105','2026-12-02 14:00:00','open',NULL),(46,5,'S105','2026-12-02 14:10:00','swipe',NULL),(47,5,'S105','2026-12-02 14:20:00','swipe',NULL),(48,5,'S105','2026-12-02 14:30:00','swipe',NULL),(49,5,'S105','2026-12-02 14:40:00','swipe',NULL),(50,5,'S105','2026-12-02 14:45:00','close',NULL),(51,6,'S106','2026-12-03 20:00:00','open',NULL),(52,6,'S106','2026-12-03 20:15:00','swipe',NULL),(53,6,'S106','2026-12-03 20:30:00','swipe',NULL),(54,6,'S106','2026-12-03 20:45:00','swipe',NULL),(55,6,'S106','2026-12-03 21:00:00','swipe',NULL),(56,6,'S106','2026-12-03 21:15:00','swipe',NULL),(57,6,'S106','2026-12-03 21:30:00','close',NULL),(58,1,'S107','2026-12-04 08:00:00','open',NULL),(59,1,'S107','2026-12-04 08:02:00','swipe',NULL),(60,1,'S107','2026-12-04 08:04:00','swipe',NULL),(61,1,'S107','2026-12-04 08:06:00','swipe',NULL),(62,1,'S107','2026-12-04 08:08:00','swipe',NULL),(63,1,'S107','2026-12-04 08:10:00','swipe',NULL),(64,1,'S107','2026-12-04 08:12:00','tap',NULL),(65,1,'S107','2026-12-04 08:20:00','swipe',NULL),(66,1,'S107','2026-12-04 08:31:00','close',NULL),(67,7,'S108','2026-12-05 18:00:00','open',NULL),(68,7,'S108','2026-12-05 18:30:00','tap',NULL),(69,7,'S108','2026-12-05 18:05:00','swipe',NULL),(70,7,'S108','2026-12-05 18:10:00','swipe',NULL),(71,7,'S108','2026-12-05 18:15:00','swipe',NULL),(72,7,'S108','2026-12-05 18:20:00','swipe',NULL),(73,7,'S108','2026-12-05 18:25:00','swipe',NULL),(74,7,'S108','2026-12-05 18:35:00','swipe',NULL),(75,7,'S108','2026-12-05 18:40:00','swipe',NULL),(76,7,'S108','2026-12-05 18:50:00','swipe',NULL),(77,7,'S108','2026-12-05 19:00:00','swipe',NULL),(78,7,'S108','2026-12-05 19:10:00','swipe',NULL),(79,7,'S108','2026-12-05 19:20:00','swipe',NULL),(80,7,'S108','2026-12-05 19:30:00','swipe',NULL),(81,7,'S108','2026-12-05 19:40:00','tap',NULL),(82,7,'S108','2026-12-05 20:00:00','close',NULL);
CREATE TABLE d1219_sub_events (event_id INTEGER PRIMARY KEY, user_id INTEGER, event_date TEXT, event_type TEXT, plan_name TEXT, monthly_amount INTEGER);
INSERT INTO d1219_sub_events VALUES (1,1,'2026-01-05','start','pro',40),(2,1,'2026-03-01','downgrade','plus',20),(3,1,'2026-04-10','downgrade','lite',10),(4,2,'2026-02-01','start','pro',40),(5,2,'2026-04-02','downgrade','lite',10),(6,3,'2026-02-01','start','pro',40),(7,3,'2026-05-01','downgrade','plus',20),(8,4,'2026-01-10','start','pro',40),(9,4,'2026-02-20','downgrade','lite',10),(10,4,'2026-04-01','cancel',NULL,0),(11,5,'2026-01-01','start','plus',20),(12,5,'2026-02-01','upgrade','pro',40),(13,5,'2026-05-01','downgrade','lite',10),(14,6,'2026-03-01','start','pro',40),(15,6,'2026-04-15','downgrade','lite',10),(16,7,'2026-01-01','start','pro',40),(17,7,'2026-01-20','downgrade','plus',20),(18,7,'2026-02-01','cancel',NULL,0),(19,7,'2026-04-01','start','lite',10),(20,8,'2026-01-01','start','lite',10),(21,8,'2026-02-01','upgrade','plus',20),(22,9,'2026-01-01','start','pro',40),(24,9,'2026-03-15','downgrade','lite',10),(23,9,'2026-03-15','downgrade','plus',20),(25,10,'2026-01-01','start','plus',20),(26,10,'2026-04-01','downgrade','lite',10);
-- 2026-12-20
CREATE TABLE d1220_ab_users (user_id INTEGER PRIMARY KEY, variant TEXT, converted INTEGER);
INSERT INTO d1220_ab_users VALUES (1,'control',1),(2,'control',0),(3,'control',0),(4,'control',NULL),(5,'control',1),(6,'control',0),(7,'treatment',1),(8,'treatment',1),(9,'treatment',0),(10,'treatment',1),(11,'treatment',NULL),(12,'treatment',0),(13,'treatment',0),(14,'holdout',0),(15,'holdout',1),(16,'holdout',0);
CREATE TABLE d1220_orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER, order_date TEXT, amount INTEGER);
INSERT INTO d1220_orders VALUES (1,101,'2026-09-05',200),(2,102,'2026-09-18',100),(3,103,'2026-09-30',300),(4,101,'2026-10-02',400),(5,104,'2026-10-15',150),(6,105,'2026-10-31',250),(7,102,'2026-11-03',500),(8,106,'2026-11-20',100),(9,103,'2026-12-01',350);
CREATE TABLE d1220_refunds (refund_id INTEGER PRIMARY KEY, order_id INTEGER, refund_date TEXT, refund_amount INTEGER);
INSERT INTO d1220_refunds VALUES (1,1,'2026-09-12',50),(2,1,'2026-10-04',30),(3,3,'2026-10-02',300),(4,4,'2026-10-20',100),(5,6,'2026-11-02',250),(6,7,'2026-11-10',100),(7,7,'2026-11-25',100),(8,7,'2026-12-05',50);
CREATE TABLE d1220_item_sales (sale_id INTEGER PRIMARY KEY, product_id INTEGER, qty INTEGER, unit_price INTEGER);
INSERT INTO d1220_item_sales VALUES (1,1,10,50),(2,1,4,50),(3,2,5,60),(4,3,2,100),(5,3,1,100),(6,4,6,20),(7,5,3,20),(8,6,2,25),(9,7,1,30),(10,8,4,10),(11,8,2,10),(12,2,1,60);
-- 2026-12-21
CREATE TABLE d1221_probe_depths (probe_id INTEGER PRIMARY KEY, depth_m INTEGER);
INSERT INTO d1221_probe_depths VALUES (1,40),(2,12),(3,95),(4,NULL),(5,57),(6,13),(7,70),(8,-5),(9,30);
CREATE TABLE d1221_staff_pay (emp_id INTEGER PRIMARY KEY, emp_name TEXT, company_id INTEGER, salary INTEGER);
INSERT INTO d1221_staff_pay VALUES (1,'Avi',1,2100),(2,'Bat',1,1000),(3,'Gil',1,6000),(4,'Dor',2,21300),(5,'Hila',2,10800),(6,'Zohar',2,7777),(7,'Tali',3,900),(8,'Yossi',3,1000),(9,'Keren',4,10000),(10,'Lior',4,3333),(11,'Maya',5,640),(12,'Nir',5,820);
CREATE TABLE d1221_plays (play_id INTEGER PRIMARY KEY, user_id INTEGER, episode_id INTEGER, play_date TEXT);
INSERT INTO d1221_plays VALUES (1,1,10,'2026-12-01'),(2,1,11,'2026-12-01'),(3,1,12,'2026-12-01'),(4,1,12,'2026-12-01'),(5,2,10,'2026-12-01'),(6,2,11,'2026-12-01'),(7,2,12,'2026-12-01'),(8,3,10,'2026-12-01'),(9,3,11,'2026-12-01'),(10,3,10,'2026-12-01'),(11,3,13,'2026-12-02'),(12,4,10,'2026-12-01'),(13,4,11,'2026-12-01'),(14,4,12,'2026-12-01'),(15,4,13,'2026-12-02'),(16,5,13,'2026-12-02'),(17,5,14,'2026-12-02'),(18,5,15,'2026-12-02'),(19,6,13,'2026-12-02'),(20,6,14,'2026-12-02'),(21,6,15,'2026-12-02'),(22,6,10,'2026-12-03'),(23,7,10,'2026-12-03'),(24,7,11,'2026-12-03'),(25,7,12,'2026-12-04'),(26,8,10,'2026-12-03'),(27,8,11,'2026-12-03'),(28,8,12,'2026-12-04'),(29,2,14,'2026-12-02'),(30,2,15,'2026-12-02'),(31,2,13,'2026-12-02');
CREATE TABLE d1221_friendships (user1_id INTEGER, user2_id INTEGER);
INSERT INTO d1221_friendships VALUES (1,2),(1,3),(2,4),(3,4),(5,6),(2,5),(6,7),(7,8);
-- 2026-12-22
CREATE TABLE d1222_purchases (purchase_id INTEGER PRIMARY KEY, customer_id INTEGER, amount INTEGER);
INSERT INTO d1222_purchases VALUES (1,1,300),(2,1,200),(3,2,120),(4,2,80),(5,3,90),(6,3,NULL),(7,4,450),(8,4,150),(9,4,20),(10,5,199),(11,6,100),(12,6,160),(13,7,40),(14,7,35),(15,8,700),(16,9,210),(17,9,NULL),(18,10,10),(19,11,55);
CREATE TABLE d1222_students (student_id INTEGER PRIMARY KEY, student_name TEXT);
INSERT INTO d1222_students VALUES (1,'Noa'),(2,'Omer'),(3,'Lia'),(4,'Itay'),(5,'Dana'),(6,'Gal');
CREATE TABLE d1222_exams (exam_id INTEGER PRIMARY KEY, exam_date TEXT, subject TEXT);
INSERT INTO d1222_exams VALUES (1,'2026-01-15','Math'),(2,'2026-03-10','Physics'),(3,'2026-06-30','Biology'),(4,'2025-12-20','Math'),(5,'2026-07-01','Physics');
CREATE TABLE d1222_exam_scores (student_id INTEGER, exam_id INTEGER, score INTEGER);
INSERT INTO d1222_exam_scores VALUES (1,1,80),(1,2,91),(1,3,NULL),(1,4,50),(2,1,70),(2,2,NULL),(2,3,NULL),(4,4,60),(4,5,90),(5,1,100),(5,2,60),(5,3,95),(6,2,NULL);
CREATE TABLE d1222_cat_orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER, category TEXT, order_date TEXT);
INSERT INTO d1222_cat_orders VALUES (1,1,'toys','2026-12-01'),(2,2,'toys','2026-12-01'),(3,1,'books','2026-12-01'),(4,3,'books','2026-12-01'),(5,1,'toys','2026-12-02'),(6,2,'books','2026-12-02'),(7,3,'books','2026-12-02'),(8,4,'toys','2026-12-02'),(9,2,'toys','2026-12-02'),(10,4,'toys','2026-12-02'),(11,1,'books','2026-12-03'),(12,5,'games','2026-12-03'),(13,5,'games','2026-12-03'),(14,3,'games','2026-12-03'),(15,2,'games','2026-12-03'),(16,4,'books','2026-12-03');
-- 2026-12-23
CREATE TABLE d1223_book_reviews (review_id INTEGER PRIMARY KEY, book_title TEXT, reader TEXT, rating INTEGER);
INSERT INTO d1223_book_reviews VALUES (1,'Dune Tides','Avi',5),(2,'Dune Tides','Bar',1),(3,'Dune Tides','Gil',4),(4,'Dune Tides','Dor',2),(5,'Dune Tides','Eli',NULL),(6,'Quiet Harbor','Avi',5),(7,'Quiet Harbor','Bar',4),(8,'Quiet Harbor','Gil',5),(9,'Quiet Harbor','Dor',4),(10,'Quiet Harbor','Eli',5),(11,'Iron Orchard','Avi',1),(12,'Iron Orchard','Bar',2),(13,'Iron Orchard','Gil',2),(14,'Iron Orchard','Dor',1),(15,'Iron Orchard','Eli',2),(16,'Paper Lanterns','Avi',4),(17,'Paper Lanterns','Bar',2),(18,'Paper Lanterns','Gil',3),(19,'Salt Road','Avi',5),(20,'Salt Road','Bar',2),(21,'Salt Road','Gil',3),(22,'Salt Road','Dor',4),(23,'Salt Road','Eli',NULL),(24,'Salt Road','Fay',NULL),(25,'Glass Atlas','Avi',4),(26,'Glass Atlas','Bar',1),(27,'Glass Atlas','Gil',5),(28,'Glass Atlas','Dor',1),(29,'Glass Atlas','Eli',3),(30,'Glass Atlas','Fay',4),(31,'Midnight Fern','Avi',3),(32,'Midnight Fern','Bar',3),(33,'Midnight Fern','Gil',3),(34,'Midnight Fern','Dor',4),(35,'Midnight Fern','Eli',2),(36,'Lost Compass','Avi',5),(37,'Lost Compass','Bar',3),(38,'Lost Compass','Gil',3),(39,'Lost Compass','Dor',3),(40,'Lost Compass','Eli',5);
CREATE TABLE d1223_trial_activity (user_id INTEGER, activity_type TEXT, activity_date TEXT, minutes_used INTEGER);
INSERT INTO d1223_trial_activity VALUES (1,'trial','2026-11-01',30),(1,'trial','2026-11-02',45),(1,'trial','2026-11-03',20),(1,'paid','2026-11-10',60),(1,'paid','2026-11-11',50),(2,'trial','2026-11-02',15),(2,'trial','2026-11-03',25),(2,'cancelled','2026-11-09',0),(3,'trial','2026-11-04',40),(3,'paid','2026-11-12',80),(3,'paid','2026-11-13',70),(3,'paid','2026-11-14',75),(3,'cancelled','2026-12-01',0),(4,'paid','2026-11-05',90),(4,'paid','2026-11-06',100),(5,'trial','2026-11-06',10),(5,'trial','2026-11-07',12),(5,'trial','2026-11-08',11),(5,'paid','2026-11-15',5),(6,'trial','2026-11-07',33),(7,'trial','2026-11-08',22),(7,'paid','2026-11-16',44),(7,'trial','2026-11-09',23);
CREATE TABLE d1223_room_bookings (booking_id INTEGER PRIMARY KEY, room_id TEXT, booking_date TEXT, start_time TEXT, end_time TEXT);
INSERT INTO d1223_room_bookings VALUES (1,'A','2026-12-24','09:00','10:00'),(2,'A','2026-12-24','10:00','11:30'),(3,'A','2026-12-24','10:30','11:00'),(4,'A','2026-12-24','13:00','14:00'),(5,'A','2026-12-24','16:45','18:00'),(6,'A','2026-12-25','09:30','12:00'),(7,'B','2026-12-24','09:00','13:00'),(8,'B','2026-12-24','12:00','18:00'),(9,'B','2026-12-25','10:00','10:20'),(10,'B','2026-12-25','10:40','12:00'),(11,'B','2026-12-25','12:15','18:00'),(12,'C','2026-12-24','11:00','12:00'),(13,'C','2026-12-24','15:00','16:00'),(14,'C','2026-12-26','09:00','17:00'),(15,'C','2026-12-26','10:00','11:00'),(16,'C','2026-12-26','12:00','13:00');
-- 2026-12-24
CREATE TABLE d1224_pm_orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER, city TEXT, order_amount REAL, status TEXT);
INSERT INTO d1224_pm_orders VALUES (1,101,'Haifa',60.0,'delivered'),(2,102,'Haifa',45.5,'delivered'),(3,101,'Haifa',80.0,'delivered'),(4,103,'Haifa',200.0,'cancelled'),(5,104,'Eilat',30.0,'delivered'),(6,104,'Eilat',50.0,'delivered'),(7,105,'Eilat',NULL,'delivered'),(8,106,'Tel Aviv',70.0,'delivered'),(9,107,'Tel Aviv',90.0,'delivered'),(10,106,'Tel Aviv',110.0,'delivered'),(11,108,'Tel Aviv',55.0,'delivered'),(12,107,'Tel Aviv',35.0,'cancelled'),(13,109,'Safed',120.0,'delivered'),(14,110,'Safed',75.0,'delivered'),(15,111,'Safed',40.0,'cancelled');
CREATE TABLE d1224_stores (store_id INTEGER PRIMARY KEY, store_name TEXT);
INSERT INTO d1224_stores VALUES (1,'Central'),(2,'Harbor'),(3,'Hilltop'),(4,'Mall'),(5,'Airport'),(6,'Kibbutz');
CREATE TABLE d1224_inventory (store_id INTEGER, product TEXT, quantity INTEGER, price REAL);
INSERT INTO d1224_inventory VALUES (1,'Laptop',5,1200.0),(1,'Mouse',40,25.0),(1,'Monitor',12,300.0),(1,'Cable',100,5.0),(2,'Laptop',20,1100.0),(2,'Mouse',10,20.0),(2,'Monitor',15,280.0),(3,'Laptop',3,1300.0),(3,'Mouse',9,22.0),(4,'Laptop',8,1250.0),(4,'Monitor',8,310.0),(4,'Mouse',8,24.0),(5,'Laptop',2,1500.0),(5,'Mouse',30,30.0),(5,'Monitor',11,350.0),(5,'Headset',6,90.0),(6,'Laptop',7,999.0),(6,'Mouse',50,10.0),(6,'Monitor',9,200.0);
CREATE TABLE d1224_covid_tests (test_id INTEGER PRIMARY KEY, patient_name TEXT, test_date TEXT, result TEXT);
INSERT INTO d1224_covid_tests VALUES (1,'Adam','2026-01-01','Positive'),(2,'Adam','2026-01-05','Inconclusive'),(3,'Adam','2026-01-09','Negative'),(4,'Adam','2026-02-01','Negative'),(5,'Bella','2026-01-03','Positive'),(6,'Bella','2026-01-06','Positive'),(7,'Bella','2026-01-20','Negative'),(8,'Bella','2026-01-25','Positive'),(9,'Bella','2026-02-02','Negative'),(10,'Carl','2026-01-10','Negative'),(11,'Carl','2026-01-14','Positive'),(12,'Carl','2026-01-18','Positive'),(13,'Dina','2026-01-02','Positive'),(14,'Dina','2026-01-04','Inconclusive'),(15,'Elad','2026-01-05','Negative'),(16,'Elad','2026-01-12','Negative'),(17,'Fay','2026-01-07','Positive'),(18,'Fay','2026-01-14','Negative'),(19,'Gil','2026-01-08','Positive'),(20,'Gil','2026-01-08','Inconclusive'),(21,'Gil','2026-01-15','Negative'),(22,'Hana','2026-01-11','Positive'),(23,'Hana','2026-01-12','Negative'),(24,'Hana','2026-01-13','Negative');
-- 2026-12-25
CREATE TABLE d1225_txns (txn_id INTEGER PRIMARY KEY, account_id INTEGER, txn_date TEXT, amount REAL, status TEXT);
INSERT INTO d1225_txns VALUES
(1,101,'2026-03-01',120.0,'completed'),(2,101,'2026-03-01',80.5,'completed'),(3,101,'2026-03-01',40.0,'failed'),
(4,101,'2026-03-02',300.0,'completed'),(5,102,'2026-03-01',50.0,'completed'),(6,102,'2026-03-01',NULL,'completed'),
(7,102,'2026-03-03',75.0,'failed'),(8,102,'2026-03-03',90.0,'failed'),(9,103,'2026-03-02',10.0,'completed'),
(10,103,'2026-03-02',20.0,'completed'),(11,103,'2026-03-02',30.0,'completed'),(12,103,'2026-03-04',500.0,'completed'),
(13,104,'2026-03-04',60.0,'completed'),(14,104,'2026-03-05',60.0,'completed'),(15,105,'2026-03-05',15.25,'completed'),
(16,105,'2026-03-05',24.75,'completed');
CREATE TABLE d1225_huts (id INTEGER PRIMARY KEY, name TEXT, altitude INTEGER);
INSERT INTO d1225_huts VALUES (1,'Aspen',2400),(2,'Birch',2100),(3,'Cedar',1800),(4,'Dune',2100),(5,'Elm',1500),(6,'Fir',2600),(7,'Glen',1200);
CREATE TABLE d1225_trails (hut1 INTEGER, hut2 INTEGER);
INSERT INTO d1225_trails VALUES (1,2),(3,2),(1,4),(4,3),(5,3),(4,5),(6,1),(7,5),(2,4);
CREATE TABLE d1225_vac_balance (emp_id INTEGER PRIMARY KEY, balance INTEGER);
INSERT INTO d1225_vac_balance VALUES (1,10),(2,8),(3,5);
CREATE TABLE d1225_vac_requests (id INTEGER PRIMARY KEY, emp_id INTEGER, from_dt TEXT, to_dt TEXT);
INSERT INTO d1225_vac_requests VALUES
(1,1,'2024-02-05','2024-02-09'),(2,1,'2024-03-04','2024-03-15'),(3,1,'2024-04-08','2024-04-12'),
(4,1,'2024-05-04','2024-05-05'),(5,2,'2024-01-29','2024-02-06'),(6,2,'2024-03-01','2024-03-01'),
(7,2,'2024-06-03','2024-06-07'),(8,3,'2024-07-01','2024-07-05'),(9,3,'2024-08-02','2024-08-05'),(10,3,'2024-09-09','2024-09-09');
-- 2026-12-26
CREATE TABLE d1226_apps (app_id INTEGER PRIMARY KEY, name TEXT, thumbs_up INTEGER, thumbs_down INTEGER);
INSERT INTO d1226_apps VALUES (1,'PhotoPal',60,40),(2,'RunMate',59,41),(3,'NoteNest',0,0),(4,'TaxiNow',3,7),(5,'BudgetBee',0,12),(6,'ChatRoom',120,79),(7,'WeatherNow',45,5),(8,'PuzzleBox',599,401),(9,'Recipes+',1,1);
CREATE TABLE d1226_north_scores (student_id INTEGER PRIMARY KEY, score INTEGER);
INSERT INTO d1226_north_scores VALUES (1,95),(2,90),(3,89),(4,NULL),(5,100),(6,72),(7,91);
CREATE TABLE d1226_south_scores (student_id INTEGER PRIMARY KEY, score INTEGER);
INSERT INTO d1226_south_scores VALUES (101,98),(102,90),(103,97),(104,NULL),(105,99),(106,91);
CREATE TABLE d1226_pay (txn_id INTEGER PRIMARY KEY, customer_id INTEGER, txn_date TEXT, amount INTEGER);
INSERT INTO d1226_pay VALUES
(1,101,'2026-05-01',100),(2,101,'2026-05-02',150),(3,101,'2026-05-03',170),(4,101,'2026-05-04',105),
(5,102,'2026-05-01',100),(6,102,'2026-05-02',150),(7,102,'2026-05-04',200),(8,102,'2026-05-05',250),
(9,103,'2026-05-01',80),(10,103,'2026-05-02',90),(11,103,'2026-05-03',90),(12,103,'2026-05-04',95),(13,103,'2026-05-05',99),
(14,104,'2026-05-10',10),(15,104,'2026-05-11',20),(16,104,'2026-05-12',30),(17,104,'2026-05-13',40),(18,104,'2026-05-14',5),(19,104,'2026-05-15',6),(20,104,'2026-05-16',7),
(21,105,'2026-05-03',50),(22,105,'2026-05-02',40),(23,105,'2026-05-01',30),
(24,106,'2026-05-31',10),(25,106,'2026-06-01',20),(26,106,'2026-06-02',35);
-- 2026-12-27
CREATE TABLE d1227_ad_daily (ad_id INTEGER PRIMARY KEY, campaign TEXT, day TEXT, spend REAL, revenue REAL);
INSERT INTO d1227_ad_daily VALUES
(1,'spring','2026-03-01',100,250),(2,'spring','2026-03-02',300,450),(3,'spring','2026-03-03',50,NULL),
(4,'summer','2026-06-01',200,300),(5,'summer','2026-06-02',200,500),(6,'summer','2026-06-03',100,100),
(7,'brand','2026-04-01',80,80),(8,'brand','2026-04-02',20,60),
(9,'organic_test','2026-04-01',0,40),(10,'organic_test','2026-04-02',0,10),
(11,'winter','2026-01-05',400,200),(12,'winter','2026-01-06',100,50);
CREATE TABLE d1227_creators (profile_id INTEGER PRIMARY KEY, name TEXT, followers INTEGER);
INSERT INTO d1227_creators VALUES (1,'Maya',9000),(2,'Dan',500),(3,'Noa',12000),(4,'Lior',3000),(5,'Avi',7000),(6,'Tal',800),(7,'Gal',4000),(8,'Ron',1000),(9,'Shir',6000);
CREATE TABLE d1227_employer_pages (employer_id INTEGER PRIMARY KEY, name TEXT, followers INTEGER);
INSERT INTO d1227_employer_pages VALUES (10,'Acme',5000),(11,'Globex',20000),(12,'Initech',1000);
CREATE TABLE d1227_employment (profile_id INTEGER, employer_id INTEGER);
INSERT INTO d1227_employment VALUES (1,10),(2,12),(3,10),(3,11),(4,12),(5,10),(5,12),(7,10),(8,12),(9,10),(9,12);
CREATE TABLE d1227_readings (station TEXT, day TEXT, temp INTEGER);
INSERT INTO d1227_readings VALUES
('A','2026-07-01',20),('A','2026-07-02',22),('A','2026-07-04',22),('A','2026-07-05',19),('A','2026-07-09',25),('A','2026-07-10',24),('A','2026-07-12',26),
('B','2026-07-03',30),('B','2026-07-04',28),('B','2026-07-06',29),('B','2026-07-07',30),
('C','2026-07-01',15),('C','2026-07-02',16),('C','2026-07-03',17),('C','2026-07-04',18);
-- 2026-12-28
CREATE TABLE d1228_search_stats (country TEXT, search_cat TEXT, num_search INTEGER, zero_result_pct INTEGER);
INSERT INTO d1228_search_stats VALUES
('IL','dog',90,10),('IL','home',300,30),('IL','tax',NULL,20),('IL','cat',200,NULL),
('US','dog',50,0),('US','home',150,20),('US','tax',200,7),
('UK','dog',NULL,NULL),('UK','tax',NULL,40),
('FR','home',80,NULL),('FR','dog',120,NULL),
('DE','tax',400,10),('DE','dog',100,60);
CREATE TABLE d1228_batches (batch_id INTEGER PRIMARY KEY, batch_name TEXT);
INSERT INTO d1228_batches VALUES (1,'Alpha'),(2,'Beta'),(3,'Gamma');
CREATE TABLE d1228_tests (test_id INTEGER PRIMARY KEY, batch_id INTEGER, title TEXT, total_marks INTEGER);
INSERT INTO d1228_tests VALUES (1,1,'Midterm',50),(2,1,'Final',100),(3,2,'Quiz 1',20),(4,2,'Midterm',80),(5,3,'Quiz 1',30);
CREATE TABLE d1228_scores (test_id INTEGER, student_id INTEGER, marks_obtained INTEGER);
INSERT INTO d1228_scores VALUES
(1,1,20),(1,2,19),(1,3,35),(1,4,NULL),
(2,1,40),(2,2,80),(2,3,39),(2,4,55),
(3,5,8),(3,6,7),(3,7,15),
(4,5,31),(4,6,32),(4,7,NULL);
CREATE TABLE d1228_instructors (instructor_id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO d1228_instructors VALUES (1,'Dana'),(2,'Omer'),(3,'Noa');
CREATE TABLE d1228_enroll (student_id INTEGER, batch_id INTEGER);
INSERT INTO d1228_enroll VALUES (1,1),(2,1),(3,1),(4,1),(5,2),(6,2),(7,2),(8,2),(9,2),(10,3),(11,3);
CREATE TABLE d1228_sessions (session_id INTEGER PRIMARY KEY, batch_id INTEGER, instructor_id INTEGER, session_date TEXT);
INSERT INTO d1228_sessions VALUES (1,1,2,'2026-03-09'),(2,1,1,'2026-03-02'),(3,1,1,'2026-03-16'),(4,2,2,'2026-03-03'),(5,2,2,'2026-03-10'),(6,2,3,'2026-03-17'),(7,3,3,'2026-03-04');
CREATE TABLE d1228_attendance (session_id INTEGER, student_id INTEGER);
INSERT INTO d1228_attendance VALUES
(1,1),(1,2),(1,3),(1,3),(1,99),
(2,1),(2,2),(2,3),(2,4),
(3,1),(3,4),
(4,5),(4,6),(4,7),(4,8),(4,9),
(5,5),(5,6),(5,7),
(7,10);
-- 2026-12-29
CREATE TABLE d1229_products (product_id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO d1229_products VALUES (1,'Desk Lamp'),(2,'Cable Set'),(3,'Standing Desk'),(4,'Monitor Arm'),(5,'Webcam');
CREATE TABLE d1229_invoices (invoice_id INTEGER PRIMARY KEY, product_id INTEGER, rest INTEGER, paid INTEGER, canceled INTEGER, refunded INTEGER);
INSERT INTO d1229_invoices VALUES
(1,1,0,120,0,0),(2,1,30,70,0,NULL),(3,1,0,0,50,0),
(4,3,200,400,0,0),(5,3,0,600,100,150),
(6,4,15,NULL,0,0),(7,4,0,45,10,5),(8,4,25,25,0,0),(9,4,0,0,0,30),
(10,2,0,0,0,0),
(11,99,10,10,10,10);
CREATE TABLE d1229_users (user_id INTEGER PRIMARY KEY, name TEXT);
INSERT INTO d1229_users VALUES (1,'Avi'),(2,'Bat'),(3,'Gal'),(4,'Dan'),(5,'Hila'),(6,'Vered'),(7,'Zohar'),(8,'Hen'),(9,'Tal'),(10,'Yoav'),(11,'Kfir'),(12,'Lior');
CREATE TABLE d1229_comments (comment_id INTEGER PRIMARY KEY, user_id INTEGER, created_at TEXT);
INSERT INTO d1229_comments VALUES
(1,3,'2026-03-02 09:10:00'),(2,4,'2026-03-05 12:00:00'),(3,5,'2026-03-31 23:59:59'),
(4,6,'2026-03-07 08:00:00'),(5,6,'2026-03-08 08:30:00'),(6,7,'2026-03-10 10:00:00'),(7,7,'2026-03-10 10:05:00'),
(8,8,'2026-03-11 11:00:00'),(9,8,'2026-03-12 11:00:00'),(10,8,'2026-03-13 11:00:00'),(11,8,'2026-03-14 11:00:00'),
(12,9,'2026-03-01 00:00:00'),(13,9,'2026-03-15 13:00:00'),(14,9,'2026-03-16 13:00:00'),(15,9,'2026-03-17 13:00:00'),
(16,10,'2026-03-18 14:00:00'),(17,10,'2026-03-19 14:00:00'),(18,10,'2026-03-20 14:00:00'),(19,10,'2026-03-21 14:00:00'),(20,10,'2026-03-22 14:00:00'),
(21,11,'2026-02-28 23:59:59'),(22,11,'2026-04-01 00:00:00'),
(23,12,'2026-03-03 15:00:00'),(24,12,'2026-03-04 15:00:00'),(25,12,'2026-03-05 15:00:00'),
(26,3,'2026-02-10 09:00:00'),(27,99,'2026-03-09 09:00:00');
CREATE TABLE d1229_shipments (shipment_id INTEGER PRIMARY KEY, carrier TEXT, ordered_on TEXT, shipped_on TEXT);
INSERT INTO d1229_shipments VALUES
(1,'FastGo','2026-05-01','2026-05-03'),(2,'FastGo','2026-05-02','2026-05-06'),(3,'FastGo','2026-05-03',NULL),(4,'FastGo','2026-05-04','2026-05-05'),(5,'FastGo','2026-05-10','2026-05-14'),
(6,'BlueBox','2026-05-01','2026-05-02'),(7,'BlueBox','2026-05-02','2026-05-04'),(8,'BlueBox','2026-05-06','2026-05-09'),(9,'BlueBox','2026-05-07','2026-05-08'),
(10,'Solo','2026-05-01','2026-05-02'),(11,'Solo','2026-05-03',NULL),
(12,'RoadRun','2026-05-05',NULL),(13,'RoadRun','2026-05-06',NULL),(14,'RoadRun','2026-05-08','2026-05-15');

-- 2026-12-30
CREATE TABLE d1230_products (product_id INTEGER, product_name TEXT, country TEXT);
INSERT INTO d1230_products VALUES
(1,'Scan Pro','US'),(2,'Pocket Lens','US'),(3,'Desk Cam','IL'),(4,'Mini Tag','US'),(5,'Cloud Frame','US'),(6,'Lite Badge','US'),(7,'Edge Pad','US');
CREATE TABLE d1230_interactions (interaction_id INTEGER, product_id INTEGER, interaction_type TEXT, interaction_count INTEGER, interaction_date TEXT);
INSERT INTO d1230_interactions VALUES
(1,1,'validate',6,'2026-12-24'),(2,1,'view',10,'2026-12-25'),(3,1,'validate',4,'2026-12-30'),(4,1,'share',5,'2026-12-31'),(5,1,'validate',50,'2026-12-23'),
(6,2,'view',12,'2026-12-26'),(7,2,'share',3,'2026-12-28'),(8,2,'view',5,'2026-12-29'),
(9,3,'validate',20,'2026-12-27'),(10,3,'view',20,'2026-12-27'),
(11,4,'validate',9,'2026-12-28'),(12,4,'view',3,'2026-12-24'),(13,4,'validate',3,'2026-12-30'),
(14,5,'view',40,'2026-12-10'),
(15,6,'validate',3,'2026-12-25'),(16,6,'view',4,'2026-12-26'),
(17,7,'view',10,'2026-12-24'),(18,7,'share',5,'2026-12-30'),(19,7,'validate',1,'2026-12-31');
CREATE TABLE d1230_friendships (user1 INTEGER, user2 INTEGER);
INSERT INTO d1230_friendships VALUES
(1,2),(1,3),(1,4),(2,3),(2,5),(3,6),(4,7),(7,8),(8,5),(1,8);
CREATE TABLE d1230_friend_edges (user_id INTEGER, friend_id INTEGER);
INSERT INTO d1230_friend_edges VALUES
(1,2),(1,3),(1,4),(2,5),(3,5),(5,4),(6,2),(3,6),(6,1),(2,7),(7,3),(8,4),(8,3),(9,8),(2,1),(10,7);
CREATE TABLE d1230_blocks (blocker_id INTEGER, blocked_id INTEGER);
INSERT INTO d1230_blocks VALUES
(1,5),(4,2),(8,1);
-- 2026-12-31
CREATE TABLE d1231_orders (order_id INTEGER, channel TEXT, coupon_code TEXT, amount INTEGER);
INSERT INTO d1231_orders VALUES
(1,'web',NULL,100),(2,'web','SAVE10',80),(3,'web','',60),(4,'web','SAVE10',120),(5,'web',NULL,50),
(6,'app','WELCOME',40),(7,'app','WELCOME',70),(8,'app',NULL,30),(9,'app','SAVE10',90),
(10,'store',NULL,200),(11,'store','',150),(12,'store',NULL,75),(15,'store','VIP',300),(16,'store',NULL,20),
(13,'phone','SAVE10',60),(14,'phone',NULL,45);
CREATE TABLE d1231_library_books (book_id INTEGER, title TEXT, total_copies INTEGER);
INSERT INTO d1231_library_books VALUES
(1,'Dune',2),(2,'Emma',1),(3,'Ulysses',3),(4,'Hamlet',1),(5,'Walden',2),(6,'Beloved',2);
CREATE TABLE d1231_loans (loan_id INTEGER, book_id INTEGER, member_id INTEGER, borrowed_on TEXT, returned_on TEXT);
INSERT INTO d1231_loans VALUES
(1,1,10,'2026-12-01',NULL),(2,1,11,'2026-12-05',NULL),(3,1,12,'2026-11-01','2026-11-20'),
(4,2,10,'2026-12-10',NULL),(5,2,13,'2026-10-01','2026-10-15'),
(6,3,11,'2026-12-02',NULL),(7,3,12,'2026-12-03',NULL),(8,3,13,'2026-11-05','2026-11-30'),
(9,4,14,'2026-11-11','2026-12-01'),
(10,5,10,'2026-12-20',NULL),(11,5,14,'2026-12-21',NULL),(12,5,11,'2026-09-01','2026-09-30');
CREATE TABLE d1231_comments (comment_id INTEGER, user_id INTEGER, post_id INTEGER, is_deleted INTEGER);
INSERT INTO d1231_comments VALUES
(1,1,101,0),(2,2,102,0),(3,3,103,0),(4,3,104,0),(5,4,100,0),(6,4,101,0),(7,4,102,0),(8,4,103,0),(9,5,104,0),(10,5,100,0),(11,5,101,0),(12,5,102,0),(13,6,103,0),(14,6,104,0),(15,6,100,0),(16,6,101,0),(17,7,102,0),(18,7,103,0),(19,7,104,0),(20,7,100,0),(21,7,101,0),(22,7,102,0),(23,7,103,0),(24,8,101,1),(25,8,102,1),(26,3,103,1),(27,1,104,1);
-- 2027-01-01
CREATE TABLE d0101_listings (listing_id INTEGER, neighborhood TEXT, beds INTEGER);
INSERT INTO d0101_listings VALUES
(1,'Florentin',2),(2,'Florentin',1),(3,'Florentin',3),(4,'Florentin',NULL),
(5,'Neve Tzedek',4),(6,'Neve Tzedek',2),
(7,'Jaffa',1),(8,'Jaffa',2),(9,'Jaffa',1),
(10,'Carmel',3),(11,'Carmel',3),
(12,'Ramat Aviv',2),(13,'Ramat Aviv',2),(14,'Ramat Aviv',2),
(15,'Old North',5),(16,'Old North',NULL);
CREATE TABLE d0101_merchants (merchant_id INTEGER, name TEXT);
INSERT INTO d0101_merchants VALUES (1,'Cafe Lev'),(2,'Book Nook'),(3,'Pixel Shop'),(4,'Green Market'),(5,'Fast Bike'),(6,'Tea House'),(7,'Old Records');
CREATE TABLE d0101_charges (charge_id INTEGER, merchant_id INTEGER, charged_on TEXT, status TEXT, amount INTEGER);
INSERT INTO d0101_charges VALUES
(1,1,'2026-10-02','succeeded',50),(2,1,'2026-08-01','succeeded',40),
(3,2,'2026-10-01','succeeded',70),(4,2,'2026-11-15','failed',30),
(5,3,'2026-07-09','succeeded',90),(6,3,'2026-11-20','failed',25),(7,3,'2026-12-01','failed',25),
(9,5,'2026-12-30','succeeded',15),(10,5,'2026-12-31','succeeded',20),
(11,6,'2026-08-20','succeeded',60),(12,6,'2026-11-05','refunded',60),
(13,7,'2026-03-03','failed',10),(14,7,'2026-12-15','failed',10);
CREATE TABLE d0101_touches (touch_id INTEGER, user_id INTEGER, channel TEXT, touched_on TEXT);
INSERT INTO d0101_touches VALUES
(1,1,'email','2026-11-20'),(2,1,'search','2026-12-05'),(3,1,'social','2026-12-10'),(4,1,'email','2026-12-10'),(5,1,'search','2026-10-01'),
(6,2,'social','2026-11-01'),(7,2,'social','2026-12-01'),(8,2,'display','2026-12-20'),
(9,3,'search','2026-12-05'),(10,4,'email','2026-12-28');
CREATE TABLE d0101_purchases (purchase_id INTEGER, user_id INTEGER, purchased_on TEXT, amount INTEGER);
INSERT INTO d0101_purchases VALUES
(1,1,'2026-12-15',120),(2,1,'2026-12-30',60),(3,2,'2026-12-22',90),(4,3,'2026-12-05',40),(5,4,'2026-12-20',70),(6,5,'2026-12-10',30);
-- 2027-01-02
CREATE TABLE d0102_stations (station_id INTEGER, city TEXT, state TEXT);
INSERT INTO d0102_stations VALUES
(1,'Atlanta','GA'),(2,'Boston','MA'),(3,'Orlando','FL'),(4,'Eugene','OR'),(5,'Atlanta','GA'),
(6,'Denver','CO'),(7,'Anchorage','AK'),(8,'Yuma','AZ'),(9,'ELKO','NV'),(10,'Irvine','CA'),
(11,'Omaha','NE'),(12,'Austin','TX'),(13,NULL,'WA'),(14,'Ohio Falls','IN'),(15,'Urbana','IL'),(16,'Ada','OK'),(17,'Eugene','OR');
CREATE TABLE d0102_votes (voter TEXT, candidate TEXT);
INSERT INTO d0102_votes VALUES
('v1','Avi'),
('v2','Avi'),('v2','Bar'),
('v3','Cohen'),('v3','Dana'),('v3','Eli'),
('v4',NULL),
('v5','Cohen'),('v5','Avi'),
('v6','Bar'),
('v7','Dana'),
('v8','Cohen'),('v8','Dana'),
('v9','Bar'),('v9','Eli');
CREATE TABLE d0102_completions (student_id INTEGER, course TEXT, completed_at TEXT, rating INTEGER);
INSERT INTO d0102_completions VALUES
(1,'Statistics','2026-12-10',5),(1,'SQL Basics','2026-11-05',5),(1,'Git','2026-12-28',5),(1,'Python','2026-11-20',4),(1,'Tableau','2026-12-20',4),
(2,'SQL Basics','2026-10-01',4),(2,'Python','2026-10-14',5),(2,'Statistics','2026-11-01',4),(2,'Tableau','2026-11-20',5),
(3,'Python','2026-09-10',5),(3,'SQL Basics','2026-09-25',4),(3,'Statistics','2026-10-15',5),(3,'Git','2026-11-05',4),(3,'Docker','2026-12-01',5),
(4,'SQL Basics','2026-10-01',5),(4,'Python','2026-10-10',5),(4,'Statistics','2026-10-20',5),
(5,'SQL Basics','2026-08-01',3),(5,'Python','2026-08-15',3),(5,'Statistics','2026-09-01',4),(5,'Tableau','2026-09-15',4),(5,'Git','2026-10-01',3),(5,'Docker','2026-10-15',4),
(6,'SQL Basics','2026-11-01',5),(6,'Python','2026-11-10',4),(6,'Statistics','2026-11-22',4),(6,'Tableau','2026-12-02',4),
(7,'Git','2026-09-01',4),(7,'Docker','2026-09-15',4),(7,'Airflow','2026-10-01',4),(7,'dbt','2026-10-20',4);
`;
