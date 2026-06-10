import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react' // 1. Importuj StrictMode
import App from './App.tsx'
import './style/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode> {/* 2. Obuhvati App komponentu */}
    <App />
  </StrictMode>
)