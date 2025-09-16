// import React from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import {deleteFromCart} from '../redux/Cartslice'

// const Cart = () => {
//    const cartProduct = useSelector((state)=>state.cart.cartItem)
//       const dispatch = useDispatch()

  
//       const deleteCart =(item)=>{
//           dispatch(deleteFromCart(item))
//       }
//   return (
//     <div>
//       {
//         cartProduct.map((item)=>(
//           <div key={item.id}>
//             <img src={item.img} alt=''/>
//             <h1>{item.title}</h1>
//             <h5>{item.price}</h5>
//             <p>{item.des}</p>
//             <button onClick={()=>deleteCart(item)}>delete</button>
//           </div>
//         ))
//       }
//     </div>
//   )
// }

// export default Cart




import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteFromCart, updateQuantity } from '../redux/Cartslice'

const Cart = () => {

   const cartProduct = useSelector((state)=>state.cart.cartItem)
       const dispatch = useDispatch()


       const deleteCart = (item)=>{
        dispatch(deleteFromCart(item))
       }

       const incrementQuanitity = (id, quantity) =>{
            dispatch(updateQuantity({id,quantity:quantity+1}))
       }

       const decrementQuantity = (id, quantity)=>{
        if(quantity>1){
          dispatch(updateQuantity({id, quantity:quantity-1}))
        }
       }

       const totalQuantity = cartProduct.reduce((total, item)=>item.quantity,0)

       const totalAmount = cartProduct.reduce((total,item)=>total+item.price * item.quantity,0)
       
       const totalPrice = totalAmount.toFixed(2)
    
 return ( 
   <div style={{marginTop:"50px"}}>
    <div className='row'>
    {
      cartProduct.map((item)=>(
        <div className='col-lg-6' key={item.id}>
          <img src={item.img} alt='' width={300}/>
          <h1>{item.title}</h1>
          <h5>{item.price}</h5>
          <p>{item.des}</p>
          <button onClick={()=>incrementQuanitity(item.id, item.quantity)}>+</button>
          {item.quantity}
          <button onClick={()=>decrementQuantity(item.id, item.quantity)}>-</button>
          <button onClick= {()=>deleteCart(item)}>delete</button>
          
          
          </div>
      ))
      
    }
    </div>

    <h1>{totalQuantity}</h1>
    <br></br>
    <h1>{totalPrice}</h1>
   </div>



  )
}

export default Cart



