import { useState } from 'react'
import Navv from './Components/landing/landing.jsx'
import Aboutus from './Components/about us/Aboutus.jsx'
import Skills from './Components/Skills/Skills.jsx'
import Portfolios from './Components/porfilo/Portfolios.jsx'
import Footer from './Components/Footer/Footer.jsx'
import Loginform from './Components/Login/Loginform.jsx'
import Todolist from './Components/Todolist/Todolist.jsx'
import './App.css'

function App() {
  return (
    <>
      <Navv />
      <Aboutus />
      <Skills />
      <Portfolios />
      <Footer />
      {/* <Loginform /> */}
      {/* <Todolist /> */}



    </>
  )
}

export default App
