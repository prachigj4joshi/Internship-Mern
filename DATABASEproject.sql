CREATE DATABASE PROJECT;
USE PROJECT;
SHOW DATABASES;

CREATE TABLE COURSES(COURSE_ID INT PRIMARY KEY ,
						COURSE_NAME VARCHAR(150),
                        DESCRIPTION TEXT,
                        START_DATE DATE,
                        END_DATE DATE,
                        TOTAL_PLANNED_HOURS DECIMAL(8,2),
                        STATUS ENUM ('PLANNED','ONGOING',
									'COMPLETED','CANCELLED')); 
CREATE TABLE MODULES(MODULE_ID INT PRIMARY KEY,
						MODULE_NAME VARCHAR(150),
                        DESCRIPTION TEXT,
                        PLANNED_HOURS DECIMAL(8,2),
                        STATUS ENUM('PLANNED','ONGOING','COMPLETED'),
                        COURSE_ID INT ,FOREIGN KEY (COURSE_ID) REFERENCES COURSES (COURSE_ID));
CREATE TABLE SCHEDULES(SCHEDULES_ID INT PRIMARY KEY,
                        SCHEDULE_DATE DATE,
                        START_TIME TIME,
                        END_TIME TIME,
                        SESSION_TYPE ENUM('LECTURE','PRACTICAL','TUTORIAL'),
                        TOPIC VARCHAR(255),
                        STATUS ENUM('SCHEDULED','COMPLETED','CANCELLED'),
                        CREATED_AT TIMESTAMP,
                        MODULE_ID INT ,FOREIGN KEY (MODULE_ID) REFERENCES MODULES(MODULE_ID),
                        COURSE_ID INT,FOREIGN KEY (COURSE_ID ) REFERENCES COURSE(COURSE_ID),
                        STAFF_ID INT,FOREIGN KEY(STAFF_ID) REFERENCES USER(USER_ID),
                        CREATED_BY INT,FOREIGN KEY(CREATED_BY) REFERENCES USER(USER_ID));
CREATE TABLE USERS (USER_ID INT PRIMARY KEY, 
						NAME VARCHAR(100),
                        EMAIL VARCHAR(100) UNIQUE
                        ,PASSWORD VARCHAR(255),
                        PHONE VARCHAR(15),
                        DESIGNATION VARCHAR(100),
                        ROLE ENUM('ADMIN','STAFF'),
                        STATUS ENUM('ACTIVE','INACTIVE'));
CREATE TABLE TEACHING_LOGS(LOG_ID INT PRIMARY KEY,
						TOPIC_COVERED TEXT,
                        ACTUAL_START_TIME TIME,
                        ACTUAL_END_TIME TIME,
                        HOURS_COMPLETED DECIMAL(5,2),
                        REMARKS TEXT,
                        STATUS ENUM('PENDING','APPROVED','REJECTED'),
                        REJECTION_REASON TEXT,
                        REVIEWED_AT TIMESTAMP,
                        SUBMITTED_AT TIMESTAMP,
                        UPDATED_AT TIMESTAMP,
                        SCHEDULE_ID INT,FOREIGN KEY (SCHEDULE_ID) REFERENCES SCHEDULES(SCHEDULE_ID),
                        STAFF_ID INT,FOREIGN KEY(STAFF_ID) references USER(USER_ID),
                        REVIEWED_BY INT,FOREIGN KEY(REVIEWED_BY)REFERENCES USER (USER_ID)); 
                        
                        