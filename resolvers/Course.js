const { genres } = require("../database");

exports.Course = {
  genre: (parent, args, context) => {
    return genres.find((genre) => genre.id === parent.genreId);
  },
};