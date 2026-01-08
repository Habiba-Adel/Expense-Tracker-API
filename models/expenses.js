const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const expenseSchema = new Schema({

  amount: {
    type: Number,
    required: true,
    min: 0
  },

  category: {
    type: String,
    enum: [
      'groceries',
      'leisure',
      'electronics',
      'utilities',
      'clothing',
      'health',
      'others'
    ],
    required: true
  },

  date: {
    type: Date,
    default: Date.now
  },
//and this is a foriegn key to the user table primary key and it will take a value from the token will be sent in the request
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }

}, {
  timestamps: true
});

const Expense = model('Expense', expenseSchema);
module.exports = Expense;
