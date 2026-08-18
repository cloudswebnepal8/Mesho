import React, { useState } from 'react';
import { CiBag1, CiSearch } from "react-icons/ci";
import { useNavigate } from 'react-router-dom';
import "./Navbar.scss"
const Navbar = () => {
const [isProfileOpen, setIsProfileOpen] = useState(false);
const navigate = useNavigate(); //initialize navigate function

const handelSignUpClick =()=>{
    setIsProfileOpen(false);
    navigate('/signin');
}

  return (
    <div className='nav-container'>
        <div className='top'> 
            <div className='left '>
                <h1 style={{cursor:'pointer'}} onClick={()=>navigate('/')}>Meesho</h1>
                <div className="search">
                <div className="searchInput">
                    <CiSearch  />
                    <input type="text" placeholder='Try" bulding app"'/>
                </div>
            </div>
            </div>
            {/* links */}
            <div className='links'>
                 <span>Download App</span>
                 <span>Become a Supplier</span>
                 <span>New room</span>  

{/* profile container dropdown */}
   <div className="profile-container">
<span onClick={()=> setIsProfileOpen(!isProfileOpen)} style={{cursor:'pointer'}}>Profile</span>

{isProfileOpen&&(
<div className='profile-dropdown'>
        <h3>Hello User</h3>
        <p>To access your meesho account</p>
        <button className='signup-btn' onClick={handelSignUpClick}>Sign Up</button>
        <hr />
        <div className='my-orders'>
            <CiBag1/>
            <span>My Orders</span>
        </div>
     </div>
)}
   </div>
               
                <span>Cart</span>
            </div>
        </div>

        {/* bottom catogery section */}
        <hr />
        <div className='bottom'>
            <span>Women</span>
            <span>Men</span>
            <span>Electronics</span>
            <span>Jewellery</span>
            <span>Furniture</span>
        </div>
    </div>
  )
}

export default Navbar
