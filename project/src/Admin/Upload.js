import React from 'react'
import './nav.css'

const Upload = () => {
     const handleSubmit = (event) =>{
      event.preventDefault()
      const form= event.target
      const title = form.title.value
      const img = form.img.value
      const price = form.price.value
      const des = form.des.value
      const quantity = 1
      
      if(title === ""|| img===""|| price===""|| des===""){
        alert("fill all this field")
        return
      }

      const obj = {
        title,
        img,
        price,
        des
      }

      fetch("http://localhost:5000/upload",{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(obj)
      }).then((res)=>res.json()).then((data)=>{
        alert("form submitted")
        form.reset()
        window.location.href="/dashboard"
      })
     
     }


return (
    <>
      <form className='form' onSubmit={handleSubmit}>


        <label value="title">Title:</label>
        <input type='text' name='title' id='title'></input><br></br>


        <label value='img'>Img:</label>
        <input type='text' name='img' id='img'></input><br></br>


        <label value='des'>Des:</label>
        <input type='text' name='des' id='des'></input><br></br>


        <label value='price'>Price:</label>
        <input type='text' name='price' id='price'></input><br></br>


        <button className='but mt-5'>Submit</button>


      </form>
    </>
  )
}

export default Upload
