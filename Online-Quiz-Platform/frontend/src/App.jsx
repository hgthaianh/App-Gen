import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import { fetchQuizzes, fetchQuizById, submitQuiz, setAnswer, resetQuizState } from './store/quizSlice';
import { Clock, CheckCircle2, Award } from 'lucide-react';

function QuizList() {
    const dispatch = useDispatch();
    const quizzes = useSelector(state => state.quiz.quizzes);

    useEffect(() => {
        dispatch(fetchQuizzes());
        dispatch(resetQuizState());
    }, [dispatch]);

    return (
        <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
            <h1 className="text-3xl font-extrabold mb-6 text-gray-800 tracking-tight">Available Quizzes</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {quizzes.map(quiz => (
                    <div key={quiz.id} className="p-5 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 bg-gray-50 flex flex-col justify-between">
                        <div>
                            <h2 className="text-xl font-bold text-gray-800 mb-2">{quiz.title}</h2>
                            <div className="flex items-center text-sm text-gray-500 mb-4">
                                <Clock className="w-4 h-4 mr-1 text-blue-500" />
                                <span>{quiz.timeLimit} seconds</span>
                            </div>
                        </div>
                        <Link to={`/quiz/${quiz.id}`} className="mt-4 w-full block text-center bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                            Start Quiz
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

function Quiz() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { currentQuiz, answers, status, result } = useSelector(state => state.quiz);
    const [timeLeft, setTimeLeft] = useState(null);
    const [user, setUser] = useState('');
    const [started, setStarted] = useState(false);

    useEffect(() => {
        dispatch(fetchQuizById(id));
    }, [dispatch, id]);

    useEffect(() => {
        if (started && currentQuiz && timeLeft === null) {
            setTimeLeft(currentQuiz.timeLimit);
        }
    }, [started, currentQuiz, timeLeft]);

    useEffect(() => {
        let timer;
        if (started && timeLeft > 0 && !result) {
            timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        } else if (timeLeft === 0 && !result) {
            handleSubmit();
        }
        return () => clearTimeout(timer);
    }, [started, timeLeft, result]);

    const handleOptionSelect = (questionId, optionIndex) => {
        dispatch(setAnswer({ questionId, selectedOption: optionIndex }));
    };

    const handleSubmit = () => {
        dispatch(submitQuiz({ id: currentQuiz.id, answers, user: user || "Anonymous" }));
    };

    if (status === 'loading' || !currentQuiz) return <div className="text-center mt-20 text-xl font-semibold">Loading quiz...</div>;

    if (result) {
        return (
            <div className="max-w-2xl mx-auto mt-10 p-8 bg-white rounded-2xl shadow-xl border border-gray-100 text-center">
                <Award className="w-20 h-20 mx-auto text-green-500 mb-4" />
                <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Quiz Completed!</h2>
                <p className="text-xl text-gray-600 mb-6">Great job, {result.user}!</p>
                <div className="inline-block bg-green-50 border border-green-200 rounded-lg px-8 py-4 mb-8">
                    <p className="text-sm font-semibold text-green-800 uppercase tracking-wider mb-1">Your Score</p>
                    <div className="text-5xl font-black text-green-600">{result.score} <span className="text-2xl text-green-500 font-bold">/ {currentQuiz.questions?.length}</span></div>
                </div>
                <div>
                    <Link to="/" className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                        Back to Quizzes
                    </Link>
                </div>
            </div>
        );
    }

    if (!started) {
        return (
            <div className="max-w-xl mx-auto mt-20 p-8 bg-white rounded-xl shadow-lg border border-gray-100 text-center">
                <h2 className="text-3xl font-extrabold text-gray-800 mb-4">{currentQuiz.title}</h2>
                <p className="text-gray-600 mb-8 flex items-center justify-center text-lg">
                    <Clock className="w-5 h-5 mr-2 text-blue-500" /> Time Limit: <span className="font-semibold text-gray-900 ml-2">{currentQuiz.timeLimit} seconds</span>
                </p>
                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2 text-left">Your Name (Optional)</label>
                    <input
                        type="text"
                        value={user}
                        onChange={e => setUser(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                </div>
                <button
                    onClick={() => setStarted(true)}
                    className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition shadow-md"
                >
                    Start Quiz Now
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100 relative">
            <div className="sticky top-0 bg-white/90 backdrop-blur-sm py-4 border-b border-gray-100 mb-6 flex justify-between items-center z-10">
                <h2 className="text-2xl font-bold text-gray-800 truncate pr-4">{currentQuiz.title}</h2>
                <div className={`flex items-center font-mono text-xl font-bold px-4 py-2 rounded-lg ${timeLeft < 10 ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-800'}`}>
                    <Clock className="w-5 h-5 mr-2" />
                    {timeLeft}s
                </div>
            </div>

            <div className="space-y-8">
                {currentQuiz.questions?.map((q, index) => {
                    const selected = answers.find(a => a.questionId === q.id)?.selectedOption;
                    return (
                        <div key={q.id} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                <span className="text-blue-600 mr-2">{index + 1}.</span> {q.text}
                            </h3>
                            <div className="space-y-3">
                                {q.options.map((opt, optIndex) => (
                                    <label key={optIndex} className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all duration-200 ${selected === optIndex ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-300 hover:border-gray-400 bg-white'}`}>
                                        <input
                                            type="radio"
                                            name={`question-${q.id}`}
                                            className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                                            onChange={() => handleOptionSelect(q.id, optIndex)}
                                            checked={selected === optIndex}
                                        />
                                        <span className="ml-3 text-gray-700">{opt}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            <button
                onClick={handleSubmit}
                className="mt-8 w-full flex items-center justify-center bg-green-600 text-white font-bold py-4 px-6 rounded-xl hover:bg-green-700 transition shadow-lg text-lg"
            >
                <CheckCircle2 className="w-6 h-6 mr-2" />
                Submit Quiz
            </button>
        </div>
    );
}

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-100 py-8 px-4 font-sans text-gray-900">
                <header className="max-w-6xl mx-auto mb-8 text-center sm:text-left">
                    <Link to="/" className="inline-flex items-center text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-80 transition">
                        <Award className="w-8 h-8 mr-2 text-blue-600" />
                        QuizMaster Pro
                    </Link>
                </header>
                <main>
                    <Routes>
                        <Route path="/" element={<QuizList />} />
                        <Route path="/quiz/:id" element={<Quiz />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
