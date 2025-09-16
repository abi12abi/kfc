import React from 'react'
import abc from '../Images/img1.svg'
import { Link } from 'react-router-dom'
import './Nav.css'
import './Menu.css'

const Nav = () => {
  return (
    <div className='head'>
      {/* <ol>
           {/* <li><img src={abc} alt=''/></li>
          <li><Link to='/menu'>Menu</Link></li>
          <li><Link to='/deal'>Deal</Link></li>
          <li></li>
          </ol> */}



      <ol>
        <nav class="navbar navbar-expand-lg ">
          <div class="container-fluid">
            <a class="navbar-brand" href="#"><li><Link to='/'><img src={abc} alt='' /></Link></li></a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
              <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                <li class="nav-item">
                  <a class="nav-link active" aria-current="page" href="#"><li><Link to='/menu'>Menu</Link></li></a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="#"><li><Link to='/deal'>Deal</Link></li></a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="#"><li><Link to='/admin'>Admin</Link></li></a>
                </li>
               
                <li class="nav-item1 gap-3">
                  <a className="nav-link" href="#"><li><Link to='/signin' className='sign'><img src='https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg?h=36&w=36&fm=webp&fit=fill' alt='' />Sign in</Link></li></a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="#"><li><Link to='/cart'><img src='https://www.clipartmax.com/png/middle/218-2188039_kfc-fried-chicken-buffalo-wing-taco-bell-clip-art-bucket-of-kfc.png' width={50} alt=''/></Link></li></a>
                </li>
                


              </ul>
            </div>
          </div>
        </nav>
      </ol>










    </div>
  )
}

export default Nav
