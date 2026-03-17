CREATE DATABASE cshs_results;
USE cshs_results;

CREATE TABLE students (
id INT AUTO_INCREMENT PRIMARY KEY,
surname VARCHAR(50),
first_name VARCHAR(50),
other_names VARCHAR(100),
class VARCHAR(10),
gender VARCHAR(10),
admission_no VARCHAR(50) UNIQUE
);

CREATE TABLE results (
id INT AUTO_INCREMENT PRIMARY KEY,
student_id INT,
session VARCHAR(20),
term VARCHAR(20),
status VARCHAR(20),
average FLOAT,
certificate_id VARCHAR(50) UNIQUE
);

CREATE TABLE subject_scores (
id INT AUTO_INCREMENT PRIMARY KEY,
result_id INT,
subject_name VARCHAR(50),
ca_score INT,
exam_score INT,
total INT,
grade VARCHAR(5)
);

CREATE TABLE users (
id INT AUTO_INCREMENT PRIMARY KEY,
username VARCHAR(50),
password VARCHAR(255)
);

INSERT INTO users (username,password) VALUES ('admin',MD5('admin123'));
