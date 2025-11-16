const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database.db");

const COURSES_COUNT = 100;
const ENROLLMENTS_COUNT = 10000;
const LESSON_PROGRESS_COUNT = 50000;

const courseTopics = [
  "JavaScript",
  "Python",
  "Machine Learning",
  "Web Development",
  "Data Science",
  "Mobile Development",
  "Cloud Computing",
  "Cybersecurity",
  "DevOps",
  "Artificial Intelligence",
  "Blockchain",
  "UI/UX Design",
  "Digital Marketing",
  "Project Management",
  "Database Design",
  "React",
  "Node.js",
  "Docker",
  "Kubernetes",
  "AWS",
];

const difficultyLevels = ["beginner", "intermediate", "advanced"];

function insertCourse(course) {
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO courses (title, description, instructor_id, price, duration_hours, difficulty_level, rating_avg, enrollment_count)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(
      sql,
      [
        course.title,
        course.description,
        course.instructor_id,
        course.price,
        course.duration_hours,
        course.difficulty_level,
        course.rating_avg,
        course.enrollment_count,
      ],
      function (err) {
        if (err) reject(err);
        else resolve(this.lastID);
      }
    );
  });
}

function insertModule(module) {
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO modules (course_id, title, order_index)
      VALUES (?, ?, ?)
    `;

    db.run(
      sql,
      [module.course_id, module.title, module.order_index],
      function (err) {
        if (err) reject(err);
        else resolve(this.lastID);
      }
    );
  });
}

function insertLesson(lesson) {
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO lessons (module_id, title, content_type, content_url, duration_minutes, order_index)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.run(
      sql,
      [
        lesson.module_id,
        lesson.title,
        lesson.content_type,
        lesson.content_url,
        lesson.duration_minutes,
        lesson.order_index,
      ],
      function (err) {
        if (err) reject(err);
        else resolve(this.lastID);
      }
    );
  });
}

function insertEnrollment(enrollment) {
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO enrollments (user_id, course_id, enrolled_at, completed_at, progress_percent, last_accessed_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.run(
      sql,
      [
        enrollment.user_id,
        enrollment.course_id,
        enrollment.enrolled_at,
        enrollment.completed_at,
        enrollment.progress_percent,
        enrollment.last_accessed_at,
      ],
      function (err) {
        if (err) reject(err);
        else resolve(this.lastID);
      }
    );
  });
}

function insertLessonProgress(progress) {
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO lesson_progress (user_id, lesson_id, is_completed, completed_at, time_spent_seconds, quiz_score)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.run(
      sql,
      [
        progress.user_id,
        progress.lesson_id,
        progress.is_completed,
        progress.completed_at,
        progress.time_spent_seconds,
        progress.quiz_score,
      ],
      function (err) {
        if (err) reject(err);
        else resolve();
      }
    );
  });
}

async function seedDatabase() {
  const { faker } = await import("@faker-js/faker");
  
  function generateCourse() {
    const topic = faker.helpers.arrayElement(courseTopics);
    const difficulty = faker.helpers.arrayElement(difficultyLevels);

    return {
      title: `${topic} ${faker.helpers.arrayElement([
        "Masterclass",
        "Complete Guide",
        "Bootcamp",
        "For Beginners",
        "Advanced Course",
        "Crash Course",
        "Professional",
        "Zero to Hero",
      ])}`,
      description: faker.lorem.paragraph(3),
      instructor_id: faker.number.int({ min: 1, max: 100 }),
      price: faker.number.float({ min: 9.99, max: 299.99, precision: 0.01 }),
      duration_hours: faker.number.int({ min: 5, max: 200 }),
      difficulty_level: difficulty,
      rating_avg: faker.number.float({ min: 3.0, max: 5.0, precision: 0.1 }),
      enrollment_count: faker.number.int({ min: 0, max: 50000 }),
    };
  }

  function generateModule(courseId, orderIndex) {
    const moduleTopics = [
      "Introduction",
      "Fundamentals",
      "Advanced Concepts",
      "Practical Applications",
      "Best Practices",
      "Real-World Projects",
      "Testing",
      "Deployment",
      "Optimization",
      "Troubleshooting",
    ];

    return {
      course_id: courseId,
      title:
        orderIndex === 1
          ? "Introduction and Getting Started"
          : `Module ${orderIndex}: ${faker.helpers.arrayElement(moduleTopics)}`,
      order_index: orderIndex,
    };
  }

  function generateLesson(moduleId, orderIndex) {
    const contentTypes = ["video", "text", "quiz"];
    const contentType = faker.helpers.arrayElement(contentTypes);

    return {
      module_id: moduleId,
      title: `Lesson ${orderIndex}: ${faker.lorem.words(4)}`,
      content_type: contentType,
      content_url:
        contentType === "video"
          ? `https://video.example.com/${faker.string.alphanumeric(10)}`
          : contentType === "text"
          ? `https://content.example.com/${faker.string.alphanumeric(10)}`
          : null,
      duration_minutes: faker.number.int({ min: 5, max: 60 }),
      order_index: orderIndex,
    };
  }

  function generateEnrollment(userId, courseId) {
    const enrolledAt = faker.date.past({ years: 1 });
    const progressPercent = faker.number.int({ min: 0, max: 100 });
    const isCompleted = progressPercent === 100;

    return {
      user_id: userId,
      course_id: courseId,
      enrolled_at: enrolledAt.toISOString(),
      completed_at: isCompleted
        ? faker.date
            .between({
              from: enrolledAt,
              to: new Date(),
            })
            .toISOString()
        : null,
      progress_percent: progressPercent,
      last_accessed_at: faker.date
        .between({
          from: enrolledAt,
          to: new Date(),
        })
        .toISOString(),
    };
  }

  function generateLessonProgress(userId, lessonId) {
    const isCompleted = faker.datatype.boolean();
    const completedAt = isCompleted ? faker.date.recent({ days: 30 }) : null;

    return {
      user_id: userId,
      lesson_id: lessonId,
      is_completed: isCompleted ? 1 : 0,
      completed_at: completedAt ? completedAt.toISOString() : null,
      time_spent_seconds: faker.number.int({ min: 60, max: 3600 }),
      quiz_score: faker.helpers.arrayElement([null, null, faker.number.int({ min: 0, max: 100 })]),
    };
  }
  
  try {
    console.log("Seeding database...");
    
    await new Promise((resolve, reject) => {
      db.run("DELETE FROM lesson_progress", (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
    await new Promise((resolve, reject) => {
      db.run("DELETE FROM enrollments", (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
    await new Promise((resolve, reject) => {
      db.run("DELETE FROM lessons", (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
    await new Promise((resolve, reject) => {
      db.run("DELETE FROM modules", (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
    await new Promise((resolve, reject) => {
      db.run("DELETE FROM courses", (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    const allCourseIds = [];
    const allModuleIds = [];
    const allLessonIds = [];

    for (let i = 0; i < COURSES_COUNT; i++) {
      const course = generateCourse();
      const courseId = await insertCourse(course);
      allCourseIds.push(courseId);

      const moduleCount = 2;
      for (let j = 1; j <= moduleCount; j++) {
        const module = generateModule(courseId, j);
        const moduleId = await insertModule(module);
        allModuleIds.push(moduleId);

        const lessonCount = 5;
        for (let k = 1; k <= lessonCount; k++) {
          const lesson = generateLesson(moduleId, k);
          const lessonId = await insertLesson(lesson);
          allLessonIds.push(lessonId);
        }
      }
    }

    const enrolledUsers = new Set();
    let enrollmentsCreated = 0;

    while (enrollmentsCreated < ENROLLMENTS_COUNT) {
      const userId = faker.number.int({ min: 1, max: 1000 });
      const courseId = faker.helpers.arrayElement(allCourseIds);
      const key = `${userId}-${courseId}`;

      if (!enrolledUsers.has(key)) {
        const enrollment = generateEnrollment(userId, courseId);
        try {
          await insertEnrollment(enrollment);
          enrolledUsers.add(key);
          enrollmentsCreated++;
        } catch (err) {}
      }
    }

    const progressEntries = new Set();
    let progressCreated = 0;

    while (progressCreated < LESSON_PROGRESS_COUNT) {
      const userId = faker.number.int({ min: 1, max: 1000 });
      const lessonId = faker.helpers.arrayElement(allLessonIds);
      const key = `${userId}-${lessonId}`;

      if (!progressEntries.has(key)) {
        const progress = generateLessonProgress(userId, lessonId);
        try {
          await insertLessonProgress(progress);
          progressEntries.add(key);
          progressCreated++;
        } catch (err) {}
      }
    }

    console.log("Database seeded successfully");
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    db.close();
  }
}

seedDatabase();
