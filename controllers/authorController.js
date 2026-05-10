const { Author, Book } = require('../models');

// Get all authors
exports.getAllAuthors = async (req, res, next) => {
  try {
    const authors = await Author.findAll({ include: Book });
    res.status(200).json(authors);
  } catch (err) {
    next(err);
  }
};

// Get single author by ID
exports.getAuthorById = async (req, res, next) => {
  try {
    const author = await Author.findByPk(req.params.id, { include: Book });
    if (!author) {
      return res.status(404).json({ error: 'Author not found' });
    }
    res.status(200).json(author);
  } catch (err) {
    next(err);
  }
};

// Create new author
exports.createAuthor = async (req, res, next) => {
  try {
    const { name, country, birthYear } = req.body;
    if (!name || !country) {
      return res.status(400).json({ error: 'Name and country are required' });
    }
    const author = await Author.create({ name, country, birthYear });
    res.status(201).json(author);
  } catch (err) {
    next(err);
  }
};

// Update author
exports.updateAuthor = async (req, res, next) => {
  try {
    const { name, country, birthYear } = req.body;
    const author = await Author.findByPk(req.params.id);
    if (!author) {
      return res.status(404).json({ error: 'Author not found' });
    }
    await author.update({ name, country, birthYear });
    res.status(200).json(author);
  } catch (err) {
    next(err);
  }
};

// Delete author
exports.deleteAuthor = async (req, res, next) => {
  try {
    const author = await Author.findByPk(req.params.id);
    if (!author) {
      return res.status(404).json({ error: 'Author not found' });
    }
    await author.destroy();
    res.status(200).json({ message: 'Author deleted successfully' });
  } catch (err) {
    next(err);
  }
};