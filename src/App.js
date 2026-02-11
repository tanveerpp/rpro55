import React from 'react'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom';
import Home from './Home'
import About from './About'
import Services from './Services'
import PageNotFound from './PageNotFound'
import Admin from './Admin'
import Api from './Api';
import Navbar from './Navbar';
import Signup from './Signup';
import Login from './Login';
import Logout from './Logout';
import Viewcart from './Viewcart';
const App = () => {
  return (
    <>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/viewcart/:email' element={<Viewcart/>}></Route>
        <Route path='/service' element={<Services/>}></Route>
        <Route path='/admin' element={<Admin/>}></Route>
        <Route path='/api' element={<Api/>}></Route>
        <Route path='/signup' element={<Signup/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/logout' element={<Logout/>}></Route>
        <Route path='/*' element={<PageNotFound/>}></Route>
        
      </Routes>
    </>
  )
}

export default App