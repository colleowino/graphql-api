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

const reviews = [
  {
    id: "rev-01",
    date: "2021-01-01",
    title: "This is bad",
    comment: "when i bought this it broke the computer",
    rating: 4,
    courseId: "book-06",
  },
];

module.exports = { courses, genres, reviews };
