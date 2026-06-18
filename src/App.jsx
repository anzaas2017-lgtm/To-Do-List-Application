import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoLogin from './components/TodoLogin'
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import TodoRegister from './components/TodoRegister'



function App() {
  

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<TodoLogin/>}/>
      <Route path="/register" element={<TodoRegister/>}/>
      <Route path="/todoform" element={<TodoForm/>}/>

    </Routes>
    </BrowserRouter>
   
      {/* <TodoForm/> */}
    </>
  )
}

export default App
