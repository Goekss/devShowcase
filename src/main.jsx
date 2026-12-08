import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
// Lenis'in zorunlu temel stilleri: html/body yüksekliğini "auto"ya çeker,
// böylece scroll limiti içerik büyüdükçe doğru güncellenir (scroll kilidi biter).
import 'lenis/dist/lenis.css'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
