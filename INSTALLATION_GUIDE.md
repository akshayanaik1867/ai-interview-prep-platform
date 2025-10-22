# 🛠️ Complete Installation Guide

## Step-by-Step Installation Instructions

### Prerequisites Check

Before starting, verify you have these installed:

```bash
# Check Node.js version (should be v16 or higher)
node --version

# Check npm version
npm --version

# If not installed, download from: https://nodejs.org/
```

## Option 1: Quick Install (Recommended)

### Step 1: Run the Setup Script

```bash
# Make sure you're in the project root
cd /workspace

# Make the setup script executable
chmod +x setup.sh

# Run the automated setup
./setup.sh
```

This will:
- ✅ Check Node.js installation
- ✅ Install backend dependencies
- ✅ Create .env file from template
- ✅ Install frontend dependencies
- ✅ Display next steps

### Step 2: Configure Environment (Optional)

```bash
# Edit the backend .env file
nano backend/.env
# or
code backend/.env

# Add your credentials (both optional):
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student-practice
OPENAI_API_KEY=sk-your-api-key-here
```

### Step 3: Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

Wait for:
```
✅ MongoDB Connected Successfully (or warning if no DB)
🚀 Server is running on port 5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Wait for:
```
VITE v5.0.8  ready in 500 ms
➜  Local:   http://localhost:3000/
```

### Step 4: Access the Application

Open your browser: **http://localhost:3000**

---

## Option 2: Manual Installation

### Backend Setup

#### 1. Navigate to Backend Directory
```bash
cd /workspace/backend
```

#### 2. Install Dependencies
```bash
npm install
```

This installs:
- express (Web framework)
- mongoose (MongoDB ODM)
- cors (Cross-origin resource sharing)
- dotenv (Environment variables)
- body-parser (Request body parsing)
- openai (AI integration)

#### 3. Create Environment File
```bash
cp .env.example .env
```

#### 4. Edit .env File (Optional)
```bash
nano .env
```

Add:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
```

**Note**: Leave MongoDB URI and OpenAI API key empty if you don't have them - the app will work with fallbacks!

#### 5. Start Backend Server
```bash
npm start
```

You should see:
```
🚀 Server is running on port 5000
🔗 API available at http://localhost:5000/api
```

### Frontend Setup

#### 1. Open New Terminal & Navigate to Frontend
```bash
cd /workspace/frontend
```

#### 2. Install Dependencies
```bash
npm install
```

This installs:
- react & react-dom (UI library)
- react-router-dom (Routing)
- axios (HTTP client)
- react-icons (Icons)
- react-syntax-highlighter (Code highlighting)
- vite (Build tool)

#### 3. Start Development Server
```bash
npm run dev
```

You should see:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

#### 4. Access Application
Open browser: **http://localhost:3000**

---

## Verification Steps

### 1. Check Backend is Running

```bash
# In a new terminal
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "Student Practice Platform API is running",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### 2. Check Frontend is Running

Visit: **http://localhost:3000**

You should see:
- ✅ Beautiful homepage
- ✅ Navigation bar with links
- ✅ Feature cards
- ✅ Stats section

### 3. Test Aptitude Feature

1. Click "Aptitude" in navbar
2. Select category and difficulty
3. Click "Start Test"
4. Answer a question
5. See results with explanations

### 4. Test Programming Feature

1. Click "Programming" in navbar
2. Click on any problem
3. Write code in editor
4. Click "Run Code"
5. See test results

### 5. Test Interview Feature

1. Click "Interview" in navbar
2. Select interview type
3. Click "Start Interview"
4. Answer questions
5. Receive feedback

### 6. Test Progress Tracking

1. Complete activities (aptitude, programming, interview)
2. Click "Progress" in navbar
3. Verify stats are displayed

---

## Troubleshooting

### Issue: "Port 5000 already in use"

**Solution 1 - Change Backend Port:**
```bash
# Edit backend/.env
PORT=5001
```

**Solution 2 - Kill Process:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill it
kill -9 <PID>
```

### Issue: "Port 3000 already in use"

**Solution - Change Frontend Port:**
```bash
# Edit frontend/vite.config.js
server: {
  port: 3001,  // Changed from 3000
  ...
}
```

### Issue: "npm install fails"

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: "Module not found errors"

**Solution:**
```bash
# Make sure you're in the right directory
pwd

# Reinstall dependencies
npm install

# For ES module issues, ensure package.json has:
"type": "module"
```

### Issue: "MongoDB connection failed"

**This is OK!** The app works without MongoDB.

To fix if you want DB:
1. Check MongoDB URI is correct
2. Verify network access in MongoDB Atlas
3. Ensure username/password are correct
4. Check if IP is whitelisted

### Issue: "OpenAI API error"

**This is OK!** The app works without OpenAI.

