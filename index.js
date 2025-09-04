const { ApolloServer } = require("apollo-server");
const { typeDefs } = require("./schema");
const { courses, genres } = require("./database");

const resolvers = {
  Query: {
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
    courses: () => {
      return courses;
    },
    course: (parent, args, context) => {
      const id = args.id;
      const course = courses.find((course) => course.id === id);
      if (!course) {
        return null;
      }
      return course;
    },
    genres: () => {
      return genres;
    },
    genre: (parent, args, context) => {
      const id = args.id;
      const genre = genres.find((genre) => genre.id === id);
      if (!genre) {
        return null;
      }
      return genre;
    },
  },
  Genre: {
    courses: (parent, args, context) => {
      return courses.filter((course) => course.genreId === parent.id);
    },
  },
  Course: {
    genre: (parent, args, context) => {
      return genres.find((genre) => genre.id === parent.genreId);
    },
  },
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`Server ready at ${url}`);
});
