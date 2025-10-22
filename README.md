# 🎓 Student Practice Platform

A comprehensive MERN stack application for students to practice aptitude questions, programming challenges, and AI-powered mock interviews. No login required - start practicing immediately!

## ✨ Features

### 🧠 Aptitude Practice
- **Multiple Categories**: Logical Reasoning, Quantitative Aptitude, Verbal Ability, Data Interpretation, General Knowledge
- **Difficulty Levels**: Easy, Medium, Hard
- **Timed Questions**: Each question has a time limit
- **Instant Feedback**: Get explanations for correct and incorrect answers
- **Category-wise Progress**: Track performance across different categories

### 💻 Programming Challenges
- **Diverse Problem Categories**: Arrays, Strings, Dynamic Programming, Trees, Graphs, Sorting, Searching, and more
- **Multi-language Support**: Write solutions in JavaScript, Python, Java, or C++
- **Interactive Code Editor**: Built-in code editor with syntax support
- **Test Cases**: Run your code against multiple test cases
- **Hints System**: Get hints when you're stuck
- **Detailed Examples**: Learn from comprehensive examples with explanations

### 🎤 AI-Powered Mock Interviews
- **Multiple Interview Types**:
  - Technical Interviews (Data Structures, Algorithms, Problem Solving)
  - Behavioral Interviews (Soft Skills, Past Experiences)
  - HR Rounds (Background, Expectations, Company Fit)
  - Coding Interviews (Live Coding Sessions)
- **AI-Driven Questions**: Questions adapt based on your responses
- **Detailed Feedback**: Get comprehensive feedback on your performance
- **Interview History**: Track all your past interviews

### 📊 Progress Tracking
- **Comprehensive Analytics**: Track your performance across all sections
- **Category-wise Breakdown**: See detailed stats for each category
- **Visual Progress Indicators**: Beautiful charts and progress bars
- **Achievement Tracking**: Monitor your overall improvement

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Icons** - Beautiful icons
- **Vite** - Fast build tool

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (with Mongoose ODM)
- **OpenAI API** - AI-powered interviews (optional)

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB Atlas account** (optional - app works without it)
- **OpenAI API Key** (optional - for AI interviews)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
cd /workspace
```

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

Edit the `.env` file with your credentials:

```env
PORT=5000
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/student-practice?retryWrites=true&w=majority
OPENAI_API_KEY=sk-your-openai-api-key
NODE_ENV=development
```

**Note**: The application works without MongoDB and OpenAI API. It will use in-memory storage and fallback interview questions.

### 3. Frontend Setup

```bash
# Open a new terminal and navigate to frontend folder
cd frontend

# Install dependencies
npm install
```

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# Server will run on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# App will run on http://localhost:3000
```

### 5. Access the Application

Open your browser and navigate to: **http://localhost:3000**

## 📁 Project Structure

```
/workspace
├── backend/
│   ├── models/           # MongoDB models
│   │   ├── AptitudeQuestion.js
│   │   ├── ProgrammingQuestion.js
│   │   └── Progress.js
│   ├── routes/           # API routes
│   │   ├── aptitude.routes.js
│   │   ├── programming.routes.js
│   │   ├── interview.routes.js
│   │   └── progress.routes.js
│   ├── server.js         # Express server
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   │   └── Navbar.jsx
│   │   ├── pages/        # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── AptitudeTest.jsx
│   │   │   ├── ProgrammingPractice.jsx
│   │   │   ├── ProblemDetail.jsx
│   │   │   ├── MockInterview.jsx
│   │   │   └── Progress.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## 🎯 Usage Guide

### Getting Started

1. **No Account Needed**: Start practicing immediately without any signup
2. **Choose Your Path**: Select from Aptitude, Programming, or Interview practice
3. **Track Progress**: Your progress is automatically saved using a session ID

### Aptitude Practice

1. Navigate to **Aptitude** from the navbar
2. Select category and difficulty
3. Click "Start Test" to begin
4. Answer questions within the time limit
5. Review results with detailed explanations

### Programming Practice

1. Go to **Programming** section
2. Browse problems by category or difficulty
3. Click on a problem to open it
4. Write your solution in the code editor
5. Run your code to see test results
6. Use hints if you get stuck

### Mock Interviews

1. Visit the **Interview** section
2. Choose interview type (Technical, Behavioral, HR, or Coding)
3. Click "Start Interview"
4. Answer 5 questions thoughtfully
5. Receive detailed feedback on your performance

### View Progress

1. Click on **Progress** in the navbar
2. See your overall statistics
3. Review category-wise performance
4. Check interview history

## 🔧 Configuration

### MongoDB Atlas Setup (Optional)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Add it to `.env` file in the backend folder

### OpenAI API Setup (Optional)

1. Sign up at [OpenAI](https://platform.openai.com/)
2. Generate an API key
3. Add it to `.env` file in the backend folder

**Note**: Without OpenAI, the app uses pre-written interview questions which work perfectly fine!

## 🎨 Features Highlights

- **No Authentication Required** - Practice instantly
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Dark Theme** - Easy on the eyes
- **Real-time Feedback** - Instant results
- **Progress Persistence** - Your data is saved automatically
- **Beautiful UI** - Modern and intuitive interface
- **Fast Performance** - Built with Vite for optimal speed

## 🐛 Troubleshooting

### Backend won't start
- Make sure port 5000 is not in use
- Check if all dependencies are installed: `npm install`
- Verify `.env` file exists

### Frontend won't start
- Make sure port 3000 is not in use
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

### MongoDB Connection Issues
- Verify your MongoDB URI is correct
- Check if your IP is whitelisted in MongoDB Atlas
- The app works without MongoDB using in-memory storage

### AI Interviews Not Working
- Check if OpenAI API key is valid
- Verify you have credits in your OpenAI account
- The app works without OpenAI using fallback questions

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
1. Build the frontend: `cd frontend && npm run build`
2. Deploy the `dist` folder to your hosting service
3. Update API endpoint in code if needed

### Backend Deployment (Heroku/Railway/Render)
1. Push your code to GitHub
2. Connect to your hosting service
3. Set environment variables
4. Deploy!

## 📝 License

MIT License - feel free to use this project for learning and practice!

## 🤝 Contributing

This is an educational project. Feel free to fork and customize it for your needs!

## 🎉 Acknowledgments

- Built with ❤️ for students
- Icons by React Icons
- UI inspired by modern design principles

---

**Happy Learning! 🚀**

For questions or issues, please check the code or modify it to suit your needs.
