const { Member, Book } = require('../models');

// Get all members
exports.getAllMembers = async (req, res, next) => {
  try {
    const members = await Member.findAll({ include: Book });
    res.status(200).json(members);
  } catch (err) {
    next(err);
  }
};

// Get single member by ID
exports.getMemberById = async (req, res, next) => {
  try {
    const member = await Member.findByPk(req.params.id, { include: Book });
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }
    res.status(200).json(member);
  } catch (err) {
    next(err);
  }
};

// Create new member
exports.createMember = async (req, res, next) => {
  try {
    const { name, email, phone, address } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    const member = await Member.create({ name, email, phone, address });
    res.status(201).json(member);
  } catch (err) {
    next(err);
  }
};

// Update member
exports.updateMember = async (req, res, next) => {
  try {
    const { name, email, phone, address } = req.body;
    const member = await Member.findByPk(req.params.id);
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }
    await member.update({ name, email, phone, address });
    res.status(200).json(member);
  } catch (err) {
    next(err);
  }
};

// Delete member
exports.deleteMember = async (req, res, next) => {
  try {
    const member = await Member.findByPk(req.params.id);
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }
    await member.destroy();
    res.status(200).json({ message: 'Member deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// Borrow a book
exports.borrowBook = async (req, res, next) => {
  try {
    const { memberId, bookId } = req.params;
    const member = await Member.findByPk(memberId);
    const book = await Book.findByPk(bookId);

    if (!member || !book) {
      return res.status(404).json({ error: 'Member or Book not found' });
    }

    if (book.quantity <= 0) {
      return res.status(400).json({ error: 'Book is not available for borrowing' });
    }

    await member.addBook(book);
    await book.update({ quantity: book.quantity - 1 });
    res.status(200).json({ message: 'Book borrowed successfully' });
  } catch (err) {
    next(err);
  }
};

// Return a book
exports.returnBook = async (req, res, next) => {
  try {
    const { memberId, bookId } = req.params;
    const member = await Member.findByPk(memberId);
    const book = await Book.findByPk(bookId);

    if (!member || !book) {
      return res.status(404).json({ error: 'Member or Book not found' });
    }

    await member.removeBook(book);
    await book.update({ quantity: book.quantity + 1 });
    res.status(200).json({ message: 'Book returned successfully' });
  } catch (err) {
    next(err);
  }
};

// Get all books borrowed by a member
exports.getBorrowedBooks = async (req, res, next) => {
  try {
    const member = await Member.findByPk(req.params.id, { include: Book });
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }
    res.status(200).json(member.Books);
  } catch (err) {
    next(err);
  }
};