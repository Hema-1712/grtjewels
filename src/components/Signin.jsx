import React from "react";
import '../assets/style/style.css';
import  { useState } from 'react';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaGooglePlay,FaApple} from 'react-icons/fa';

function Signin() {
 


return (
     <>
          
            <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: 'goldenrod'}}>
          <div className="container-fluid">
            <Link className="navbar-brand text-white" to="/">GRT JEWELS</Link>
            <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
            <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
              <span className="navbar-toggler-icon"></span>
            </button>
    
            <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
              <ul className="navbar-nav">
                <li className="nav-item mx-2">
                  <Link to="/" className="nav-link text-white">HOME</Link>
                </li>
                
             <li className="nav-item mx-2">
                          <Link to="/produ"  className="nav-link text-white">PRODUCT</Link>
                        </li>
                              
             <li className="nav-item mx-2">
                          <Link to="/chita"  className="nav-link text-white">PURCHASE PLAN</Link>
                        </li>
             <li className="nav-item mx-2">
                  <Link to="/abot" className="nav-link text-white">ABOUT US</Link>
                </li>
               
                
                 <li className="nav-item mx-2">
                  <Link to="/contact" className="nav-link text-white">CONTACT US</Link>
                </li>
               <li className="nav-item mx-2">
                                   <Link to="/signin" className="nav-link text-white">SIGNIN</Link>
                                 </li>
                
              </ul>
            </div>
          </div>
        </nav>
     


  
    <div className="d-flex align-items-center justify-content-center vh-100" style={{ backgroundColor: "#fff8f0" }}>
      <div className="card p-4 shadow" style={{ maxWidth: "450px", borderRadius: "20px" }}>
        <h3 className="text-center mb-4" style={{  fontWeight: "bold" }}>Create Your GRT Account</h3>
        <form>
          <div className="mb-3">
            <label htmlFor="name" className="form-label" style={{ color: "#6c757d" }}>Full Name</label>
            <input type="text" className="form-control" id="name" placeholder="Enter your name" required />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label" style={{ color: "#6c757d" }}>Email Address</label>
            <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
          </div>

          <div className="mb-3">
            <label htmlFor="phone" className="form-label" style={{ color: "#6c757d" }}>Mobile Number</label>
            <input type="tel" className="form-control" id="phone" placeholder="Enter mobile number" required />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label" style={{ color: "#6c757d" }}>Password</label>
            <input type="password" className="form-control" id="password" placeholder="Create a password" required />
          </div>

          <div className="mb-3">
            <label htmlFor="confirmPassword" className="form-label" style={{ color: "#6c757d" }}>Confirm Password</label>
            <input type="password" className="form-control" id="confirmPassword" placeholder="Confirm password" required />
          </div>

          <button type="submit" className="btn btn-warning w-100 text-white" style={{ backgroundColor: "#b8860b", border: "none" }}>
            Sign Up
          </button>
        </form>
        <p className="text-center mt-3 mb-0" style={{ fontSize: "14px" }}>
          Already have an account? <a href="#" className="text-decoration-none" style={{ color: "#b8860b" }}>Sign In</a>
        </p>
      </div>
    </div>
 
  
   
 
           <footer>

                    <div className="footer-content p-4 d-flex justify-content-around flex-wrap">
                        <div className="footer-links">
                            <h3>GRT JEWELS</h3>
                            <ul>
                                <li><a href="#">Home</a></li>
                                  <li><a href="#">Product</a></li>
                                <li><a href="#">Purchase Plan</a></li>
                                <li><a href="#">About us</a></li>
                                <li><a href="#">Contact Us </a></li>
                                <li><a href="#">Store Locator</a></li>

                            </ul>
                        </div>
                        <div className="footer-links">
                            <h3>SUPPORT</h3>
                            <ul>
                                <li><a href="#">Enquire Form</a></li>
                                <li><a href="#">Store Policy</a></li>
                                <li><a href="#">Return Policy</a></li>
                                <li><a href="#">Delivery Cancellation</a></li>
                                <li><a href="#">Legal</a></li>

                            </ul>
                        </div>
                        <div className="footer-links">
                            <h3>DEVELOPERS</h3>
                            <ul>
                                <li><a href="#">Support</a></li>

                                <li><a href="#">Press</a></li>
                                <li><a href="#">Legal</a></li>
                                <li><a href="#">FAQs</a></li>

                                <li><a href="#">Terms</a></li>
                            </ul>
                        </div>

                         <div className="footer-links">
                            <h3>CUSTOMER SUPPORT</h3>
                            <p>Email: support@grtjewels.com</p>
            <p>Call: 1800-123-4567</p>
            <p>Mon - Sun: 9AM to 8PM</p>
                        </div>
                       
                       <div className="footer-links">
  <h6>Download App</h6>
            <div className="d-flex gap-2 mb-3">
              <button className="btn btn-outline-light btn-sm">
                <FaGooglePlay className="me-1" /> Google Play
              </button>
              <button className="btn btn-outline-light btn-sm">
                <FaApple className="me-1" /> App Store
              </button>
            </div>
                 </div>  
                 </div> 
                    <div className="footer-bottom">
         <div className="icons">
          <i className="bi bi-facebook"></i>
          <i className="bi bi-linkedin"></i>
          <i className="bi bi-pinterest"></i>
          <i className="bi bi-whatsapp"></i>
          <i className="bi bi-instagram"></i>
          <i className="bi bi-twitter"></i>
        </div>
           <p>GRT JEWELS&copy; 2025 All rights reserved.</p>
           </div>
      </footer>
      </>
  );
}

export default Signin;
