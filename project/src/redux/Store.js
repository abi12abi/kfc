// import { configureStore } from "@reduxjs/toolkit";
// import Cartslice from './Cartslice'

// const Store = configureStore({
//     reducer:{
//         cart:Cartslice
//     },
//     devTools:true
// })

// export default Store


 import { configureStore } from "@reduxjs/toolkit";
 import Cartslice from './Cartslice'

 const Store = configureStore({
     reducer:{
         cart:Cartslice
     },
     devTools:true
 })

 export default Store


