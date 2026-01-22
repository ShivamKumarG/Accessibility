import { BrowserRouter, Routes, Route } from "react-router-dom"
import AccessibleForm from './components/AccessibleForm'
import './App.css'
import Dashboard from "./components/Dashboard"
// import DashBoard from "./components/dash/DashBoard"


const App =()=> {
  

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AccessibleForm />} /> 
        <Route path="/dashboard" element={<Dashboard />} /> 
       
        
      </Routes>
      </BrowserRouter>
     
    
  )
}

export default App;
