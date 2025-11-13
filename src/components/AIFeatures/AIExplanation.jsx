import React, { useState, useEffect } from 'react';
import { openAIService } from '../../services/openaiService';
import LoadingSpinner from '../common/LoadingSpinner';

const AIExplanation = ({ question, userAnswer, correctAnswer }) => {
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchExplanation = async () => {
      try {
        const aiExplanation = await openAIService.getExplanation(
          question, 
          userAnswer, 
          correctAnswer
        );
        setExplanation(aiExplanation);
      } catch (error) {
        setError('Failed to load explanation. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchExplanation();
  }, [question, userAnswer, correctAnswer]);

  return (
    <div className="ai-explanation">
      <h4>🤖 AI Explanation</h4>
      {loading ? (
        <div className="loading-explanation">
          <LoadingSpinner />
          <p>Generating AI explanation...</p>
        </div>
      ) : error ? (
        <p className="error-text">{error}</p>
      ) : (
        <p>{explanation}</p>
      )}
    </div>
  );
};

export default AIExplanation;