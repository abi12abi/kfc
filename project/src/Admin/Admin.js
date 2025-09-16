import React from 'react'
import './nav.css'
import { Link } from 'react-router-dom'
import './Admin'

const Admin = () => {
  return (
    <>
    <div className='nav'>
      <h4 className='mt-5'>Logo</h4>
      <h4 className='mt-5'><Link to='/dashboard'>Dashboard</Link></h4>
    </div>

    </>
    
  )
}

export default Admin
