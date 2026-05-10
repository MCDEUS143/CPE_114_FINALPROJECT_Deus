const { Book, Author, Member } = require('../models');

// Get all books
exports.getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.findAll({ include: Author });
    res.status(200).json(books);
  } catch (err) {
    next(err);
  }
};

// Get single book by ID
exports.getBookById = async (req, res, next) => {
  try {
    const book = await Book.findByPk(req.params.id, { include: Author });
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.status(200).json(book);
  } catch (err) {
    next(err);
  }
};

// Create new book
exports.createBook = async (req, res, next) => {
  try {
    const { title, isbn, publishedYear, quantity, AuthorId } = req.body;
    if (!title || !isbn || !AuthorId) {
      return res.status(400).json({ error: 'Title, ISBN, and Author ID are required' });
    }
    const book = await Book.create({ title, isbn, publishedYear, quantity, AuthorId });
    res.status(201).json(book);
  } catch (err) {
    next(err);
  }
};

// Update book
exports.updateBook = async (req, res, next) => {
  try {
    const { title, isbn, publishedYear, quantity, AuthorId } = req.body;
    const book = await Book.findByPk(req.params.id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    await book.update({ title, isbn, publishedYear, quantity, AuthorId });
    res.status(200).json(book);
  } catch (err) {
    next(err);
  }
};

// Delete book
exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    await book.destroy();
    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// Get all members who borrowed a specific book
exports.getBorrowedMembers = async (req, res, next) => {
  try {
    const book = await Book.findByPk(req.params.id, { include: Member });
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.status(200).json(book.Members);
  } catch (err) {
    next(err);
  }
};