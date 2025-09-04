const { ApolloServer, gql } = require("apollo-server");

const typeDefs = gql`
  type Query {
    welcome: String!
    numOfCourses: Int
    price: Float
    isTrainer: Boolean
    courses: [Course]!
    course(id: ID!): Course
    genres: [Genre!]!
    genre(id: ID!): Genre
  }
  type Course {
    id: ID!
    name: String!
    description: String!
    price: Float!
    discount: Boolean!
    genre: Genre
  }
  type Genre {
    id: ID!
    name: String!
    courses: [Course!]!
  }
`;

const genres = [
  { id: "cat-01", name: "Fiction" },
  { id: "cat-02", name: "Non-Fiction" },
  { id: "cat-03", name: "Science Fiction" },
  { id: "cat-04", name: "Fantasy" },
];

const courses = [
  {
    id: "book-06",
    name: "TypeScript Basics",
    description: "TypeScript Basics for beginners",
    price: 599.99,
    discount: false,
    genreId: "cat-01",
  },
  {
    id: "book-07",
    name: "GraphQL Basics",
    description: "GraphQL Basics for beginners",
    price: 499.99,
    discount: true,
    genreId: "cat-02",
  },
  {
    id: "book-08",
    name: "NextJS Basics",
    description: "NextJS Basics for beginners",
    price: 599.99,
    discount: false,
    genreId: "cat-03",
  },
];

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
