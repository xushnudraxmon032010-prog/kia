import React from 'react'
import Home from './pages/Home'
import Abaut from './pages/Abaut'
import Navbar from './shared/Navbar'
import Company from './pages/company'
import Footer from './pages/Footer'

const App = () => {
  return (
    <>
    <Navbar/>
    <Home/>
    <Abaut/>
    <Company/>
    <Footer/>
    </>
  )
}

export default App