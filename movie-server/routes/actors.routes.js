const express = require('express');
const { body, param, validationResult } = require('express-validator');
const actorExists = require('../middleware/actorExists');

const router = express.Router();

let actors = [
  { id: 123, name: 'Morgan Freeman', birthYear: 1937, movies: [4222334] },
  { id: 234, name: 'Marlon Brando', birthYear: 1924, movies: [5211223] },
  { id: 345, name: 'Al Pacino', birthYear: 1940, movies: [5211223] }
];

router.get('/', (req, res) => {
  res.json(actors);
});

router.get(
  '/:id',
  param('id').isInt(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors);
    }
    next();
  },
  actorExists,
  (req, res) => {
    res.json(req.actor);
  }
);

router.post(
  '/',
  body('name').isString().trim().escape(),
  body('birthYear').isInt(),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors);
    }

    const newActor = {
      id: Date.now(),
      name: req.body.name,
      birthYear: req.body.birthYear,
      movies: []
    };

    actors.push(newActor);
    res.status(201).json(newActor);
  }
);

router.patch(
  '/:id',
  param('id').isInt(),
  body('name').optional().isString().trim().escape(),
  body('birthYear').optional().isInt(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors);
    }
    next();
  },
  actorExists,
  (req, res) => {
    if (req.body.name !== undefined) req.actor.name = req.body.name;
    if (req.body.birthYear !== undefined) req.actor.birthYear = req.body.birthYear;

    res.json(req.actor);
  }
);

module.exports = router;