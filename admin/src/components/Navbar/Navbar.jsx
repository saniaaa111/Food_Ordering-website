import React from 'react'
import './Navbar.css'
import {assets} from'../../assets/assets'
const Navbar = () => {
  return (
    <div className='navbar'>
        <img className='logo' src={assets.logo} alt="" />
        <img className='profile'src={assets.my_profile} alt="" 
        style={{
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    objectFit: 'contain'
  }}
   />
      
    </div>
  )
}

export default Navbar