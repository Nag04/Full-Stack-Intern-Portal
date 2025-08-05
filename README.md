# 🌟 Intern Portal - Full Stack Application

A simple full-stack intern dashboard for tracking referral codes and donations raised.

## 🚀 Live Demo
**Access the application here:** https://3000-79061b68-fb3f-4ec9-ab1e-2621fcc46661.proxy.daytona.work

## 📋 Features

### Frontend
- ✅ Responsive login/signup page
- ✅ Interactive dashboard showing:
  - Intern name and email
  - Personal referral code
  - Total donations raised
  - Rewards and achievements
  - Progress tracking with milestones
- ✅ Leaderboard with rankings
- ✅ Modern, mobile-friendly design

### Backend
- ✅ Express.js REST API
- ✅ CORS enabled for cross-origin requests
- ✅ Dummy user data with realistic information
- ✅ API endpoints:
  - `POST /api/login` - User authentication
  - `GET /api/user/:id` - Get user details
  - `GET /api/leaderboard` - Get rankings

## 🛠️ Tech Stack

**Frontend:**
- HTML5, CSS3, Vanilla JavaScript
- Responsive design with CSS Grid and Flexbox
- Local storage for session management

**Backend:**
- Node.js with Express.js
- CORS middleware
- JSON-based dummy data

## 📱 Demo Accounts

Use any of these email addresses to login (password can be anything):

- `arjun@example.com` - Arjun Sharma - ₹2,500 raised
- `priya@example.com` - Priya Patel - ₹4,200 raised  
- `rohit@example.com` - Rohit Kumar - ₹1,800 raised
- `ananya@example.com` - Ananya Singh - ₹3,600 raised
- `vikram@example.com` - Vikram Gupta - ₹5,100 raised

## 🏗️ Project Structure

```
intern-portal/
├── server.js              # Express.js backend server
├── package.json           # Node.js dependencies
├── public/                # Frontend files
│   ├── login.html         # Login page
│   ├── dashboard.html     # Main dashboard
│   ├── leaderboard.html   # Rankings page
│   └── style.css          # Responsive styling
└── README.md             # Documentation
```

## 🚀 Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Access the application:**
   - Open http://localhost:3000 in your browser

## 📊 API Endpoints

### POST /api/login
Login with email and password
```json
{
  "email": "alex@example.com",
  "password": "any_password"
}
```

### GET /api/user/:id
Get user details by ID

### GET /api/leaderboard
Get all users ranked by donations raised

## 🎯 Key Features Implemented

1. **Authentication System** - Simple login with dummy accounts
2. **Personal Dashboard** - Shows user stats, referral code, and achievements
3. **Rewards System** - Badge system based on donation amounts
4. **Leaderboard** - Competitive rankings with visual indicators
5. **Responsive Design** - Works on desktop, tablet, and mobile
6. **Progress Tracking** - Milestone system with progress bars

## 🏆 Bonus Features Added

- ✅ Leaderboard with top 3 highlighting
- ✅ Progress tracking with milestones
- ✅ Badge system (Bronze, Silver, Gold)
- ✅ Mobile-responsive design
- ✅ User session management
- ✅ Visual feedback and animations

## 📦 Deployment Ready

The application is containerized and ready for deployment on:
- Render
- Railway  
- Cyclic
- Heroku
- Any Node.js hosting platform

## 🎨 Design Highlights

- Modern gradient backgrounds
- Card-based layout
- Smooth hover animations
- Responsive grid system
- Professional color scheme
- Intuitive navigation

---

**Created by:** Nagarjun 
**Framework:** Node.js + Express + Vanilla JS  
**Deployment:** Ready for production hosting