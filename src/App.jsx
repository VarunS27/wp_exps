import { useState } from 'react'
import FromHandle from './components/FormHandle'
import UserInfoForm from './components/userForms'
import {BrowserRouter as Router, Route, Routes, BrowserRouter} from "react-router-dom"
function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <BrowserRouter>
          <Routes>
              <Route path='/' element={<FromHandle/>} />
              <Route path='/userForms' element={<UserInfoForm/>} />
          </Routes>
      </BrowserRouter>
    

    </>
  )
}

export default App
