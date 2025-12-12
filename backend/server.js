const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;
const USERS_DIR = 'C:/Users/rohit/Desktop/key_users';

app.use(cors());
app.use(express.json());

// Ensure users directory exists
if (!fs.existsSync(USERS_DIR)) {
  fs.mkdirSync(USERS_DIR, { recursive: true });
}
app.get('/', (req, res) => {
  res.send('Backend server is running');
});

app.post('/signup', (req, res) => {
  const { username, name, department, title, password } = req.body;

  if (!username || !name || !department || !title || !password) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  if (password.length < 4) {
    return res.status(400).json({ error: 'Password must be at least 4 characters.' });
  }

  const userFile = path.join(USERS_DIR, `${username}.json`);

  fs.writeFile(userFile, JSON.stringify(req.body, null, 2), (err) => {
    if (err) {
      console.error('Error saving user:', err);
      return res.status(500).json({ error: 'Failed to save user data.' });
    }
    res.json({ message: 'User signed up successfully!' });
  });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});