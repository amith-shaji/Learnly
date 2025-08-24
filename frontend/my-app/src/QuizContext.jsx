import React, { createContext, useState } from 'react';

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [quizResults, setQuizResults] = useState(null);

  return (
    <QuizContext.Provider value={{ quizResults, setQuizResults }}>
      {children}
    </QuizContext.Provider>
  );
};
