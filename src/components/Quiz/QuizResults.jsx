import React from 'react';
import { calculateScore, getScoreMessage } from '../../utils/quizHelpers';

const QuizResults = ({ score, totalQuestions, userAnswers, onRestart }) => {
  const { percentage, correct, total } = calculateScore(score, totalQuestions);
  const { message, color } = getScoreMessage(percentage);

  return (
    <div className="results-container">
      <h1>Quiz Complete! 🎉</h1>
      
      <div className="results-score" style={{ color }}>
        {correct} / {total}
      </div>
      
      <div className="results-percentage" style={{ color }}>
        {percentage}%
      </div>
      
      <p className="results-message" style={{ color }}>
        {message}
      </p>
      
      <div className="results-breakdown">
        <h3>Performance Summary:</h3>
        <div className="performance-bar">
          <div 
            className="performance-fill"
            style={{ 
              width: `${percentage}%`,
              backgroundColor: color
            }}
          ></div>
        </div>
        <p>You answered {correct} out of {total} questions correctly.</p>
      </div>
      
      <button onClick={onRestart} className="restart-btn">
        Start New Quiz
      </button>
      
      <div className="improvement-tips">
        <h3>📚 Tips for Improvement:</h3>
        <ul>
          {percentage < 70 && <li>Review the topics you missed</li>}
          <li>Try different difficulty levels</li>
          <li>Practice regularly to improve retention</li>
          <li>Use AI explanations to understand concepts better</li>
        </ul>
      </div>
    </div>
  );
};

export default QuizResults;