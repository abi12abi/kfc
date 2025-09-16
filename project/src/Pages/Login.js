import React from 'react'
import '../Component/login.css'

const Login = () => {
    return (
        <div style={{ marginTop: "50px" }}>

            <h2 className='h12'><strong>Login</strong></h2>
            <div className='login mt-5'>
                

                <form>
                    <label for='name' className='form-label'>Name</label>
                    <input type='text' id='name' className='form-control'></input>

                    <label for='email' className='form-label'>Email</label>
                    <input type='text' id='email' className='form-control'></input>

                    <label for='password' className='form-label'>Password</label>
                    <input type='text' id='password' className='form-control'></input>

                    <button type='button' className='btn btn-danger ms-auto d-block mt-3 rounded-3'>Submit</button>

                </form>

            </div>

        </div>
    )
}

export default Login
