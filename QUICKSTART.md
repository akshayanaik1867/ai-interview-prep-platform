# 🚀 Quick Start Guide

Get the Student Practice Platform running in 5 minutes!

## Prerequisites

- Node.js v16 or higher installed
- npm or yarn package manager

## Installation Steps

### Option 1: Automated Setup (Recommended)

```bash
# Make the setup script executable (if not already)
chmod +x setup.sh

# Run the setup script
./setup.sh
```

### Option 2: Manual Setup

#### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

#### Step 2: Create Backend Environment File (Optional)

```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your credentials (both are optional)
# MONGODB_URI=your_mongodb_connection_string
# OPENAI_API_KEY=your_openai_api_key
```

**Note**: The app works perfectly without MongoDB and OpenAI!

#### Step 3: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## Running the Application

You'll need **two terminal windows**:

### Terminal 1: Start Backend

```bash
cd backend
npm start
```

You should see:
```
✅ MongoDB Connected Successfully  (or warning if no DB)
🚀 Server is running on port 5000
🔗 API available at http://localhost:5000/api
```

### Terminal 2: Start Frontend

```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

## Access the Application

Open your browser and navigate to:

```
http://localhost:3000
```

## 🎯 First Steps

1. **Explore the Home Page**: See the beautiful landing page with all features
2. **Try Aptitude Test**: Click "Aptitude" → Select category → Start Test
3. **Solve a Coding Problem**: Click "Programming" → Choose a problem → Code it!
4. **Take a Mock Interview**: Click "Interview" → Select type → Start Interview
5. **Check Your Progress**: Click "Progress" to see your stats

## 🔧 Configuration (Optional)

### Setting up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Add it to `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student-practice
   ```

### Setting up OpenAI API

1. Sign up at [OpenAI Platform](https://platform.openai.com/)
2. Create an API key
3. Add it to `backend/.env`:
   ```
   OPENAI_API_KEY=sk-your-api-key-here
   ```

**Benefits**:
- MongoDB: Persistent data storage across restarts
- OpenAI: Dynamic, adaptive interview questions

**Without them**:
- In-memory storage (resets on server restart)
- Pre-written interview questions (still fully functional!)

## 🎨 What You Can Do

### Aptitude Practice
- ✅ Practice 8+ pre-loaded questions
- ✅ Multiple categories and difficulties
- ✅ Timed questions with instant feedback
- ✅ See explanations for all answers

### Programming Challenges
- ✅ Solve 5+ coding problems
- ✅ Write code in JavaScript, Python, Java, or C++
- ✅ Run test cases
- ✅ Get hints when stuck

### Mock Interviews
- ✅ 4 interview types (Technical, Behavioral, HR, Coding)
- ✅ Answer 5 questions per interview
- ✅ Receive detailed feedback
- ✅ Track interview history

### Progress Tracking
- ✅ See overall statistics
- ✅ Category-wise breakdown
- ✅ Visual progress indicators
- ✅ Track improvement over time

## 🐛 Troubleshooting

### Port Already in Use

If port 5000 or 3000 is already in use:

**Backend (Port 5000)**:
```bash
# Edit backend/.env and change:
PORT=5001
```

**Frontend (Port 3000)**:
```bash
# Edit frontend/vite.config.js and change the port in server config
```

### Dependencies Installation Failed

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Backend Can't Connect to MongoDB

**Solution**: The app works without MongoDB! You'll see a warning but everything will function using in-memory storage.

### AI Interviews Not Working

**Solution**: The app works without OpenAI! It uses pre-written interview questions that are still educational and useful.

## 📱 Using the Application

### On Desktop
- Full features available
- Split-screen coding interface
- Rich visual analytics

### On Tablet
- Optimized layout
- Touch-friendly interface
- All features accessible

### On Mobile
- Responsive design
- Simplified navigation
- Core features available

## 🎓 Learning Tips

1. **Start with Easy**: Begin with easy aptitude and programming questions
2. **Read Explanations**: Always review explanations even when you get it right
3. **Use Hints**: Don't hesitate to use hints in programming problems
4. **Practice Regularly**: Consistency is key to improvement
5. **Review Progress**: Check your progress dashboard weekly
6. **Mock Interviews**: Take at least one mock interview per week

## 📊 Sample Session

Here's what a typical practice session might look like:

1. **10 minutes**: Aptitude test (5 questions)
2. **20 minutes**: Solve 1-2 coding problems
3. **15 minutes**: Complete a mock interview
4. **5 minutes**: Review your progress

**Total**: 50 minutes of focused practice!

## 🚀 Next Steps

- Explore all interview types
- Try different programming categories
- Challenge yourself with harder difficulties
- Track your improvement over time
- Practice daily for best results

## 💡 Pro Tips

- **Bookmark the app**: Add `http://localhost:3000` to your bookmarks
- **Full Screen**: Use F11 for distraction-free practice
- **Take Notes**: Keep a notebook for concepts you need to review
- **Time Yourself**: Use the built-in timers to improve speed
- **Review Mistakes**: Learn from every wrong answer

---

**Ready to start? Open http://localhost:3000 and begin your journey! 🎉**

For more details, see the complete [README.md](README.md) and [FEATURES.md](FEATURES.md).
