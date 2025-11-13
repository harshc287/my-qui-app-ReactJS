import React, { useState } from 'react';
import AIExplanation from '../AIFeatures/AIExplanation';

const QuizQuestion = ({ 
  question, 
  questionNumber, 
  totalQuestions, 
  onAnswer, 
  onNext 
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showExplanation, setShowExplanation] = useState(false);
  const [answered, setAnswered] = useState(false);

  const handleAnswer = () => {
    if (!selectedAnswer) return;
    
    const isCorrect = selectedAnswer === question.correctAnswer;
    setAnswered(true);
    onAnswer(isCorrect);
  };

  const handleNext = () => {
    setSelectedAnswer('');
    setAnswered(false);
    setShowExplanation(false);
    onNext();
  };

  return (
    <div className="quiz-question">
      <div className="quiz-header">
        <div className="quiz-progress">
          Question {questionNumber} of {totalQuestions}
        </div>
        <div className="question-meta">
          <span className="category-badge">{question.category}</span>
          <span className={`difficulty-badge ${question.difficulty}`}>
            {question.difficulty}
          </span>
        </div>
      </div>
      
      <h2>{question.question}</h2>
      
      <div className="options">
        {question.options.map((option, index) => {
          const optionKey = option.charAt(0);
          let className = 'option';
          
          if (answered) {
            if (optionKey === question.correctAnswer) {
              className += ' correct';
            } else if (optionKey === selectedAnswer && optionKey !== question.correctAnswer) {
              className += ' wrong';
            }
          }
          
          return (
            <button
              key={index}
              className={className}
              onClick={() => !answered && setSelectedAnswer(optionKey)}
              disabled={answered}
            >
              {option}
            </button>
          );
        })}
      </div>

      {!answered ? (
        <button 
          onClick={handleAnswer} 
          disabled={!selectedAnswer}
          className="submit-btn"
        >
          Submit Answer
        </button>
      ) : (
        <div className="question-feedback">
          {selectedAnswer === question.correctAnswer ? (
            <div className="correct-feedback">
              <span className="feedback-icon">✓</span>
              <div>
                <strong>Correct!</strong> Well done!
              </div>
            </div>
          ) : (
            <div className="wrong-feedback">
              <span className="feedback-icon">✗</span>
              <div>
                <strong>Incorrect.</strong> The correct answer is {question.correctAnswer}
              </div>
            </div>
          )}
          
          <div className="feedback-actions">
            <button 
              onClick={() => setShowExplanation(!showExplanation)}
              className="explanation-btn"
            >
              {showExplanation ? 'Hide Explanation' : 'Show Explanation'}
            </button>
            
            <button onClick={handleNext} className="next-btn">
              {questionNumber === totalQuestions ? 'Finish Quiz' : 'Next Question'}
            </button>
          </div>
          
          {showExplanation && (
            <AIExplanation
              question={question.question}
              userAnswer={selectedAnswer}
              correctAnswer={question.correctAnswer}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default QuizQuestion;