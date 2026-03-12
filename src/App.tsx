 
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Login from './Pages/Login'
import AdminDashboard from './Pages/AdminDashboard'

function App() {
  

  return (
    <>
      <Routes>
        
        <Route path="/login" element={<Login />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        {/* Define your routes here */}
      </Routes>
    </>
  )
}

export default App
