import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './modules/NavBar'
import Home from './pages/Home.jsx'
import Quest from './pages/Quest.jsx'
import './App.css'

const App = () => {
  return (
    <BrowserRouter>
      <NavBar />
      <div className="App-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quest" element={<Quest />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App