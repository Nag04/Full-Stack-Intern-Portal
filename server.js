const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Dummy data
const users = [
  {
    id: 1,
    name: "Arjun Sharma",
    email: "arjun@example.com",
    referralCode: "arjun2025",
    donationsRaised: 2500,
    rewards: ["Bronze Badge", "First Donation", "Team Player"]
  },
  {
    id: 2,
    name: "Priya Patel",
    email: "priya@example.com",
    referralCode: "priya2025",
    donationsRaised: 4200,
    rewards: ["Silver Badge", "Top Performer", "Community Leader", "Milestone 5K"]
  },
  {
    id: 3,
    name: "Rohit Kumar",
    email: "rohit@example.com",
    referralCode: "rohit2025",
    donationsRaised: 1800,
    rewards: ["Bronze Badge", "Getting Started"]
  },
  {
    id: 4,
    name: "Ananya Singh",
    email: "ananya@example.com",
    referralCode: "ananya2025",
    donationsRaised: 3600,
    rewards: ["Silver Badge", "Consistent Contributor", "Team Player"]
  },
  {
    id: 5,
    name: "Vikram Gupta",
    email: "vikram@example.com",
    referralCode: "vikram2025",
    donationsRaised: 5100,
    rewards: ["Gold Badge", "Top Performer", "Community Leader", "Milestone 5K", "Champion"]
  }
];

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// API Routes
app.post('/api/login', (req, res) => {
  const { email } = req.body;
  const user = users.find(u => u.email === email);
  
  if (user) {
    res.json({ success: true, user });
  } else {
    res.json({ success: false, message: 'User not found' });
  }
});

app.get('/api/user/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

app.get('/api/leaderboard', (req, res) => {
  const leaderboard = users
    .sort((a, b) => b.donationsRaised - a.donationsRaised)
    .map((user, index) => ({
      rank: index + 1,
      name: user.name,
      donationsRaised: user.donationsRaised,
      referralCode: user.referralCode
    }));
  
  res.json(leaderboard);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Visit: http://localhost:${PORT}`);
});