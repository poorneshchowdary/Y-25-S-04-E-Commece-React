import React from 'react'
import '../App.css'
import Navlinks from './Navlinks'

function Header() {
  return (
    <div className="header common">
      <Navlinks />
      <img src="/logo.png" alt="Logo" />
      <p>E-Commerce Store</p>
    </div>
  )
}

export default Header