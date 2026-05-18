CREATE DATABASE election_system1;

USE election_system1;

-- =========================
-- STATES TABLE
-- =========================
CREATE TABLE states (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    population INT
);

-- =========================
-- USERS TABLE
-- =========================
CREATE TABLE users (
    id INT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    voter_id VARCHAR(50) UNIQUE NOT NULL,
    age INT,
    gender VARCHAR(10),
    state_id INT,
    password_hash VARCHAR(255),
    is_admin BIT DEFAULT 0,
    has_voted BIT DEFAULT 0,
    vote_time DATETIME NULL,

    FOREIGN KEY (state_id)
    REFERENCES states(id)
);

-- =========================
-- CANDIDATES TABLE
-- =========================
CREATE TABLE candidates (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    party VARCHAR(50),
    description TEXT
);

-- =========================
-- CANDIDATE PROGRAMS TABLE
-- =========================
CREATE TABLE candidate_programs (
    id INT PRIMARY KEY,
    candidate_id INT NOT NULL,
    category VARCHAR(50),
    details TEXT,

    FOREIGN KEY (candidate_id)
    REFERENCES candidates(id)
);

-- =========================
-- VOTES TABLE
-- =========================
CREATE TABLE votes (
    id INT PRIMARY KEY,
    user_id INT UNIQUE,
    candidate_id INT,
    timestamp DATETIME DEFAULT GETDATE(),

    FOREIGN KEY (user_id)
    REFERENCES users(id),

    FOREIGN KEY (candidate_id)
    REFERENCES candidates(id)
);

-- =========================
-- SEQUENCES
-- =========================
CREATE SEQUENCE UserSeq
START WITH 1
INCREMENT BY 1;

CREATE SEQUENCE VoteSeq
START WITH 1
INCREMENT BY 1;

-- =========================
-- SAMPLE STATES DATA
-- =========================
INSERT INTO states (id, name, population)
VALUES
(1, 'Gaza', 2000000),
(2, 'West Bank', 3000000),
(3, 'Jerusalem', 1000000);

-- =========================
-- SAMPLE CANDIDATES
-- =========================
INSERT INTO candidates (id, name, party, description)
VALUES
(1, 'Ahmed Ali', 'Future Party', 'Focused on economy and education'),
(2, 'Sara Khaled', 'Justice Party', 'Focused on healthcare and jobs'),
(3, 'Mohamed Hassan', 'Unity Party', 'Focused on technology and security');