import React, { useState } from 'react'

// form 2types
// controlled
//uncontrolled

const Form = () => {


      const[formData,setFormData] = useState({
        username:"",
        email:"",
        password:""
      })
      const[error,setError] = useState({})

      const validate =()=>{
        const newError = {}


        if(!formData.username) newError.username = "Enter your username"

        if(!formData.email) newError.email = "Enter your email"
        else if(!/\S+@\S+\.\S/.test(formData.email)) newError.email = "Invalid email format"

        if(!formData.password) newError.password = "Enter your password"
        else if(formData.password.length < 8) newError.password = "Password must be 8 char"
        else if(!/[A-Z]/.test(formData.password)) newError.password = "Password must be one uppercase"
        else if(!/[a-z]/.test(formData.password)) newError.password = "Password must be one lowercase"
         

        return newError;

      }

      const handleChange = (e) =>{
        const{name,value} = e.target

        setFormData({
            ...formData,
            [name]:value       
         })
      }


         const handleSubmit = (e)=>{
              e.preventDefault()

              const validationError = validate()

              if(Object.keys(validationError).length === 0){
                console.log(formData);

                setFormData({
                    username:"",
                    email:"",
                    password:""
                })
                setError({})
                }else{
                    setError(validationError)
                }
         }
      





  return (
    <div>
      
                <form onSubmit={handleSubmit}>
                    <label>username</label>
                    <input type='text' name='username' value={formData.username} onChange={handleChange} ></input>
                    {error.username && <p style={{color:"red"}}>{error.username}</p>}

                    <label>Email</label>
                    <input type='email' name='email' value={formData.email} onChange={handleChange} ></input>
                    {error.email && <p style={{color:"red"}}>{error.email}</p>}

                    <label>Password</label>
                    <input type='password' name='password' value={formData.password} onChange={handleChange} ></input>
                    {error.password && <p style={{color:"red"}}>{error.password}</p>}

                    <button>Submit</button>

                </form>



    </div>
  )
}

export default Form
