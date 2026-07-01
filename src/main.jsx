/*
  createRoot คือการบอก React ว่า

  ให้นำ Component App
  ไปแสดงใน HTML element ที่ชื่อ root

*/

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
