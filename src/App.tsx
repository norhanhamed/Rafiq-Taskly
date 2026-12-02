
import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Signup from './Auth/SignUp'
import Login from './Auth/Login'

function App() {

  return (
    <BrowserRouter >
      <Routes>
        <Route path='/sign-up' element={<Signup /> } />
                <Route path='/login' element={<Login /> } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
