const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');

router.get('/', memberController.getAllMembers);
router.get('/:id', memberController.getMemberById);
router.get('/:id/borrowed-books', memberController.getBorrowedBooks);
router.post('/', memberController.createMember);
router.put('/:id', memberController.updateMember);
router.delete('/:id', memberController.deleteMember);

// Relationship-specific endpoints
router.post('/:memberId/borrow/:bookId', memberController.borrowBook);
router.delete('/:memberId/return/:bookId', memberController.returnBook);

module.exports = router;