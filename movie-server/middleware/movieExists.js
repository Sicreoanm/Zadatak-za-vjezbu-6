const movies = [
  { id: 4222334, title: 'The Shawshank Redemption', year: 1994, genre: 'Drama', director: 'Frank Darabont' },
  { id: 5211223, title: 'The Godfather', year: 1972, genre: 'Crime', director: 'Francis Ford Coppola' },
  { id: 4123123, title: 'The Dark Knight', year: 2008, genre: 'Action', director: 'Christopher Nolan' }
];

module.exports = (req, res, next) => {
  const id = parseInt(req.params.id, 10);
  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return res.status(404).json({ message: 'Movie not found' });
  }

  req.movie = movie;
  next();
};