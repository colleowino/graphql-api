const { ApolloServer, gql } = require("apollo-server");

const typeDefs = gql`
  type Query {
    welcome: String!
    numOfCourses: Int
    price: Float
    isTrainer: Boolean
    courses: [String]
  }
`;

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
      return ["React", "Node", "GraphQL"];
    }
  },
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`Server ready at ${url}`);
});
