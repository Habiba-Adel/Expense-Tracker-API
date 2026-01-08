const express = require('express');
const router = express.Router();

const {
  getAllExpenses,
  getExpenseById,
  addExpense,
  updateExpense,
  deleteExpense
} = require('../controllers/expenses');

const auth = require('../middleware/auth');


router.get('/', auth, getAllExpenses);


router.get('/:id', auth, getExpenseById);


router.post('/', auth, addExpense);


router.put('/:id', auth, updateExpense);


router.delete('/:id', auth, deleteExpense);

module.exports = router;
