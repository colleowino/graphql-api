exports.Course = {
  genre: (parent, args, context) => {
    const db = context.db
    return db.genres.find((genre) => genre.id === parent.genreId);
  },
  reviews: (parent, args, context) => {
    const db = context.db;
    const { id } = parent;
    return db.reviews.filter((item) => item.courseId === id);
  }
};