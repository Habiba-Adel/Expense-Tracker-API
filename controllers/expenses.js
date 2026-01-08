const Expense = require('../models/expenses');

exports.addExpense = async (req, res) => {
  try {
    const expense = await Expense.create({
      ...req.body,
      user: req.user.id//cause after authentication we will attach the user object inside the request 
    });

    res.status(201).json(expense);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: 'Failed to add expense',
      error: err.message
    });
  }
};


exports.getAllExpenses = async (req, res) => {
  try {
    const { filter, startDate, endDate } = req.query;
    const query = { user: req.user.id };

    const now = new Date();

    if (filter === 'week') {
      const fromDate = new Date();
      fromDate.setDate(fromDate.getDate() - 7);
      query.date = { $gte: fromDate };
    }
    
    if (filter === 'month') {
      const fromDate = new Date();
      fromDate.setMonth(fromDate.getMonth() - 1);
      query.date = { $gte: fromDate };
    }
    
    if (filter === '3months') {
      const fromDate = new Date();
      fromDate.setMonth(fromDate.getMonth() - 3);
      query.date = { $gte: fromDate };
    }
// and ensuring that the start and end dates already existed 
    if (filter === 'custom' && startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
//and then the filtered things will be appeared sorted discending
    const expenses = await Expense.find(query).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch expenses' });
  }
};

exports.getExpenseById = async (req, res) => {
  const expense = await Expense.findOne({
    _id: req.params.id,
    user: req.user.id
  });

  if (!expense) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  res.json(expense);
};


exports.updateExpense = async (req, res) => {
  //and for applying the authorization we in the finding find by using the both expense and the user id cause not making the update and delete with just having the expense id only
  //but with also the user id which will be existed in the token if you authenticated 
  const expense = await Expense.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    req.body,
    { new: true }
  );

  if (!expense) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  res.json(expense);
};


exports.deleteExpense = async (req, res) => {
  const expense = await Expense.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id
  });

  if (!expense) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  res.status(204).end();
};
