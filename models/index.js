const sequelize = require('../config/database');
const Author = require('./Author');
const Book = require('./Book');
const Member = require('./Member');
const Borrow = require('./Borrow');

// One-to-Many: Author has many Books
Author.hasMany(Book, { onDelete: 'CASCADE' });
Book.belongsTo(Author);

// Many-to-Many: Members borrow many Books
Member.belongsToMany(Book, { through: Borrow });
Book.belongsToMany(Member, { through: Borrow });

module.exports = { sequelize, Author, Book, Member, Borrow };