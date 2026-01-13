const jwt = require('jsonwebtoken');

const generateToken = payload => {
  return jwt.sign(payload, process.env.JWT_SECRET, 
    // {expiresIn: '15min'} //comenting for testing
  );
};

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  console.log(token)
  if (!token) return res.status(401).json({ msg: "No token" });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ msg: "Authentication failed" });
  }
};

module.exports = {generateToken, verifyToken};