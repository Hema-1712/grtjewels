import React from "react";
import '../assets/style/style.css';
import  { useState } from 'react';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaGooglePlay,FaApple} from 'react-icons/fa';
import aimage from '../assets/images/abo.avif';
import ownerImg from '../assets/images/own.jpeg';

function Abot() {
 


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

<div className="container mt-5">
    <div className="row justify-content-center" style={{borderRadius:'12px', gap:'100px'}}>
        <div className="col-md-5">
            <img src={aimage} alt="jewel" title="grt jewels" className="img-fluid" loading="eager"/>
        </div>
        <div className="col-md-5">
<h4>
    About Us – GRT Jewellery</h4>
    <h6>
Founded on the timeless values of trust, craftsmanship, and elegance, GRT Jewellery has been a cherished name in the world of fine jewellery for generations. With a legacy rooted in tradition and an eye on modern design, we blend the beauty of heritage with contemporary aesthetics to create timeless masterpieces for every occasion.
<br/>
At GRT, every piece tells a story — of devotion, celebration, and enduring relationships. From intricately designed gold and diamond jewellery to elegant platinum and silver collections, our creations are a reflection of India's rich cultural tapestry and the evolving taste of our customers.
<br/>
We are committed to purity, authenticity, and unmatched quality. With expert artisans, cutting-edge technology, and personalized service, GRT Jewellery has grown into a trusted destination for jewellery that lasts a lifetime.
</h6>
        </div>
    </div>
</div>


    <section className="py-5 bg-light">
      <div className="container mt-5">
        <h2 className="text-center mb-4">Why Choose Us</h2>
        <p className="text-center mb-5">
          At <strong>GRT Jewellery</strong>, we believe that every jewel is more than just an ornament —
          it’s a symbol of love, tradition, and legacy.
        </p>
        <div className="row g-4 justify-content-center">
          {[
            {
              icon: '🔸',
              title: 'Legacy of Trust',
              desc: 'Decades of experience and a name trusted by generations.',
            },
            {
              icon: '🔸',
              title: 'Certified Purity & Quality',
              desc: 'BIS Hallmarked gold and internationally certified diamonds.',
            },
            {
              icon: '🔸',
              title: 'Timeless Craftsmanship',
              desc: 'Traditional techniques blended with modern elegance.',
            },
            {
              icon: '🔸',
              title: 'Wide Range of Collections',
              desc: 'From bridal to daily wear, something for every occasion.',
            },
            {
              icon: '🔸',
              title: 'Transparent Pricing',
              desc: 'Fair, honest pricing with detailed billing.',
            },
            {
              icon: '🔸',
              title: 'Customer-First Approach',
              desc: 'Personalized service and dedicated support always.',
            },
            {
              icon: '🔸',
              title: 'Pan-India Presence & Online Store',
              desc: 'Shop in-store or online with ease and security.',
            },
          ].map((item, index) => (
            <div className="col-md-6 col-lg-5" key={index}>
              <div className="p-4 shadow-sm bg-white h-100 rounded border">
                <h5>{item.icon} {item.title}</h5>
                <p className="mb-0">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  
 <section className="py-5" style={{ backgroundColor: '#fff7f0' }}>
      <div className="container">
        <h2 className="text-center mb-4">Our Mission & Vision</h2>
        <div className="row justify-content-center text-center">
          <div className="col-md-6 mb-4">
            <div className="p-4 shadow-sm bg-white rounded border h-100">
              <h4 className="mb-3">✨ Our Mission</h4>
              <p>
                To craft jewellery that celebrates life’s most cherished moments,
                blending tradition with innovation, while upholding the highest standards
                of purity, craftsmanship, and customer trust.
              </p>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="p-4 shadow-sm bg-white rounded border h-100">
              <h4 className="mb-3">🌟 Our Vision</h4>
              <p>
                To be a global symbol of Indian elegance and heritage in jewellery,
                inspiring generations with timeless designs, ethical practices,
                and exceptional experiences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

   
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-4">Ownership</h2>
        <div className="row align-items-center justify-content-center">
          <div className="col-md-4 text-center mb-4 mb-md-0">
            <img
              src={ownerImg}
              alt="G. Rajendran - Founder of GRT"
              className="img-fluid rounded-circle shadow"
              style={{ maxWidth: '250px' }}
            />
            <h5 className="mt-3 mb-0">Mr. G. Rajendran</h5>
            <p className="text-muted">Founder, GRT Jewellery</p>
          </div>
          <div className="col-md-8">
            <div className="p-4 bg-white shadow-sm rounded border">
              <p>
                <strong>GRT Jewellery</strong> is proudly owned and operated by the <strong>G. R. Thanga Maligai Group</strong>,
                a legacy founded by <strong>Mr. G. Rajendran</strong> in 1964 in Chennai, Tamil Nadu. What began as a humble
                jewellery showroom has grown into one of India’s most respected names in fine jewellery.
              </p>
              <p>
                Still family-owned and managed, GRT continues to uphold its founder’s vision —
                blending heritage with innovation. The leadership remains committed to delivering
                exceptional quality, customer satisfaction, and ethical business practices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
 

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
        
        export default Abot;
        