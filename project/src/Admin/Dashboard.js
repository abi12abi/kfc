import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Admin from './Admin'
import './nav.css'

const Dashboard = () => {

  const[produ, setProdu] = useState([])

  useEffect(()=>{
    fetch('http://localhost:5000/getfood').then((res)=>res.json()).then((data)=>setProdu(data,[]))
  },[])

  const deleteProduct = (id) =>{
    fetch(`http://localhost:5000/getfood/${id}`,{
      method: "DELETE",
    })

    .then((res) => res.json())
    .then((data)=>{
      alert("Product successfully Deleted !");
      setProdu((prevProductrItems) =>
        prevProductrItems.filter((item) => item._id !== id)
      );
    });
  };
  return (
    <>
      <div className='dash'>
        <Admin/>
        <button className='but1'><Link to='/uploadform'>Add Product</Link></button>
    

      <table className='table'>
        <thead>
            <tr>
                <th>Title</th>
                <th>Img</th>
                <th>Price</th>
                <th>Des</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>

          {produ.map((item)=>(
            <tr key={item._id}>
              <td>{item.title}</td>
              <td><img src={item.img} width={100} alt='food'></img></td>
              <td>{item.price}</td>
              <td>{item.des}</td>
              <td><Link to={`/edit/${item._id}`}><button className='btn btn-success'>Edit</button></Link>
              <button className='btn btn-danger' onClick={()=>deleteProduct(item._id)}>Delete</button>
              </td>
            </tr>
          ))

          }
        </tbody>







      </table>
      </div>
    </>
  )
}

export default Dashboard
