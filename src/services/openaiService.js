// We'll keep this service but only use it for AI explanations
// Remove the generateQuestions function from here

export const openAIService = {
  getExplanation: async (question, userAnswer, correctAnswer) => {
    // For now, return a simple explanation since we don't have OpenAI
    // In a real app, you could keep OpenAI for explanations only
    return `The correct answer is ${correctAnswer}. This question tests your knowledge on the topic. Review the related concepts to improve your understanding.`;
  }
};