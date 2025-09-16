import React from 'react'
import Nav from './Component/Nav'
import Footer from './Component/Footer'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Kfc1 from './Pages/Kfc1'
import Menu from './Pages/Menu'
import Deals from './Pages/Deals'
import Signin from './Pages/Signin'
import Login from './Pages/Login'
import Form from './Pages/Form'
import Cart from './Pages/Cart'
import Admin from './Admin/Admin'
import Dashboard from './Admin/Dashboard'
import Upload from './Admin/Upload'
import Edit from './Admin/Edit'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Nav/>
      <Routes>

          <Route path='/' element={<Kfc1/>}/>
          <Route path='/menu' element={<Menu/>}/>
          <Route path='/deal' element={<Deals/>}/>
          <Route path='/signin'element={<Signin/>}/>  
          <Route path='/login' element={<Login/>}/>
          <Route path='/form' element={<Form/>}/>
          <Route path='/cart' element={<Cart/>}/> 
          <Route path='/admin' element={<Admin/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path='/uploadform' element={<Upload/>}/>
          <Route 
          
          path="/edit/:id"
          element={<Edit/>}
          loader={( params) =>
            fetch(`http://localhost:5000/getfood/${params.id}`)
          }
          />
          

          

     </Routes>
      



      <Footer/>

      
      
      
      </BrowserRouter>
    </div>
  )
}

export default App
