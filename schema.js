const { gql } = require("apollo-server");

exports.typeDefs = gql`
  type Query {
    numOfCourses: Int
    price: Float
    isTrainer: Boolean
    courses(filter: CoursesFilter): [Course!]!
    course(id: ID!): Course
    genres: [Genre!]!
    genre(id: ID!): Genre
    reviews: [Review!]!
  }

  type Review {
    id: ID!
    date: String!
    title: String!
    comment: String!
    rating: Int!
    courseId: ID!
  }

  type Course {
    id: ID!
    name: String!
    description: String!
    price: Float!
    discount: Boolean!
    genre: Genre
    reviews: [Review!]!
  }

  type Genre {
    id: ID!
    name: String!
    courses(filter: CoursesFilter): [Course!]!
  }

  input CoursesFilter {
    discount: Boolean
    avgRating: Int
  }

  type Mutation {
    addGenre(input: AddGenreInput!): Genre!
    addCourse(input: AddCourseInput!): Course!
    addReview(input: AddReviewInput!): Review!
    deleteGenre(id: ID!): Boolean!
  }
  
  input AddGenreInput {
    name: String!
  }

  input AddCourseInput {
    name: String!
    description: String!
    price: Float!
    discount: Boolean!
    genreId: ID!
  }

  input AddReviewInput {
    date: String!
    title: String!
    comment: String!
    rating: Int!
    courseId: ID!
  }
`;
