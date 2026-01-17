const actors = [
  { id: 123, name: 'Morgan Freeman', birthYear: 1937, movies: [4222334] },
  { id: 234, name: 'Marlon Brando', birthYear: 1924, movies: [5211223] },
  { id: 345, name: 'Al Pacino', birthYear: 1940, movies: [5211223] }
];

module.exports = (req, res, next) => {
  const id = parseInt(req.params.id, 10);
  const actor = actors.find(a => a.id === id);

  if (!actor) {
    return res.status(404).json({ message: 'Actor not found' });
  }

  req.actor = actor;
  next();
};