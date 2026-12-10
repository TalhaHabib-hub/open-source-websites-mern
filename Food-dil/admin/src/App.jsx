import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import { Route, Routes } from 'react-router-dom'
import Add from './pages/Add/Add'
import List from './pages/List/List'
import Welcome from './pages/Welcome/Welcome'
import Orders from './pages/Orders/Orders'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  const url = "http://localhost:4000";
  return (
    <div>
    <ToastContainer
      position="top-right"
      autoClose={1700}
      newestOnTop
      closeOnClick
      pauseOnFocusLoss
      draggable
      pauseOnHover
    />
      <Navbar />
      <div className="app-content">
        <Sidebar />
        <main className="page-content">
          <Routes>
            <Route path='/' element={<Welcome url={url} />}/>
            <Route path='/add' element={<Add url={url} />}/>
            <Route path='/list' element={<List url={url}/>}/>
            <Route path='/orders' element={<Orders url={url}/>}/>
          </Routes>
        </main>
      </div>
      
    </div>
  )
}

export default App
