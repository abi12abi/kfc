// import React from 'react'
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import '../Component/Nav.css'
// import required modules
import { Pagination } from 'swiper/modules';

const Kfc1 = () => {
    return (
        <>
            <div className="content d-flex">
                <h6 className="p-2 mt-2">LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN
                    <button className="btn btn-danger ms-3 mt-1 rounded-5 ">Start Order</button>
                </h6>
            </div>
            <div className="cnt container">
                <h4 className="mt-5"><strong>BROWSE MENU CATEGORIES</strong></h4>
            </div>


            <div className=' images mt-5 container'>
                <div className='row'>
                    <div className='col-lg-6'>
                        <img src='https://images.ctfassets.net/wtodlh47qxpt/6kh2q1xCoNgXbVCKFp4tZO/c3c2bfea8421955d0b990f001c48f41d/KFC-BOGO-CHICKEN-ZINGER-22-JULY-465-X-327-F1B.jpg?fm=webp&fit=fill' alt='' />
                        <h5 className='text-center mt-3'><strong>BUY 2 GET ONE ZINGER</strong></h5>
                    </div>
                    <div className='col-lg-6'>
                        <div className='row'>
                            <div className='col-md-6'>
                                <img src='https://images.ctfassets.net/wtodlh47qxpt/3c6YNbEbbgvJ9srLDJxOfs/1d327228858c6242867d73a9a77159ed/Full_house_Popcorn_-_465x327.jpg?fm=webp&fit=fill' alt='' />
                                <h6 className='text-center mt-3'><strong>EPIC BUCKET OF THE DAY</strong></h6>
                            </div>

                            <div className='col-md-6'>
                                <img src='https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill' alt='' />
                                <h6 className='text-center mt-3'><strong>GOLD EDITION</strong></h6>
                            </div>
                        </div>
                        <div className='row mt-5'>
                            <div className='col-md-6'>
                                <img src='https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill' alt='' />
                                <h6 className='text-center mt-3'><strong>BOX MEALS</strong></h6>
                            </div>
                            <div className='col-md-6'>
                                <img src='https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill' alt='' />
                                <h6 className='text-center mt-3'><strong>VARIETY BUCKETS</strong></h6>
                            </div>
                        </div>
                    </div>

                </div>
            </div>


            <div className='container'>
                <div className='img1 row mt-5 '>
                    <div className='col-lg-3 mt-5'>
                        <img src='https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill' alt='' />
                        <h6 className='text-center mt-3'><strong>CHICKEN BUCKETS</strong></h6>
                    </div>
                    <div className='col-lg-3 mt-5'>
                        <img src='https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill' alt='' />
                        <h6 className='text-center mt-3'><strong>BURGER</strong></h6>
                    </div>
                    <div className='col-lg-3 mt-5'>
                        <img src='https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill' alt='' />
                        <h6 className='text-center mt-3'><strong>SNACKS</strong></h6>
                    </div>
                    <div className='col-lg-3 mt-5'>
                        <img src='https://images.ctfassets.net/wtodlh47qxpt/3XJELuUtdk0lTpnGRWnJvW/bc0cf7c981fb86e85a8b75be1fdc5f39/KFC-Value-Lunch.jpg?fm=webp&fit=fill' alt='' />
                        <h6 className='text-center mt-3'><strong>VARIETY BUCKETS</strong></h6>
                    </div>

                </div>
            </div>
            <div className='container'>
                <div className='img2 row mt-5'>
                    <div className='col-lg-3  mt-5'>
                        <img src='https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill' alt='' />
                        <h6 className='text-center mt-3'><strong>RICE BOWLZ</strong></h6>
                    </div>
                    <div className='col-lg-3  mt-5'>
                        <img src='https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill' alt='' />
                        <h6 className='text-center mt-3'><strong>BEVERAGES AND DESERTS</strong></h6>
                    </div>
                    <div className='col-lg-3  mt-5'>
                        <img src='https://images.ctfassets.net/wtodlh47qxpt/169o6qKazOgakFLMKkHUGY/d9d657af816a140bdaf3f5a7d64e3ef7/KFC-Veg.jpg?fm=webp&fit=fill' alt='' />
                        <h6 className='text-center mt-3'><strong>VEG</strong></h6>
                    </div>
                    <div className='col-lg-3  mt-5'>
                        <img src='https://online.kfc.co.in/static/media/Finger_lickInMob.fc23e8b1.svg' alt='' />
                    </div>
                </div>
            </div>



            <div className='container mt-5'>
                <h3 className='mt-5'><strong>SAVE MORE US YOU ORDER</strong></h3>
            </div>



            <div className='cnt container mt-5'>
                <Swiper
                    slidesPerView={3}
                    spaceBetween={30}
                    pagination={{
                        clickable: true,
                    }}
                    modules={[Pagination]}
                    className="mySwiper z-n1"> 
                    <SwiperSlide>

                        <div class="card container">
                            <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=71.68" class="card-img-top" alt="..." />
                            <div class="card-body">
                                <h4 class="card-title mt-3"><strong>FREE CLASSIC ZINGER</strong></h4>
                                <p class="card-text mt-3">Min.Order Value 499</p>
                                <a href=" clr # mt-3">View Details</a>
                            </div>
                            <button className='mt-3'>Apply Offer</button>
                        </div>


                    </SwiperSlide>


                    <SwiperSlide>
                        <div class="card container">
                            <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=71.68" class="card-img-top" alt="..." />
                            <div class="card-body">
                                <h4 class="card-title"><strong>2 PC HOT AND CRISPY CHICKEN @ 99</strong></h4>
                                <p class="card-text mt-3">Min.Order Value 499</p>
                                <a href=" clr # mt-3">View Details</a>
                            </div>
                            <button>Apply Offer</button>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div class="card container">
                            <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/BIGSAVE.jpg?ver=71.68" class="card-img-top" alt="..." />
                            <div class="card-body">
                                <h4 class="card-title mt-3"><strong>UPTO RS 100 OFF</strong></h4>
                                <p class="card-text mt-3">Min.Order Value 499</p>
                                <a href=" clr # mt-3">View Details</a>
                            </div>
                            <button className='mt-3'>Apply Offer</button>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div class="card container">
                            <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/VEGZINGER.jpg?ver=71.68" class="card-img-top" alt="..." />
                            <div class="card-body">
                                <h4 class="card-title mt-3"><strong>FREE VEG ZINGER</strong></h4>
                                <p class="card-text mt-3">Min.Order Value 499</p>
                                <a href=" clr # mt-3">View Details</a>
                            </div>
                            <button className='mt-3'>Apply Offer</button>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div class="card container">
                            <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/FREEROLL.jpg?ver=71.68" class="card-img-top" alt="..." />
                            <div class="card-body">
                                <h4 class="card-title "><strong>FREE DOUBLE CHICKEN ROLL</strong></h4>
                                <p class="card-text mt-3">Min.Order Value 499</p>
                                <a href=" clr # mt-3">View Details</a>
                            </div>
                            <button className=''>Apply Offer</button>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>


            <div className='cnt1 mt-5  d-flex '>


                <div className='img'>
                    <img src="https://images.ctfassets.net/wtodlh47qxpt/25FSYFuEtGct8NSrtpKe6d/b602f6fe0bf294e6a6dff5d7648bf594/KFC_Logo.svg?h=120&w=120&fm=webp&fit=fill">
                    </img>
                </div>

                <div className='cnt2'>
                    <h6><strong>KFC India</strong></h6>
                    <p>About KFC</p>
                    <p>KFC Care</p>
                    <p>Careers</p>
                    <p>Our Golden Past</p>
                    <p>Responsible</p>
                </div>
                <div className='cnt3'>
                    <h6><strong>Legal</strong></h6>
                    <p>Terms and Conditions</p>
                    <p>Privacy Policy</p>
                    <p>Disclaimer</p>
                    <p>Caution Notice</p>
                </div>
                <div className='cnt4'>
                    <h6><strong>KFC Food</strong></h6>
                    <p>Menu</p>
                    <p>Order Lookup</p>
                    <p>Gift Card</p>
                    <p>Nutrition & Allergen</p>
                </div>
                <div className='cnt5'>
                    <h6><strong>Support</strong></h6>
                    <p>Get Help</p>
                    <p>Contact Us</p>
                    <p>KFC Feedback</p>
                    <p>Privacy Policy</p>
                </div>
                <a href='#'>FIND A KFC</a>
 
                <div className='box'>
                    <div>
                        <p>GET IT ON <br></br><h6>Google Play</h6></p>
                    </div>
                    <br/>
                    <div className='box'>
                        <p>Download on the<br></br><h6>App Store</h6></p>
                    </div>
                </div>
            </div>












        </>




    )
}

export default Kfc1
