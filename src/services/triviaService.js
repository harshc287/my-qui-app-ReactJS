import axios from 'axios';

const BASE_URL = 'https://opentdb.com/api.php';

export const triviaService = {
  // Get categories from the API
  getCategories: async () => {
    try {
      const response = await axios.get('https://opentdb.com/api_category.php');
      return response.data.trivia_categories;
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  },

  // Generate quiz questions
  generateQuestions: async (category, difficulty, count = 10) => {
    try {
      const params = {
        amount: count,
        type: 'multiple'
      };

      // Add category if specified (0 is for any category)
      if (category && category !== '0') {
        params.category = category;
      }

      // Add difficulty if specified
      if (difficulty && difficulty !== 'any') {
        params.difficulty = difficulty;
      }

      console.log('Fetching questions with params:', params);
      
      const response = await axios.get(BASE_URL, { params });
      
      if (response.data.response_code !== 0) {
        throw new Error('Failed to fetch questions from the API');
      }

      // Transform the API response to our format
      const transformedQuestions = response.data.results.map((question, index) => {
        // Combine correct and incorrect answers, then shuffle
        const allAnswers = [
          ...question.incorrect_answers,
          question.correct_answer
        ];
        
        // Shuffle answers
        const shuffledAnswers = shuffleArray([...allAnswers]);
        
        // Find the index of correct answer after shuffling
        const correctIndex = shuffledAnswers.findIndex(
          answer => answer === question.correct_answer
        );
        
        // Convert to letter (A, B, C, D)
        const correctAnswer = String.fromCharCode(65 + correctIndex); // 65 = 'A'
        
        return {
          question: decodeHtml(question.question),
          options: shuffledAnswers.map((answer, i) => 
            `${String.fromCharCode(65 + i)}. ${decodeHtml(answer)}`
          ),
          correctAnswer: correctAnswer,
          explanation: `This question is about ${question.category}. Difficulty: ${question.difficulty}`,
          category: question.category,
          difficulty: question.difficulty
        };
      });

      return { questions: transformedQuestions };
    } catch (error) {
      console.error('Error generating questions:', error);
      throw new Error(`Failed to fetch questions: ${error.message}`);
    }
  }
};

// Helper function to shuffle array
function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

// Helper function to decode HTML entities
function decodeHtml(html) {
  const txt = document.createElement('textarea');
  txt.innerHTML = html;
  return txt.value;
}