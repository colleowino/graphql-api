// const { reviews } = require("../database");
const { db } = require("../database");

exports.Query = {
  numOfCourses: () => {
    return 12;
  },
  price: () => {
    return 99.99;
  },
  isTrainer: () => {
    return true;
  },
  course: (parent, args, { db }) => {
    const id = args.id;
    const course = db.courses.find((course) => course.id === id);
    if (!course) {
      return null;
    }
    return course;
  },
  reviews: (parent, args, { db }) => db.reviews,
  genres: (parent, args, { db }) => db.genres,
  genre: (parent, args, { db }) => {
    const id = args.id;
    const genre = db.genres.find((genre) => genre.id === id);
    if (!genre) {
      return null;
    }
    return genre;
  },
  courses: (parent, args, { db }) => {
    let filteredCourses = db.courses;
    const { filter } = args;
    // let { reviews } = db;
    if (filter) {
      const { discount, avgRating } = filter;
      if (discount)
        filteredCourses = filteredCourses.filter((product) => product.discount);
      if ([1, 2, 3, 4, 5].includes(avgRating)) {
        filteredCourses = filteredCourses.filter((item) => {
          let sum = 0;
          let numOfReviews = 0;
          db.reviews.forEach((review) => {
            if (review.courseId === item.id) {
              sum += review.rating;
              numOfReviews++;
            }
          });
          const avgCourseRating = sum / numOfReviews;
          return avgCourseRating >= avgRating;
        });
      }
    }
    return filteredCourses;
  },
};
