import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'

import RegisterForm from './RegisterForm'
import AboutUsPage from './pages/AboutUsPage'
import HomePages from './pages/HomePages'
import NabBar from './components/NabBAr'
import Login from './login'

function App() {
  

  return (
    <>
    <NabBar/>
      <Routes>
        <Route path='/' element={<HomePages />} />
        <Route path='/about' element={<AboutUsPage />} />
        <Route path='/registerForm' element={<RegisterForm />} />
      </Routes>

       
      <Routes>
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/login" element={<Login />} />

      </Routes>
        <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/home" element={<HomePages />} />
      </Routes>

      {/* Uncomment to test Myinformation directly */}
      {/* <Myinformation name='Testy' email='testy@gmail.com' /> */}

      {/* Uncomment to test RegisterForm directly */}
      {/* <RegisterForm /> */}

      {/* Example counter (unused) */}
      {/* <div>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increase Count</button>
      </div> */}
    </>
  )
}

export default App
