import React, { useEffect, useState } from 'react'
import '../Component/Menu.css'
import jkl from '../Images/img33.svg'
import { useDispatch, useSelector } from 'react-redux'
import { addTocart} from '../redux/Cartslice'


const Menu = () => {
  // const epic = [
  //   {
  //     id: 1,
  //     title: "Big 12",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-PR00002952.jpg?ver=71.94",
  //     des: "Save 26% on 6pc Hot & Crispy Chicken, 6 Hot Wings & 2 dips (20gm each)",
  //     price: 200,
  //     quantity: 1
  //   },
  // ]


  
  // const gold = [
  //   {
  //     id: 2,
  //     title: "Gold Edition – Chicken Zinger & Fries",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-PR00002955.jpg?ver=71.94",
  //     des: "Enjoy New Cheesy Chicken Zinger & Reg Fries",
  //     price: 200,
  //     quantity: 1
  //   },
  //   {
  //     id: 3,
  //     title: "Gold Edition – Chicken Zinger & Fries",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-PR00002955.jpg?ver=71.94",
  //     des: "Enjoy New Cheesy Chicken Zinger & Reg Fries",
  //     price: 200,
  //     quantity: 1
  //   },
  //   {
  //     id: 4,
  //     title: "Gold Edition – Chicken Zinger & Fries",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-PR00002955.jpg?ver=71.94",
  //     des: "Enjoy New Cheesy Chicken Zinger & Reg Fries",
  //     price: 200,
  //     quantity: 1
  //   }
  // ]



  // const meals = [
  //   {
  //     id: 5,
  //     title: "All Chicken Box",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/MJpGgM0e60ukhQ6rbIRTQ/57db82b73bed2a1316e233a61134b5b7/D-PR00002167-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "A Box with your favorites! Get 1 pc Hot & Crispy, 2 Hot Wings & 1 Chicken Strip at a deal price",
  //     price: 200,
  //     quantity: 1
  //   },
  //   {
  //     id: 6,
  //     title: "Classic Zinger Box",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-PR00001002.jpg?ver=71.94",
  //     des: "A Box with your favorites! Get 1 pc Hot & Crispy, 2 Hot Wings & 1 Chicken Strip at a deal price",
  //     price: 200,
  //     quantity: 1
  //   },
  //   {
  //     id: 7,
  //     title: "Tandoori Zinger Box",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/NbYUVOZ9e2b78HuGU5Pmk/05b0852560f2fd0ff21bba6b085fe6a3/D-PR00001003-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "A Box with your favorites! Get 1 pc Hot & Crispy, 2 Hot Wings & 1 Chicken Strip at a deal price",
  //     price: 200,
  //     quantity: 1
  //   }
  // ]


  // const Variety = [
  //   {
  //     id: 8,
  //     title: "Ultimate Savings Bucket",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/s6fKsdB4SVZoQgIWUgLDp/20c6709ba4ac98822170d83eb2fcbe4c/Ultimate_Savings_Bucket_35-_1160x870px.jpg?h=600&w=800&fm=webp&fit=fill",
  //     des: "Save 31% on 4pc Hot & Crispy, 6 Wings, 4 Strips, 2 Dips  & Pepsi PET [serves 2-3 ]",
  //     price: 200,
  //     quantity: 1
  //   },
  //   {
  //     id: 9,
  //     title: "All in One Bucket",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/3tQZ0QT9Ul45jTeICf9GM7/5239f6c493942b62a7c62bde9091e942/D-PR00002340-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "Save 31% on 4pc Hot & Crispy, 6 Wings, 4 Strips, 2 Dips  & Pepsi PET [serves 2-3 ]",
  //     price: 200,
  //     quantity: 1
  //   },
  //   {
  //     id: 10,
  //     title: "Bucket for Two",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/5kz7rHYvOQBVYcmkMOUbXt/ad8de18d2b956b609e346d2cbd892551/D-PR00000892-prod?h=600&w=800&fm=webp&fit=fill",
  //     des: "Save 31% on 4pc Hot & Crispy, 6 Wings, 4 Strips, 2 Dips  & Pepsi PET [serves 2-3 ]",
  //     price: 200,
  //     quantity: 1
  //   }

  // ]

  // const chicken = [
  //   {
  //     id: 11,
  //     title: "5pc Smoky Red Chicken",
  //     des: "Grab 5 pc Smoky Red Chicken - grilled to perfection",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/1HERYMeJ1iAY8cJywfdGmy/029f2bff26073990830b3788fb708ca8/D-K445-prod?h=600&w=800&fm=webp&fit=fill",
  //     price: 200,
  //     quantity: 1
  //   },
  //   {
  //     id: 12,
  //     title: "5 Pc Smoky Chicken Mojito Combo",
  //     des: "Grab 5 pc Smoky Red Chicken - grilled to perfection",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/1T4jpcYdKF5Cxeo2hRQ26Q/8a9897f7fe3bed85e0aeec3dd6104ab9/D-PR00002579-prod?h=600&w=800&fm=webp&fit=fill",
  //     price: 200,
  //     quantity: 1
  //   },
  //   {
  //     id: 13,
  //     title: "8 pc Hot & Crispy Chicken",
  //     des: "Grab 5 pc Smoky Red Chicken - grilled to perfection",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/2YPzMN8EFsAnx6VS2waX18/29e106d4f989f718ce0041dd54e02834/D-K009-prod?h=600&w=800&fm=webp&fit=fill",
  //     price: 200,
  //     quantity: 1
  //   }
  // ]

  // const burger = [
  //   {
  //     id: 14,
  //     title: "2 Chana Burgers",
  //     des: "Relish 2 Chana burgers",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-K1157.jpg?ver=71.94",
  //     price: 200,
  //     quantity: 1
  //   },

  //   {
  //     id: 15,
  //     title: "2 Chana Burger & Fries combo",
  //     des: "2 Chana burgers , Med fries with 2dips",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-PR00003071.jpg?ver=71.94",
  //     price: 200,
  //     quantity: 1
  //   },

  //   {
  //     id: 16,
  //     title: "2 Chana Burger & Fries Meal",
  //     des: "2 Chana burgers , Med fries with Pepsi PET",
  //     img: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/items/xl/D-PR00003072.jpg?ver=71.94",
  //     price: 200,
  //     quantity: 1
  //   }
  // ]


  // const snacks = [
  //   {
  //     id: 17,
  //     title: "2 pc Hot & Crispy Chicken",
  //     des: "Get 2 piece Hot & Crispy Chicken",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/AvQJVHQmy9NS9JdwjsyTO/fdd81d009a62d290fb8a3d102018e281/D-K007-prod?h=600&w=800&fm=webp&fit=fill",
  //     price: 200,
  //     quantity: 1
  //   },
  //   {
  //     id: 18,
  //     title: "Regular Popcorn",
  //     des: "Regular Pack of Chicken Popcorn seasoned with the Chili Lime flavours",
  //     img: "https://images.ctfassets.net/wtodlh47qxpt/2BV3aOtxA190x3f3NzzgHG/6289fd471cf001b6a34f30b554777880/D-K136-prod?h=600&w=800&fm=webp&fit=fill",
  //     price: 200,
  //     quantity: 1
  //   },
  //   {
  //     id: 19,
  //     title: "Medium Fries", 
  //     des: "Medium size Fries", 
  //     img: "https://images.ctfa ssets.net/wtodlh47qxpt/Gmy5YEo64UWWu6Wi8VA3R/0a110513754df80efb79c4d978c1940f/D-K016-prod?h=600&w=800&fm=webp&fit=fill",
  //     price: 200,
  //     quantity: 1
  //   }
  // ]




  const cartProduct = useSelector((state) => state.cart.cartItem)
  const dispatch = useDispatch()

  const addCart = (item) => {
    dispatch(addTocart(item))
  }

  // const deleteCart = (item) => {
  //   dispatch(deleteFromCart(item))
  // }

  const[menuproduct, setMenuproduct] = useState([])

  useEffect(()=>{
    fetch("http://localhost:5000/getfood").then((res)=>res.json()).then((data)=>{
      if(Array.isArray(data)){
        setMenuproduct(data)
      }
    })
  })





  return (
    <>
      <div className="content3 d-flex">
        <h6 className="p-2 mt-2">LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN
          <button className="btn btn-danger ms-3 mt-1 rounded-5 ">Start Order</button>
        </h6>
      </div>
      <section className='menu'>
        <div className='container-fluid'>
          <div className='row'>
            <div className='col-lg-4 mm'>
              <div className='wrap'>
                <img src={jkl} alt='' width={100}></img>

                <h3 className='mt-3'>KFC MENU</h3>
                <p><a href='#h1'>EPIC BUCKET OF THE DAY</a></p>
                <p><a href='#h2'>GOLD EDITION</a></p>
                <p><a href='#h3'>BOX MEALS</a></p>
                <p><a href='#h4'>VARIETY BUCKETS</a></p>
                <p><a href='#h5'>CHICKEN BUCKETS</a></p>
                <p><a href='#h6'>BURGERS</a></p>
                <p><a href='#h7'>SNACKS</a></p>
              </div>
            </div>




            <div className='col-lg-8 m2'>
              <section className=''>
                <div className='container'>
                  <h3 className='buy ' id='#h1'><strong>EPIC BUCKET OF THE DAY</strong></h3>
                  <div className='row'>
                    {
                      menuproduct.map((item) => (
                        <div className='col-lg-6' key={item.id}>
                          <img src={item.img} className='rounded-3 mt-3' alt='food' width='200' />
                          <h6 className='mt-3'>{item.title}</h6>
                          <h3>{item.price}</h3>
                          <p>{item.des}</p>

                          {
                            cartProduct.find((items) => items.id === item.id) ?
                              <button className='btn btn-danger'>Add to cart</button> :
                              <button className='btn  btn-danger' onClick={() => addCart(item)}>Add to Cart</button>
                          }

                        </div>
                      ))
                    }
                  </div>
                </div>
              </section>

{/* 



              <section className=''>
                <div className='container'>
                  <h3 className='gold mt-5' id="#h2"><strong>GOLD EDITION</strong></h3>
                  <div className='row'>
                    {
                      gold.map((item) => (
                        <div className='col-lg-4' key={item.id}>
                          <img src={item.img} className='rounded-3 mt-3' alt='' width='200' />
                          <h6 className='mt-3'>{item.title}</h6>
                          <h3>{item.price}</h3>
                          <p>{item.des}</p>

                          {
                            cartProduct.find((items) => items.id === item.id) ?
                              <button className='btn btn-danger disabled'>Add to cart</button> :
                              <button className='btn  btn-danger' onClick={() => addCart(item)}>Add to Cart</button>
                          }

                        </div>
                      ))
                    }
                  </div>

                </div>
              </section>





              <section className=''>
                <div className='container'>
                  <h3 className='gold mt-5' id="#h3"><strong>BOX MEALS</strong></h3>
                  <div className='row'>
                    {
                      meals.map((item) => (
                        <div className='col-lg-4' key={item.id}>
                          <img src={item.img} className='rounded-3 mt-3' alt='' width='200'/>
                          <h6 className='mt-3'>{item.title}</h6>
                          <h3>{item.price}</h3>
                          <p>{item.des}</p>

                          {
                            cartProduct.find((items) => items.id === item.id) ?
                              <button className='btn btn-danger disabled'>Add to cart</button> :
                              <button className='btn  btn-danger' onClick={() => addCart(item)}>Add to Cart</button>
                          }

                        </div>
                      ))
                    }
                  </div>

                </div>
              </section>




              <section className=''>  
                <div className='container'>
                  <h3 className='gold mt-5' id="#h4"><strong>VARIETY BUCKETS</strong></h3>
                  <div className='row'>
                    {
                      Variety.map((item) => (
                        <div className='col-lg-4' key={item.id}>
                          <img src={item.img} className='rounded-3 mt-3' alt='' width='200' />
                          <h6 className='mt-3'>{item.title}</h6>
                          <h3>{item.price}</h3>
                          <p>{item.des}</p>

                          {
                            cartProduct.find((items) => items.id === item.id) ?
                              <button className='btn btn-danger disabled'>Add to cart</button> :
                              <button className='btn btn-danger' onClick={() => addCart(item)}>Add to Cart</button>
                          }

                        </div>
                      ))
                    }
                  </div>

                </div>
              </section>




              <section className=''>
                <div className='container'>
                  <h3 className='gold mt-5' id="#h5"><strong> CHICKEN BUCKETS</strong></h3>
                  <div className='row'>
                    {
                      chicken.map((item) => (
                        <div className='col-lg-4' key={item.id}>
                          <img src={item.img} className='rounded-3 mt-3' alt='' width='200' />
                          <h6 className='mt-3'>{item.title}</h6>
                          <h3>{item.price}</h3>
                          <p>{item.des}</p>

                          {
                            cartProduct.find((items) => items.id === item.id) ?
                              <button className='btn btn-danger disabled'>Add to cart</button> :
                              <button className='btn  btn-danger' onClick={() => addCart(item)}>Add to Cart</button>
                          }

                        </div>
                      ))
                    }
                  </div>

                </div>
              </section>



              <section className=''>
                <div className='container'>
                  <h3 className='gold mt-5' id="#h6"><strong>BURGERS</strong></h3>
                  <div className='row'>
                    {
                      burger.map((item) => (
                        <div className='col-lg-4' key={item.id}>
                          <img src={item.img} className='rounded-3 mt-3' alt='' width='200' />
                          <h6 className='mt-3'>{item.title}</h6>
                          <h3>{item.price}</h3>
                          <p>{item.des}</p>

                          {
                            cartProduct.find((items) => items.id === item.id) ?
                              <button className='btn btn-danger disabled'>Add to cart</button> :
                              <button className='btn  btn-danger' onClick={() => addCart(item)}>Add to Cart</button>
                          }

                        </div>
                      ))
                    }
                  </div>

                </div>
              </section>




              <section className=''>
                <div className='container'>
                  <h3 className='gold mt-5' id="#h7"><strong>SNACKS</strong></h3>
                  <div className='row'>
                    {
                      snacks.map((item) => (
                        <div className='col-lg-4' key={item.id}>
                          <img src={item.img} className='rounded-3 mt-3' alt='' width='200' />
                          <h6 className='mt-3'>{item.title}</h6>
                          <h3>{item.price}</h3>
                          <p>{item.des}</p>

                          {
                            cartProduct.find((items) => items.id === item.id) ?
                              <button className='btn btn-danger disabled'>Add to cart</button> :
                              <button className='btn  btn-danger' onClick={() => addCart(item)}>Add to Cart</button>
                          }

                        </div>
                      ))
                    }
                  </div>

                </div>
              </section> */}





            </div>










          </div>
        </div>
      </section>


    </>
  )
}

export default Menu

