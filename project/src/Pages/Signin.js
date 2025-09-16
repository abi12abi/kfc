import React from 'react'
import'../Component/signin.css'
import { Link } from 'react-router-dom'


const Signin = () => {
  return (
    <>
    <div className='cnt6'>
      <p>Sign in/Sign up</p>
      <img src='https://login.kfc.co.in/auth/resources/jdsrg/login/kfcIndiaLoginUIDev_04_07_2025_15_05/images/KFC_logo.svg' alt=''/>
      <h5 className='mt-3'><strong>Let’s Sign In or Create account with your phone number!</strong></h5>

      <p className='start mt-3'><strong>Phone Number*</strong></p>
      <hr className='line'></hr>

      <p className='para1 mt-3'>By “logging in to KFC”, you agree to our Privacy Policy and Terms & Conditions</p>

      <button type='button' classname='btn btn-dark rounded-5 mt-5'>Send Me a Code</button>

      <p className='mt-3'>or</p>

      <button className='but1'><Link to='/'>Skip,Continue as Guest</Link></button>

      <p className='mt-5'>Already Registered?<Link to='/login'>Login</Link></p>


      </div>

    </>
  )
}

export default Signin
