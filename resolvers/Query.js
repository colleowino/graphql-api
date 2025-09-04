const { reviews } = require("../database");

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
  course: (parent, args, context) => {
    const id = args.id;
    const course = context.courses.find((course) => course.id === id);
    if (!course) {
      return null;
    }
    return course;
  },
  reviews: (parent, args, context) => context.reviews,
  genres: (parent, args, context) => context.genres,
  genre: (parent, args, context) => {
    const id = args.id;
    const genre = context.genres.find((genre) => genre.id === id);
    if (!genre) {
      return null;
    }
    return genre;
  },
  courses: (parent, args, context) => {
    let filteredCourses = context.courses;
    const { filter } = args;
    let { reviews } = context;
    if (filter) {
      const { discount, avgRating } = filter;
      if (discount)
        filteredCourses = filteredCourses.filter((product) => product.discount);
      if ([1, 2, 3, 4, 5].includes(avgRating)) {
        filteredCourses = filteredCourses.filter((item) => {
          let sum = 0;
          let numOfReviews = 0;
          reviews.forEach((review) => {
            if (review.courseId === item.id) {
              sum += review.rating;
              numOfReviews++;
            }
          });
          const avgCourseRating = sum / numOfReviews;
          return avgCourseRating >= avgRating;
        });
      }
      return filteredCourses;
    }
  },
};
