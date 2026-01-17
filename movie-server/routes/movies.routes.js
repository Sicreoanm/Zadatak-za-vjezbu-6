const express = require('express');
const router = express.Router();

let movies = [
  {
    id: 4222334,
    title: "The Shawshank Redemption",
    year: 1994,
    genre: "Drama",
    director: "Frank Darabont"
  },
  {
    id: 5211223,
    title: "The Godfather",
    year: 1972,
    genre: "Crime",
    director: "Francis Ford Coppola"
  },
  {
    id: 4123123,
    title: "The Dark Knight",
    year: 2008,
    genre: "Action",
    director: "Christopher Nolan"
  }
];

router.get('/', (req, res) => {
  res.json(movies);
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return res.status(404).json({ message: 'Movie not found' });
  }

  res.json(movie);
});

router.post('/', (req, res) => {
  const { title, year, genre, director } = req.body;

  const newMovie = {
    id: Date.now(),
    title,
    year,
    genre,
    director
  };

  movies.push(newMovie);
  res.status(201).json(newMovie);
});

router.patch('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return res.status(404).json({ message: 'Movie not found' });
  }

  const { title, year, genre, director } = req.body;

  if (title !== undefined) movie.title = title;
  if (year !== undefined) movie.year = year;
  if (genre !== undefined) movie.genre = genre;
  if (director !== undefined) movie.director = director;

  res.json(movie);
});

module.exports = router;