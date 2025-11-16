const COURSES_TABLE = require("./sql/courses");
const MODULES_TABLE = require("./sql/modules");
const LESSONS_TABLE = require("./sql/lessons");
const ENROLLMENTS_TABLE = require("./sql/enrollments");
const LESSON_PROGRESS_TABLE = require("./sql/lesson_progress");

const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database.db");

db.serialize(() => {
  // Courses
  db.run(COURSES_TABLE.CREATE_COURSES_TABLE);
  db.run(COURSES_TABLE.CREATE_INDEX_RATING);
  db.run(COURSES_TABLE.CREATE_INDEX_POPULAR);
  
  // Modules
  db.run(MODULES_TABLE.CREATE_MODULES_TABLE);
  db.run(MODULES_TABLE.CREATE_INDEX_COURSE_ORDER);
  
  // Lessons
  db.run(LESSONS_TABLE.CREATE_LESSONS_TABLE);
  db.run(LESSONS_TABLE.CREATE_INDEX_MODULE_ORDER);
  
  // Enrollments
  db.run(ENROLLMENTS_TABLE.CREATE_ENROLLMENTS_TABLE);
  db.run(ENROLLMENTS_TABLE.CREATE_INDEX_USER_ACTIVE);
  
  // Lesson Progress
  db.run(LESSON_PROGRESS_TABLE.CREATE_LESSON_PROGRESS_TABLE);
});

module.exports = db;
