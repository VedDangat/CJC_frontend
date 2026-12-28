import { useState } from 'react'
import './Login.css'

function Login({ onLogin }) {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleLogin(event) {
    event.preventDefault()

    if (username === 'ved123@gmail.com' && password === 'ved123') {
      onLogin()
    } else {
      alert('Invalid Username or Password!')
    }
  }

  return (
    <div className="login-page">
      <div className="login-box">

        <h1>Welcome Back!</h1>
        <p className="login-subtitle">Login to your account</p>

        <form onSubmit={handleLogin}>

          <div className="login-input-group">
            <label htmlFor="email">Username</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </div>

          <div className="login-input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>

        </form>
      </div>
    </div>
  )
}

export default Login
