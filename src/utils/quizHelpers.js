// Calculate quiz score and percentage
export const calculateScore = (score, totalQuestions) => {
  const percentage = (score / totalQuestions) * 100;

  return {
    percentage: Math.round(percentage),
    correct: score,
    total: totalQuestions
  };
};

// Return a message and color based on score percentage
export const getScoreMessage = (percentage) => {
  if (percentage >= 90) return { message: "Excellent! 🎉", color: "#4caf50" };
  if (percentage >= 70) return { message: "Great job! 👍", color: "#2196f3" };
  if (percentage >= 50) return { message: "Good effort! 💪", color: "#ff9800" };
  return { message: "Keep practicing! 📚", color: "#f44336" };
};

// Validate quiz settings before starting
export const validateQuizSettings = (topic, difficulty, count) => {
  const errors = [];

  if (!topic.trim()) {
    errors.push('Please enter a quiz topic');
  }

  if (topic.length < 2) {
    errors.push('Topic should be at least 2 characters long');
  }

  if (!['beginner', 'intermediate', 'advanced'].includes(difficulty)) {
    errors.push('Invalid difficulty level');
  }

  if (![3, 5, 10].includes(count)) {
    errors.push('Invalid question count');
  }

  return errors;
};

// Format category names (e.g., "generalKnowledge" -> "General Knowledge")
export const formatCategoryName = (category) => {
  return category
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase());
};

// Return a color for each difficulty level
export const getDifficultyColor = (difficulty) => {
  const colors = {
    easy: '#4caf50',
    medium: '#ff9800',
    hard: '#f44336'
  };
  return colors[difficulty] || '#666';
};
