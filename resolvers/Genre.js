const { courses } = require("../database");

exports.Genre = {
  courses: (parent, args, context) => {
    return courses.filter((course) => course.genreId === parent.id);
  },
};