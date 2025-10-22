# 🏛️ Architecture Documentation

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         USER BROWSER                         │
│                     http://localhost:3000                    │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ HTTP Requests
                        ▼
┌─────────────────────────────────────────────────────────────┐
│                    REACT FRONTEND (Vite)                     │
│  ┌────────────┐  ┌────────────┐  ┌───────────────────────┐ │
│  │   Router   │  │ Components │  │    Pages              │ │
│  │            │  │            │  │  - Home               │ │
│  │ React      │  │ - Navbar   │  │  - Aptitude           │ │
│  │ Router     │  │            │  │  - Programming        │ │
│  │ DOM v6     │  │            │  │  - ProblemDetail      │ │
│  │            │  │            │  │  - MockInterview      │ │
│  │            │  │            │  │  - Progress           │ │
│  └────────────┘  └────────────┘  └───────────────────────┘ │
│                                                              │
│  State Management: useState, useEffect                       │
│  API Client: Axios                                          │
│  Styling: CSS Modules                                        │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ REST API Calls
                        │ (axios)
                        ▼
┌─────────────────────────────────────────────────────────────┐
│                  EXPRESS.js BACKEND API                      │
│                   http://localhost:5000                      │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                   Routes Layer                        │  │
│  │  /api/aptitude     - Aptitude questions endpoints    │  │
│  │  /api/programming  - Coding problems endpoints       │  │
│  │  /api/interview    - Mock interview endpoints        │  │
│  │  /api/progress     - Progress tracking endpoints     │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                 Controllers Layer                     │  │
│  │  - Request validation                                 │  │
│  │  - Business logic                                     │  │
│  │  - Response formatting                                │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                   Models Layer                        │  │
│  │  - AptitudeQuestion (Schema)                         │  │
│  │  - ProgrammingQuestion (Schema)                      │  │
│  │  - Progress (Schema)                                  │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────┬─────────────────────────┬──────────────────────┘
            │                         │
            │                         │
            ▼                         ▼
┌──────────────────────┐  ┌──────────────────────────────────┐
│   MongoDB Atlas      │  │       OpenAI API                 │
│   (Optional)         │  │       (Optional)                 │
│                      │  │                                  │
│ - Persistent Storage │  │ - AI Interview Questions         │
│ - User Progress      │  │ - Dynamic Q&A                    │
│ - Question Bank      │  │ - Feedback Generation            │
└──────────────────────┘  └──────────────────────────────────┘
            │                         │
            │                         │
            ▼                         ▼
    Fallback: In-Memory      Fallback: Pre-written
         Storage                  Questions
```

## Component Hierarchy

```
App
├── Navbar
│   └── Navigation Links
│
└── Routes
    ├── Home
    │   ├── Hero Section
    │   ├── Stats Display
    │   ├── Features Grid
    │   └── CTA Section
    │
    ├── AptitudeTest
    │   ├── Test Setup (Category/Difficulty Selection)
    │   ├── Question Display
    │   ├── Timer Component
    │   ├── Options Selector
    │   └── Results View
    │
    ├── ProgrammingPractice
    │   ├── Filters Section
    │   ├── Problems Grid
    │   └── Problem Cards
    │
    ├── ProblemDetail
    │   ├── Problem Description Panel
    │   │   ├── Problem Info
    │   │   ├── Examples
    │   │   ├── Constraints
    │   │   └── Hints
    │   │
    │   └── Code Editor Panel
    │       ├── Language Selector
    │       ├── Code Textarea
    │       └── Results Display
    │
    ├── MockInterview
    │   ├── Interview Setup
    │   │   └── Type Selection
    │   │
    │   ├── Interview Session
    │   │   ├── Progress Bar
    │   │   ├── Question Display
    │   │   ├── Answer Input
    │   │   └── Tips Section
    │   │
    │   └── Feedback View
    │       ├── Score Display
    │       ├── Detailed Feedback
    │       └── Interview Summary
    │
    └── Progress
        ├── Overview Cards
        ├── Aptitude Breakdown
        ├── Programming Breakdown
        ├── Interview History
        └── Achievements
```

## Data Flow

### 1. Aptitude Test Flow

```
User Action → Frontend State Update → API Call → Backend Processing
    ↓                                                      ↓
Select Category                                    Fetch Questions
    ↓                                                      ↓
Start Test                                         Return Questions
    ↓                                                      ↓
Answer Question                                    Validate Answer
    ↓                                                      ↓
Submit Answer → API Call → Check Correctness → Update Progress
    ↓                                                      ↓
Display Result ← Return Feedback ← Calculate Score ← Save to DB/Memory
```

### 2. Programming Practice Flow

```
Browse Problems → Filter by Category/Difficulty → Select Problem
        ↓                                               ↓
API Call: GET /api/programming                  GET /api/programming/:id
        ↓                                               ↓
Display List                                    Display Problem Details
        ↓                                               ↓
User Writes Code → Select Language → Click Run → POST /api/programming/submit
        ↓                                               ↓
Backend Validates                               Run Test Cases (Mock)
        ↓                                               ↓
