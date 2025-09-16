// action reducer store  //type
// redux react-redux @reduxjs/toolkit
// import {createSlice} from '@reduxjs/toolkit'


// const storedItem = localStorage.getItem('cartItem')

// const initialState = {
//     cartItem : storedItem ? JSON.parse(storedItem) : []
// }
// const Cartslice = createSlice({
//     name:'cart',
//     initialState,
//     reducers:{
//         addTocart:(state,action)=>{
//             const newItem = action.payload
//             const existItem = state.cartItem.find((items)=>items.id === newItem.id) 
//             if(existItem){
//                 existItem.quantity += newItem.quantity
//             }

//             else{
//                 state.cartItem.push({
//                     id:newItem.id,
//                     title:newItem.title,
//                     img:newItem.img,
//                     des:newItem.des,
//                     price:newItem.price,
//                     quantity:newItem.quantity
//                 })
//             }
//             localStorage.setItem("cartItem", JSON.stringify(state.cartItem))
//     },
//     deleteFromCart:(state,action)=>{
//         state.cartItem = state.cartItem.filter((items)=>items.id !== action.payload.id)

//         localStorage.setItem('cartItem', JSON.stringify(state.cartItem))
//     },
// }
// })

// export default Cartslice.reducer
// export const{addTocart, deleteFromCart} = Cartslice.actions  






// redux-state management library
// react - javascript  library or frontend library
// action reducer store 
      //1.action- type
      //2. reducer-function action state store




      import {createSlice} from '@reduxjs/toolkit'



      const storedItem = localStorage.getItem('cartItem')

      const initialState = {
          cartItem : storedItem ? JSON.parse(storedItem) : []
      }
      const Cartslice = createSlice({
        name:'cart',
        initialState,
        reducers:{
            addTocart:(state,action)=>{
                 const newItem = action.payload
                 const existItem = state.cartItem.find((items)=>items.id === newItem.id)
                 if(existItem){
                    existItem.quantity += newItem.quantity
                 }
                 else{
                    state.cartItem.push({
                        id:newItem.id,
                        title:newItem.title,
                        img:newItem.img,
                        des:newItem.des,
                        price:newItem.price,
                        quantity:newItem.quantity
                    })
                 }
                 localStorage.setItem("cartItem", JSON.stringify(state.cartItem))
            },
            deleteFromCart:(state,action)=>{
                state.cartItem = state.cartItem.filter((items)=>items.id !== action.payload.id)

                localStorage.setItem('cartItem', JSON.stringify(state.cartItem))
            },

            updateQuantity:(state,action)=>{
                const{id, quantity}=action.payload;
                const itemUpdate = state.cartItem.find((item)=>item.id===id)
                if(itemUpdate){
                    itemUpdate.quantity = quantity
                    localStorage.setItem('cartItem', JSON.stringify(state.cartItem))
                }
            }


       }
         
      })

      export default Cartslice.reducer
      export const{addTocart, deleteFromCart,updateQuantity} = Cartslice.actions








