import './App.css'
import { Button, ButtonGroup } from "flowbite-react";
import Auth from './pages/Auth';
import Routes from 'react-router-dom'
import Route from 'react-router-dom'

function App() {
 

  return (
    <>
     <Routes>
      <Route path='/login' element={<Auth/>}/>
      <Route path='/register' element={<Auth insideRegister/>}/>
      <Route path='/' element={<Home/>}/>
     </Routes>
    </>
  )
}

export default App
