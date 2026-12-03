
import { useState } from "react";
import { ClipboardList, Plus, CheckCircle2, XCircle } from "lucide-react";

const initialQuizzes = [
  { id: 1, title: "JavaScript Fundamentals", course: "Full Stack Development", questions: 10, duration: "15 min" },
  { id: 2, title: "Python Basics", course: "Python Programming", questions: 15, duration: "20 min" },
  { id: 3, title: "Machine Learning Quiz", course: "Machine Learning", questions: 10, duration: "15 min" }
];

const questions = [
  { question: "Which keyword declares a variable in JavaScript?", options: ["var", "int", "string", "define"], answer: "var" },
  { question: "Which method converts JSON text into an object?", options: ["JSON.stringify()", "JSON.parse()", "JSON.object()", "JSON.convert()"], answer: "JSON.parse()" },
  { question: "Which symbol is used for strict equality?", options: ["=", "==", "===", "!="], answer: "===" }
];

export default function AssessmentQuiz() {
  const [quizzes, setQuizzes] = useState(initialQuizzes);
  const [activeQuiz, setActiveQuiz] = useState(false);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [newTitle, setNewTitle] = useState("");

  const startQuiz = () => {
    setAnswers({});
    setResult(null);
    setActiveQuiz(true);
  };

  const submitQuiz = () => {
    const score = questions.filter((q, i) => answers[i] === q.answer).length;
    setResult(score);
  };

  const addQuiz = () => {
    if (!newTitle.trim()) return;
    setQuizzes([...quizzes, { id: Date.now(), title: newTitle, course: "General", questions: 3, duration: "10 min" }]);
    setNewTitle("");
  };

  return (
    <div className="page-content">
      <div className="page-heading">
        <div><span className="eyebrow">KNOWLEDGE CHECK</span><h1>Assessments & Quizzes</h1><p>Test your knowledge and measure your understanding.</p></div>
        <div className="inline-create"><input placeholder="New quiz title" value={newTitle} onChange={e => setNewTitle(e.target.value)} /><button className="primary-btn" onClick={addQuiz}><Plus size={17} /> Add Quiz</button></div>
      </div>

      {activeQuiz ? (
        <div className="panel quiz-panel">
          <div className="panel-heading"><div><span className="eyebrow">PRACTICE ASSESSMENT</span><h2>JavaScript Quick Quiz</h2><p>Choose one correct answer for each question.</p></div></div>
          {questions.map((q, i) => (
            <div className="question-card" key={i}>
              <h3>{i + 1}. {q.question}</h3>
              <div className="options-grid">
                {q.options.map(option => <button disabled={result !== null} key={option} className={answers[i] === option ? "option-btn chosen" : "option-btn"} onClick={() => setAnswers({ ...answers, [i]: option })}>{option}</button>)}
              </div>
              {result !== null && <p className={answers[i] === q.answer ? "correct-answer" : "wrong-answer"}>{answers[i] === q.answer ? <CheckCircle2 size={16} /> : <XCircle size={16} />} Correct answer: {q.answer}</p>}
            </div>
          ))}
          {result === null ? <button className="primary-btn" disabled={Object.keys(answers).length !== questions.length} onClick={submitQuiz}>Submit Assessment</button> : <div className="result-box"><h2>Your Score: {result}/{questions.length}</h2><p>{result === questions.length ? "Excellent work! Perfect score." : "Good attempt! Keep practicing."}</p><button className="primary-btn" onClick={() => setActiveQuiz(false)}>Back to Quizzes</button></div>}
          {result === null && <button className="cancel-btn" onClick={() => setActiveQuiz(false)}>Cancel Quiz</button>}
        </div>
      ) : (
        <>
          <div className="module-stats"><div><span>Total Assessments</span><strong>{quizzes.length}</strong></div><div><span>Questions in Practice Quiz</span><strong>3</strong></div><div><span>Assessment Type</span><strong>MCQ</strong></div></div>
          <div className="section-heading"><div><h2>Available assessments</h2><p>Select a quiz to start practicing.</p></div></div>
          <div className="quiz-grid">
            {quizzes.map(q => <div className="quiz-card" key={q.id}><div className="stat-icon purple"><ClipboardList size={23} /></div><h3>{q.title}</h3><p>{q.course}</p><div className="quiz-meta"><span>{q.questions} Questions</span><span>{q.duration}</span></div><button className="primary-btn full-btn" onClick={startQuiz}>Start Quiz</button></div>)}
          </div>
        </>
      )}
    </div>
  );
}
