import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
    // React.StrictMode can cause double-rendering with dnd which we will be mindful of
    <App />
)
