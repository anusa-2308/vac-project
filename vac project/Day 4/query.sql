
-- =====================================================
-- SQL PRACTICE: JOINS, SUBQUERIES AND VIEWS
-- TOTAL: 8 QUESTIONS
-- =====================================================


-- =====================================================
-- STEP 1: CREATE DATABASE
-- =====================================================

CREATE DATABASE SQL_Practice;

USE SQL_Practice;


-- =====================================================
-- STEP 2: CREATE DEPARTMENTS TABLE
-- =====================================================

CREATE TABLE Departments (
    Dept_ID INT PRIMARY KEY,
    Dept_Name VARCHAR(50) NOT NULL
);


-- =====================================================
-- STEP 3: CREATE STUDENTS TABLE
-- =====================================================

CREATE TABLE Students (
    Student_ID INT PRIMARY KEY,
    Student_Name VARCHAR(50) NOT NULL,
    City VARCHAR(50),
    Marks INT,
    Dept_ID INT,
    FOREIGN KEY (Dept_ID) REFERENCES Departments(Dept_ID)
);


-- =====================================================
-- STEP 4: INSERT SAMPLE DATA
-- =====================================================

INSERT INTO Departments VALUES
(1, 'CSE'),
(2, 'ECE'),
(3, 'IT'),
(4, 'MECH');


INSERT INTO Students VALUES
(101, 'Bala', 'Chennai', 75, 1),
(102, 'Arun', 'Madurai', 85, 1),
(103, 'Priya', 'Coimbatore', 90, 2),
(104, 'Kumar', 'Chennai', 65, 3),
(105, 'Divya', 'Salem', 95, 1),
(106, 'Ravi', 'Trichy', 80, 2);


-- =====================================================
-- VIEWS: QUESTION 1
-- Create a view named Student_View to display
-- Student_ID, Student_Name and City.
-- =====================================================

CREATE VIEW Student_View AS
SELECT Student_ID, Student_Name, City
FROM Students;


-- =====================================================
-- VIEWS: QUESTION 2
-- Display all records from Student_View.
-- =====================================================

SELECT *
FROM Student_View;


-- =====================================================
-- VIEWS: QUESTION 3
-- Create a view named Department_Student_View
-- to display Student_Name and Dept_Name
-- using Students and Departments tables.
-- =====================================================

CREATE VIEW Department_Student_View AS
SELECT S.Student_Name, D.Dept_Name
FROM Students S
JOIN Departments D
ON S.Dept_ID = D.Dept_ID;


-- =====================================================
-- SUBQUERIES: QUESTION 4
-- Display student details of students who scored
-- more than the average marks of all students.
-- =====================================================

SELECT *
FROM Students
WHERE Marks > (
    SELECT AVG(Marks)
    FROM Students
);


-- =====================================================
-- SUBQUERIES: QUESTION 5
-- Display student details of the student who
-- scored the highest marks.
-- =====================================================

SELECT *
FROM Students
WHERE Marks = (
    SELECT MAX(Marks)
    FROM Students
);


-- =====================================================
-- SUBQUERIES: QUESTION 6
-- Display names of students who belong
-- to the CSE department.
-- =====================================================

SELECT Student_Name
FROM Students
WHERE Dept_ID IN (
    SELECT Dept_ID
    FROM Departments
    WHERE Dept_Name = 'CSE'
);


-- =====================================================
-- SUBQUERIES: QUESTION 7
-- Display names of students who scored
-- more than Bala.
-- =====================================================

SELECT Student_Name
FROM Students
WHERE Marks > (
    SELECT Marks
    FROM Students
    WHERE Student_Name = 'Bala'
);


-- =====================================================
-- SUBQUERIES: QUESTION 8
-- Display departments that have at least
-- one student.
-- =====================================================

SELECT *
FROM Departments
WHERE Dept_ID IN (
    SELECT Dept_ID
    FROM Students
);


-- =====================================================
-- END OF SQL PRACTICE
-- =====================================================
