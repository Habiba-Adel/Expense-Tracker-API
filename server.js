require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('./routes/user');
const expenseRoutes = require('./routes/expenses');

const app = express();


app.use(express.json()); 
app.use(cors()); 


app.use('/api/users', userRoutes);
app.use('/api/expenses', expenseRoutes);

//if it is anything else
app.use((req, res, next) => {
  res.status(404).json({ message: 'Route not found' });
});


const PORT = process.env.PORT || 8080;

mongoose.connect(process.env.MONGOURL)
  .then(() => {
    console.log('Connected to MongoDB successfully');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('Failed to connect to MongoDB:', err);
  });

