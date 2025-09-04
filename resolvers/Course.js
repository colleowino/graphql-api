exports.Course = {
  genre: (parent, args, context) => {
    return context.genres.find((genre) => genre.id === parent.genreId);
  },
  reviews: (parent, args, context) => {
    const reviews = context.reviews;
    const { id } = parent;
    return reviews.filter((item) => item.courseId === id);
  }
};