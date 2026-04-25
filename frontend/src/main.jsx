import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// On a retiré <React.StrictMode> pour éviter les conflits de connexion Supabase
ReactDOM.createRoot(document.getElementById('root')).render(
    <App />
)