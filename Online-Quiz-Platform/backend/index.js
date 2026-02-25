const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// Get all quizzes
app.get('/api/quizzes', async (req, res) => {
    try {
        const quizzes = await prisma.quiz.findMany();
        res.json(quizzes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get quiz by id with questions
app.get('/api/quizzes/:id', async (req, res) => {
    try {
        const quiz = await prisma.quiz.findUnique({
            where: { id: parseInt(req.params.id) },
            include: { questions: true }
        });
        if (quiz) {
            // Remove correct answers before sending
            const safeQuiz = {
                ...quiz,
                questions: quiz.questions.map(q => {
                    const { answer, ...safeQ } = q;
                    return safeQ;
                })
            };
            res.json(safeQuiz);
        } else {
            res.status(404).json({ error: "Quiz not found" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Submit quiz answers and get score
app.post('/api/quizzes/:id/submit', async (req, res) => {
    try {
        const quizId = parseInt(req.params.id);
        const { answers, user } = req.body;

        const questions = await prisma.question.findMany({
            where: { quizId }
        });

        let score = 0;
        for (const q of questions) {
            const userAnswer = answers.find(a => a.questionId === q.id);
            if (userAnswer && userAnswer.selectedOption === q.answer) {
                score++;
            }
        }

        const result = await prisma.result.create({
            data: {
                quizId,
                user: user || "Anonymous",
                score
            }
        });

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
