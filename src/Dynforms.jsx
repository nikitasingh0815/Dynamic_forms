// Dynform.jsx
import React, { useState } from 'react';
import './Dynform.css';

const Dynform = () => {
  const [questions, setQuestions] = useState([

    
    { id: 1, text: '' }
  ]);

  // Add a new question
  const addQuestion = () => {
    setQuestions([
      ...questions,
      { id: Date.now(), text: '' }
    ]);
  };

  // Update question text
  const updateQuestion = (id, newText) => {
    setQuestions(questions.map(q =>
      q.id === id ? { ...q, text: newText } : q
    ));
  };

  // Remove a question
  const removeQuestion = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  return (
    <div className="form-container">
      {/* Left: Question Input Area */}
      <div className="form-editor">
        <h2>Questions Editor</h2>
        {questions.map((q, index) => (
          <div key={q.id} className="question-box">
            <label>Question {index + 1}</label>
            <input
              type="text"
              value={q.text}
              onChange={(e) => updateQuestion(q.id, e.target.value)}
              placeholder="Enter your question..."
            />
            <button onClick={() => removeQuestion(q.id)}>➖</button>
          </div>
        ))}
        <button onClick={addQuestion} className="add-button">Add Question</button>
      </div>

      {/* Right: Live Preview */}
      <div className="form-preview">
        <h2>Live Preview</h2>
        {questions.length === 0 && <p>No questions yet.</p>}
        <ul>
          {questions.map((q, index) => (
            <li key={q.id}>
              <strong>Q{index + 1}:</strong> {q.text || <em>(Empty question)</em>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dynform;
