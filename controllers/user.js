const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//and this is asyc and await cause using the bcrypt and hashing will take time and will block
exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check if user exists and that by using the email cause it is uniqe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already in use' });
    }

    // hash password with using salt of size 10
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    // generate token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWTSECRET,
      { expiresIn: '7h' }
    );
//and then in the last thing we will return the token to the front to store it in the local storage and then attach it in each comming request
    res.status(201).json({ token });
  } catch (err) {
    res.status(500).json({ message: 'Signup failed', error: err.message });
  }
};

exports.signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials: email or password wrong' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials: email or password wrong' });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWTSECRET,
      { expiresIn: '7d' }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: 'Signin failed', error: err.message });
  }
};
