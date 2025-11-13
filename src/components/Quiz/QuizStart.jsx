import React, { useState, useEffect } from 'react';
import { triviaService } from '../../services/triviaService';
import LoadingSpinner from '../common/LoadingSpinner';

const QuizStart = ({ onQuizStart }) => {
  const [category, setCategory] = useState('0');
  const [difficulty, setDifficulty] = useState('any');
  const [questionCount, setQuestionCount] = useState(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // Load categories on component mount
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const categoriesData = await triviaService.getCategories();
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error loading categories:', error);
        setError('Failed to load categories. Using general knowledge.');
      } finally {
        setLoadingCategories(false);
      }
    };

    loadCategories();
  }, []);

  const handleStartQuiz = async () => {
    setError('');
    setLoading(true);
    
    try {
      const quizData = await triviaService.generateQuestions(
        category, 
        difficulty, 
        questionCount
      );
      onQuizStart(quizData.questions);
    } catch (error) {
      setError(error.message || 'Failed to generate quiz. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="quiz-start">
      <h1>🎯 Trivia Quiz App</h1>
      <p className="quiz-subtitle">Test your knowledge with thousands of questions</p>
      
      <div className="quiz-form">
        {/* Category Selection */}
        <div className="form-group">
          <label htmlFor="category">Category:</label>
          <select 
            id="category"
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            disabled={loading || loadingCategories}
          >
            <option value="0">Any Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          {loadingCategories && <small>Loading categories...</small>}
        </div>

        {/* Difficulty Selection */}
        <div className="form-group">
          <label htmlFor="difficulty">Difficulty:</label>
          <select 
            id="difficulty"
            value={difficulty} 
            onChange={(e) => setDifficulty(e.target.value)}
            disabled={loading}
          >
            <option value="any">Any Difficulty</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        {/* Question Count */}
        <div className="form-group">
          <label htmlFor="count">Number of Questions:</label>
          <select 
            id="count"
            value={questionCount} 
            onChange={(e) => setQuestionCount(parseInt(e.target.value))}
            disabled={loading}
          >
            <option value={5}>5 Questions</option>
            <option value={10}>10 Questions</option>
            <option value={15}>15 Questions</option>
            <option value={20}>20 Questions</option>
          </select>
        </div>
        
        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
          </div>
        )}
        
        <button 
          onClick={handleStartQuiz} 
          disabled={loading}
          className="generate-btn"
        >
          {loading ? (
            <>
              <LoadingSpinner />
              Loading Questions...
            </>
          ) : (
            'Start Quiz'
          )}
        </button>
      </div>
      
      <div className="quiz-tips">
        <h3>💡 How it works:</h3>
        <ul>
          <li>Choose from 24+ categories including Science, History, Sports, and more</li>
          <li>Select your preferred difficulty level</li>
          <li>Answer multiple-choice questions</li>
          <li>Get instant feedback and explanations</li>
          <li>Track your score and improve over time</li>
        </ul>
      </div>

      <div className="api-info">
        <p>
          <strong>Powered by:</strong> Open Trivia Database • 
          <strong> Questions:</strong> 4,000+ • 
          <strong> Free:</strong> Always
        </p>
      </div>
    </div>
  );
};

export default QuizStart;