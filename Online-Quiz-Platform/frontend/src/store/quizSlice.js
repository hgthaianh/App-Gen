import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

export const fetchQuizzes = createAsyncThunk('quiz/fetchQuizzes', async () => {
    const response = await axios.get(`${API_URL}/quizzes`);
    return response.data;
});

export const fetchQuizById = createAsyncThunk('quiz/fetchQuizById', async (id) => {
    const response = await axios.get(`${API_URL}/quizzes/${id}`);
    return response.data;
});

export const submitQuiz = createAsyncThunk('quiz/submitQuiz', async ({ id, answers, user }) => {
    const response = await axios.post(`${API_URL}/quizzes/${id}/submit`, { answers, user });
    return response.data;
});

const quizSlice = createSlice({
    name: 'quiz',
    initialState: {
        quizzes: [],
        currentQuiz: null,
        status: 'idle',
        error: null,
        result: null,
        answers: [],
    },
    reducers: {
        setAnswer: (state, action) => {
            const { questionId, selectedOption } = action.payload;
            const existing = state.answers.find(a => a.questionId === questionId);
            if (existing) {
                existing.selectedOption = selectedOption;
            } else {
                state.answers.push({ questionId, selectedOption });
            }
        },
        resetQuizState: (state) => {
            state.currentQuiz = null;
            state.answers = [];
            state.result = null;
            state.status = 'idle';
        }
    },
    extraReducers(builder) {
        builder
            .addCase(fetchQuizzes.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.quizzes = action.payload;
            })
            .addCase(fetchQuizById.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchQuizById.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.currentQuiz = action.payload;
            })
            .addCase(submitQuiz.fulfilled, (state, action) => {
                state.result = action.payload;
            });
    }
});

export const { setAnswer, resetQuizState } = quizSlice.actions;
export default quizSlice.reducer;
