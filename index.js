const { ApolloServer } = require("apollo-server");
const { typeDefs } = require("./schema");
const { Query } = require("./resolvers/Query");
const { Course } = require("./resolvers/Course");
const { Genre } = require("./resolvers/Genre");

const qr = { Query, Course, Genre }

const server = new ApolloServer({ typeDefs,resolvers: qr });

server.listen().then(({ url }) => {
  console.log(`Server ready at ${url}`);
});
