const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { users } = require('../data/db');
const { JWT_SECRET, verifyToken } = require('../middleware/auth');

// FR-1 User Registration
router.post('/register', (req, res) => {
  const { fullName, email, phone, password, role, age, gender, occupation, incomeCategory, socialCategory, state, district } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({ success: false, message: 'Please provide full name, email, and password.' });
  }

  const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existingUser) {
    return res.status(400).json({ success: false, message: 'User with this email already exists.' });
  }

  const newUser = {
    id: `usr_${Date.now()}`,
    fullName,
    email: email.toLowerCase(),
    phone: phone || '',
    password, // Plain text for demo; use bcrypt in prod
    role: role || 'Citizen',
    age: parseInt(age) || 25,
    gender: gender || 'All',
    occupation: occupation || 'Other',
    incomeCategory: incomeCategory || 'Low',
    socialCategory: socialCategory || 'General',
    state: state || 'Uttar Pradesh',
    district: district || 'Lucknow',
    createdAt: new Date().toISOString()
  };

  users.push(newUser);

  const token = jwt.sign(
    { id: newUser.id, email: newUser.email, role: newUser.role, fullName: newUser.fullName },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  const { password: _, ...userWithoutPassword } = newUser;

  res.status(201).json({
    success: true,
    message: 'User registered successfully!',
    token,
    user: userWithoutPassword
  });
});

// FR-2 User Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials.' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role, fullName: user.fullName },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  const { password: _, ...userWithoutPassword } = user;

  res.json({
    success: true,
    message: 'Login successful',
    token,
    user: userWithoutPassword
  });
});

// Get Current User Profile
router.get('/me', verifyToken, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found.' });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.json({ success: true, user: userWithoutPassword });
});

module.exports = router;
