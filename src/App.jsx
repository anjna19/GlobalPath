
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import Universities from './pages/Universities'
import UniversityView from './pages/UniversityView'
import Courses from './pages/Courses'
import Scholarships from './pages/Scholarships'
import Login from './pages/Login'
import Register from './pages/Register'
import Countries from './pages/Countries'
import Query from './pages/Query'
import Admin from './pages/Admin'
import Application from './pages/Application'
import './App.css'

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/university/:id" element={<UniversityView />} />
        <Route path="/universities" element={<Universities />} />
        <Route path="/countries" element={<Countries />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/scholarships" element={<Scholarships />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/query" element={<Query />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/application/:id" element={<Application />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
