const { ApolloServer, gql } = require("apollo-server");

const typeDefs = gql`
  type Query {
    welcome: String!
    numOfCourses: Int
    price: Float
    isTrainer: Boolean
    courses: [Course]
    course(id: ID!): Course
  }
  type Course {
    id: String!
    name: String!
    description: String!
    price: Float!
    discount: Boolean!
  }
`;

const courses = [
  {
    id: "book-06",
    name: "TypeScript Basics",
    description: "TypeScript Basics for beginners",
    price: 599.99,
    discount: false,
  },
  {
    id: "book-07",
    name: "GraphQL Basics",
    description: "GraphQL Basics for beginners",
    price: 499.99,
    discount: true,
  },
  {
    id: "book-08",
    name: "NextJS Basics",
    description: "NextJS Basics for beginners",
    price: 599.99,
    discount: false,
  },
];

const resolvers = {
  Query: {
    welcome: () => {
      return null;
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
      if(!course) {
        return null;
      }
      return course;
    }
  },
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`Server ready at ${url}`);
});
