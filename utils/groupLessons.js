const groupLessonsByModules = (rows) => {
  const modulesWithLessons = rows.reduce((acc, row) => {
    if (!acc[row.id]) {
      acc[row.id] = {
        id: row.id,
        title: row.title,
        order_index: row.order_index,
        lessons: [],
      };
    }

    if (row.lesson_id) {
      acc[row.id].lessons.push({
        id: row.lesson_id,
        title: row.lesson_title,
        content_type: row.content_type,
        content_url: row.content_url,
        duration_minutes: row.duration_minutes,
        order_index: row.lesson_order,
      });
    }

    return acc;
  }, {});

  return modulesWithLessons;
};

module.exports = { groupLessonsByModules };
