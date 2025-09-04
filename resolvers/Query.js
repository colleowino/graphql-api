const { courses, genres } = require("../database");

exports.Query = {
    welcome: () => {
      return "welcome to the GraphQL API";
    },
    numOfCourses: () => {
      return 12;
    },
    price: () => {
      return 99.99;
    },
    isTrainer: () => {
      return true;
    },
    courses: () => courses,
    course: (parent, args, context) => {
      const id = args.id;
      const course = courses.find((course) => course.id === id);
      if (!course) {
        return null;
      }
      return course;
    },
    genres: () => genres,
    genre: (parent, args, context) => {
      const id = args.id;
      const genre = genres.find((genre) => genre.id === id);
      if (!genre) {
        return null;
      }
      return genre;
    },
};
