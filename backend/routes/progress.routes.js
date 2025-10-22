import express from 'express';
import Progress from '../models/Progress.js';

const router = express.Router();

// In-memory progress storage (fallback)
const progressData = new Map();

// Get or create progress for a session
router.get('/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    
    let progress = await Progress.findOne({ sessionId }).lean();
    
    if (!progress) {
      // Try in-memory storage
      progress = progressData.get(sessionId);
      
      if (!progress) {
        // Create new progress
        progress = {
          sessionId,
          aptitudeStats: {
            totalAttempted: 0,
            totalCorrect: 0,
            categoryWise: {}
          },
          programmingStats: {
            totalAttempted: 0,
            totalSolved: 0,
            categoryWise: {}
          },
          interviewStats: {
            totalInterviews: 0,
            averageScore: 0,
            interviewHistory: []
          },
          lastActive: new Date()
        };
        progressData.set(sessionId, progress);
      }
    }

    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update progress
router.post('/update', async (req, res) => {
  try {
    const { sessionId, type, data } = req.body;
    
    let progress = progressData.get(sessionId) || {
      sessionId,
      aptitudeStats: { totalAttempted: 0, totalCorrect: 0, categoryWise: {} },
      programmingStats: { totalAttempted: 0, totalSolved: 0, categoryWise: {} },
      interviewStats: { totalInterviews: 0, averageScore: 0, interviewHistory: [] },
      lastActive: new Date()
    };

    if (type === 'aptitude') {
      progress.aptitudeStats.totalAttempted++;
      if (data.isCorrect) progress.aptitudeStats.totalCorrect++;
      
      if (!progress.aptitudeStats.categoryWise[data.category]) {
        progress.aptitudeStats.categoryWise[data.category] = { attempted: 0, correct: 0 };
      }
      progress.aptitudeStats.categoryWise[data.category].attempted++;
      if (data.isCorrect) progress.aptitudeStats.categoryWise[data.category].correct++;
    } else if (type === 'programming') {
      progress.programmingStats.totalAttempted++;
      if (data.solved) progress.programmingStats.totalSolved++;
      
      if (!progress.programmingStats.categoryWise[data.category]) {
        progress.programmingStats.categoryWise[data.category] = { attempted: 0, solved: 0 };
      }
      progress.programmingStats.categoryWise[data.category].attempted++;
      if (data.solved) progress.programmingStats.categoryWise[data.category].solved++;
    } else if (type === 'interview') {
      progress.interviewStats.totalInterviews++;
      progress.interviewStats.interviewHistory.push({
        date: new Date(),
        type: data.interviewType,
        score: data.score || 0,
        feedback: data.feedback
      });
      
      // Calculate average score
      const totalScore = progress.interviewStats.interviewHistory.reduce((sum, i) => sum + (i.score || 0), 0);
      progress.interviewStats.averageScore = totalScore / progress.interviewStats.totalInterviews;
    }

    progress.lastActive = new Date();
    progressData.set(sessionId, progress);

    // Try to save to DB
    try {
      await Progress.findOneAndUpdate(
        { sessionId },
        progress,
        { upsert: true, new: true }
      );
    } catch (dbError) {
      console.log('DB save failed, using in-memory storage');
    }

    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get leaderboard (top performers)
router.get('/leaderboard/top', async (req, res) => {
  try {
    const allProgress = Array.from(progressData.values());
    
    const leaderboard = allProgress
      .map(p => ({
        sessionId: p.sessionId.substring(0, 8) + '...',
        aptitudeScore: p.aptitudeStats.totalAttempted > 0 
          ? Math.round((p.aptitudeStats.totalCorrect / p.aptitudeStats.totalAttempted) * 100) 
          : 0,
        programmingSolved: p.programmingStats.totalSolved,
        interviewAvg: Math.round(p.interviewStats.averageScore * 10) / 10,
        totalActivity: p.aptitudeStats.totalAttempted + p.programmingStats.totalAttempted + p.interviewStats.totalInterviews
      }))
      .filter(p => p.totalActivity > 0)
      .sort((a, b) => b.totalActivity - a.totalActivity)
      .slice(0, 10);

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
