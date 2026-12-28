import { useState } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Courses from './components/Courses'
import Demo from './components/Demo'
import About from './components/About'
import Contacts from './components/Contacts'

import Login from './pages/Login'

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <div className="app">

      {isLoggedIn ? (

        // If Login is Successful
        <>
          <Navbar />

          <p style={{ textAlign: 'center', padding: '20px' }}>
            Welcome to our React Application!
            Explore our courses and learn new technologies.
          </p>

          <Courses />

          <Demo />



          <About />

          <Contacts />

          
        </>

      ) : (

        // If Login is Not Successful
        <Login onLogin={() => setIsLoggedIn(true)} />

      )}

    </div>
  )
}

export default App
