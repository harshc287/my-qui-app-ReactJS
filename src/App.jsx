import React, { useState } from 'react';
import QuizStart from './components/Quiz/QuizStart';
import QuizQuestion from './components/Quiz/QuizQuestion';
import QuizResults from './components/Quiz/QuizResults';
import './App.css';

function App() {
  const [quizState, setQuizState] = useState('start');
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);

  const handleQuizStart = (generatedQuestions) => {
    setQuestions(generatedQuestions);
    setQuizState('quiz');
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswers([]);
  };

  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setUserAnswers([...userAnswers, {
      question: questions[currentQuestionIndex].question,
      userAnswer: isCorrect,
      correctAnswer: questions[currentQuestionIndex].correctAnswer
    }]);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizState('results');
    }
  };

  const handleRestart = () => {
    setQuizState('start');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswers([]);
  };

  return (
    <div className="App">
      <div className="quiz-container">
        {quizState === 'start' && (
          <QuizStart onQuizStart={handleQuizStart} />
        )}
        
        {quizState === 'quiz' && questions.length > 0 && (
          <QuizQuestion
            question={questions[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
            onNext={handleNextQuestion}
          />
        )}
        
        {quizState === 'results' && (
          <QuizResults
            score={score}
            totalQuestions={questions.length}
            userAnswers={userAnswers}
            onRestart={handleRestart}
          />
        )}
      </div>
    </div>
  );
}

export default App;