Return Results → Display Pass/Fail → Update Progress → Save Stats
```

### 3. Mock Interview Flow

```
Select Interview Type → POST /api/interview/start
        ↓
AI/Fallback Generates Question → Return First Question
        ↓
User Types Answer → POST /api/interview/answer
        ↓
Backend Processes Answer → Generate Next Question
        ↓
Repeat 5 times
        ↓
Interview Complete → Generate Feedback → Return Detailed Report
        ↓
Display Feedback → Update Progress → Save Interview History
```

### 4. Progress Tracking Flow

```
Any Activity (Aptitude/Programming/Interview)
        ↓
POST /api/progress/update
        ↓
Backend Updates Progress Object
        ↓
Save to MongoDB or In-Memory Map
        ↓
User Views Progress → GET /api/progress/:sessionId
        ↓
Backend Retrieves Data → Calculate Stats → Return to Frontend
        ↓
Display Visual Charts and Breakdowns
```

## State Management

### Frontend State (React useState/useEffect)

```javascript
// Session Management
sessionId (localStorage) → Persistent across page refreshes

// Aptitude Test State
- questions[]
- currentQuestion (index)
- selectedAnswer
- answers[]
- showResult
- timeLeft
- category
- difficulty

// Programming Practice State
- problems[]
- filteredProblems[]
- code (string)
- language
- result
- showHints

// Mock Interview State
- interviewTypes[]
- selectedType
- sessionActive
- currentSession
- currentQuestion
- answer
- feedback

// Progress State
- progress (object with all stats)
- loading
```

### Backend State (In-Memory Maps)

```javascript
// Without Database
progressData (Map) → sessionId → progress object
interviewSessions (Map) → sessionId → interview session

// Sample Data Arrays
sampleQuestions (Array) → Aptitude questions
sampleProblems (Array) → Programming problems
defaultQuestions (Object) → Interview fallback questions
```

## API Response Formats

### Aptitude Question Response
```json
{
  "category": "Logical Reasoning",
  "difficulty": "Easy",
  "question": "Question text...",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctAnswer": 0,
  "explanation": "Detailed explanation...",
  "timeLimit": 60
}
```

### Programming Problem Response
```json
{
  "id": "1",
  "title": "Two Sum",
  "difficulty": "Easy",
  "description": "Problem description...",
  "category": "Arrays",
  "examples": [...],
  "testCases": [...],
  "hints": [...],
  "starterCode": {
    "javascript": "function...",
    "python": "def...",
    ...
  }
}
```

### Submit Code Response
```json
{
  "passed": true,
  "totalTests": 5,
  "passedTests": 5,
  "executionTime": "45ms",
  "memoryUsed": "15MB",
  "testResults": [...]
}
```

### Interview Feedback Response
```json
{
  "type": "Technical Interview",
  "duration": 12,
  "questionsAnswered": 5,
  "detailedFeedback": "Strengths:...\nAreas for improvement:...\nScore: 7/10",
  "completedAt": "2024-01-01T12:00:00Z"
}
```

### Progress Response
```json
{
  "sessionId": "abc123",
  "aptitudeStats": {
    "totalAttempted": 15,
    "totalCorrect": 12,
    "categoryWise": {...}
  },
  "programmingStats": {
    "totalAttempted": 8,
    "totalSolved": 5,
    "categoryWise": {...}
  },
  "interviewStats": {
    "totalInterviews": 3,
    "averageScore": 7.5,
    "interviewHistory": [...]
  }
}
```

## Security Considerations

### Current Implementation
- ✅ No sensitive data stored
- ✅ No authentication required
- ✅ CORS enabled for local development
- ✅ Environment variables for secrets
- ✅ Input validation on backend

### For Production Deployment
- Add rate limiting
- Implement API authentication
- Add request validation middleware
- Secure MongoDB connection
- Use HTTPS only
- Add CSP headers
- Implement logging
- Add error monitoring

## Performance Optimizations

### Frontend
- Component memoization opportunities
- Lazy loading for routes
- Code splitting
- Image optimization
- CSS minification
- Debouncing for search/filters

### Backend
- Database indexing (if using MongoDB)
- Response caching
- Gzip compression
- Connection pooling
- Query optimization
- API rate limiting

## Scalability Considerations

### Current Capacity
- Suitable for: 100-1000 concurrent users
- In-memory storage limitations
- Single server deployment

### To Scale
1. **Database**: Migrate to MongoDB for persistence
2. **Caching**: Add Redis for session management
3. **Load Balancing**: Multiple backend instances
4. **CDN**: Static asset delivery
5. **Microservices**: Separate interview, aptitude, programming services
6. **Queue System**: Background job processing
7. **Monitoring**: Application performance monitoring

## Error Handling Strategy

### Frontend
```javascript
try-catch blocks → User-friendly error messages → Fallback UI
```

### Backend
```javascript
Validation → Try-Catch → Error Middleware → Structured Error Response
```

### Graceful Degradation
- MongoDB down → Use in-memory storage
- OpenAI down → Use fallback questions
- Network error → Show retry option
- Invalid data → Show helpful message

---

**This architecture supports rapid development, easy maintenance, and future scalability!**
