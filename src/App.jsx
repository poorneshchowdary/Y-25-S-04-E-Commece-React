import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Components/Header'
import MainContent from './Components/MainContent'
import Footer from './Components/Footer'
import FeedBack from './Components/FeedBack'
import Product from './Components/Product'
import { BrowserRouter } from 'react-router-dom'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Header />
        <MainContent />
      </BrowserRouter>
        <Footer />
      
    </div>
  )
}

export default App