To fix if you want AI:
1. Verify API key is valid
2. Check you have credits
3. Ensure API key starts with 'sk-'

### Issue: "CORS errors"

**Solution:**
```bash
# Verify backend CORS is enabled
# Check backend/server.js has:
app.use(cors());

# Clear browser cache
# Hard refresh: Ctrl+Shift+R (or Cmd+Shift+R)
```

### Issue: "Cannot read properties of undefined"

**Solution:**
```bash
# Clear browser localStorage
# Open browser console and run:
localStorage.clear()

# Refresh page
```

---

## Optional: MongoDB Atlas Setup

### 1. Create Account
- Go to: https://www.mongodb.com/cloud/atlas
- Sign up for free account

### 2. Create Cluster
- Choose "FREE" tier (M0)
- Select region closest to you
- Click "Create Cluster"

### 3. Create Database User
- Click "Database Access"
- Click "Add New Database User"
- Create username and password
- Save credentials securely

### 4. Whitelist IP
- Click "Network Access"
- Click "Add IP Address"
- Click "Allow Access from Anywhere" (for development)
- Confirm

### 5. Get Connection String
- Click "Connect"
- Choose "Connect your application"
- Copy connection string
- Replace `<password>` with your password
- Replace `<dbname>` with `student-practice`

### 6. Add to .env
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/student-practice?retryWrites=true&w=majority
```

### 7. Restart Backend
```bash
cd backend
npm start
```

You should see: "✅ MongoDB Connected Successfully"

---

## Optional: OpenAI API Setup

### 1. Create Account
- Go to: https://platform.openai.com/
- Sign up for account
- Add payment method (required for API access)

### 2. Generate API Key
- Go to "API Keys" section
- Click "Create new secret key"
- Copy the key (starts with 'sk-')
- Save it securely (you won't see it again)

### 3. Add to .env
```env
OPENAI_API_KEY=sk-your-actual-api-key-here
```

### 4. Restart Backend
```bash
cd backend
npm start
```

### 5. Test AI Interviews
- Start a mock interview
- Questions will be dynamically generated
- Feedback will be personalized

---

## Development Tips

### Hot Reload is Enabled

- **Frontend**: Changes auto-refresh
- **Backend**: Install nodemon for auto-restart
  ```bash
  cd backend
  npm install -D nodemon
  npm run dev  # Instead of npm start
  ```

### Browser DevTools

- **F12** - Open developer tools
- **Console** - See logs and errors
- **Network** - Monitor API calls
- **Application** - View localStorage

### API Testing

Use tools like:
- **Postman** - GUI for API testing
- **curl** - Command line testing
- **Thunder Client** - VS Code extension

Example:
```bash
# Test aptitude endpoint
curl http://localhost:5000/api/aptitude/categories

# Test programming endpoint  
curl http://localhost:5000/api/programming
```

---

## Production Build

### Frontend Build

```bash
cd frontend
npm run build
```

Creates `dist/` folder with optimized files.

### Deploy Frontend
- Upload `dist/` to Vercel, Netlify, or any static host
- Update API endpoint in code if backend is on different domain

### Deploy Backend
- Use Heroku, Railway, Render, or AWS
- Set environment variables
- Deploy code
- Ensure MongoDB URI is set for persistence

---

## System Requirements

### Minimum
- **OS**: Windows 10, macOS 10.14, Ubuntu 18.04
- **RAM**: 4 GB
- **Disk**: 500 MB free space
- **Node.js**: v16.0.0 or higher

### Recommended
- **OS**: Latest version
- **RAM**: 8 GB or more
- **Disk**: 1 GB free space
- **Node.js**: v18.0.0 or higher

---

## Success Checklist

- ✅ Node.js installed and verified
- ✅ Backend dependencies installed
- ✅ Frontend dependencies installed
- ✅ Backend server running on port 5000
- ✅ Frontend server running on port 3000
- ✅ Can access homepage at localhost:3000
- ✅ Can navigate to all pages
- ✅ Aptitude test works
- ✅ Programming challenges work
- ✅ Mock interviews work
- ✅ Progress tracking works

---

## Getting Help

If you encounter issues:

1. **Check the logs** - Look for error messages in terminal
2. **Verify dependencies** - Run `npm install` again
3. **Clear cache** - Clear browser cache and localStorage
4. **Restart servers** - Stop and restart both servers
5. **Check ports** - Ensure 3000 and 5000 are available
6. **Read error messages** - They usually tell you what's wrong

---

## Next Steps After Installation

1. **Explore the platform** - Try all features
2. **Customize** - Modify code to your needs
3. **Add features** - Extend functionality
4. **Deploy** - Share with others
5. **Practice** - Use it to improve your skills!

---

**Installation complete! Happy learning! 🎉**
