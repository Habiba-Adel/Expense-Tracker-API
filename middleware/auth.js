const jwt = require('jsonwebtoken');


const auth = (req, res, next) => {
  try {
//first thing we will need to take the authorization header from the request cause it will have token inside it
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Unauthorized: No token provided' });
    }

    const token = authHeader.split(' ')[1]; // Bearer <token>

    //this is verify and return the payload of this token
    const decoded = jwt.verify(token, process.env.JWTSECRET);


    req.user = {
      id: decoded.id,
      email: decoded.email
    };

//getting to the next function which will be the routes to start making the controllers logic 
    next();
  } catch (error) {
    console.error('Auth Middleware Error:', error);
    return res.status(401).json({ message: 'Unauthorized: Invalid token' });
  }
};

module.exports = auth;
