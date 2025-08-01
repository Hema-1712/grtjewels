import React from "react";
import '../assets/style/style.css';
import  { useState } from 'react';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaGooglePlay,FaApple} from 'react-icons/fa';
import image1 from '../assets/images/j1.avif';
import image2 from '../assets/images/j2.avif';
import image3 from '../assets/images/j3.avif';
import image4 from '../assets/images/j4.avif';
import { FaShieldAlt, FaTruck, FaGem, FaSyncAlt } from 'react-icons/fa'; // Using Font Awesome icons

import assuredIcon from '../assets/images/maintenances.svg';
import exchangeIcon from '../assets/images/exchange.svg';
import transparencyIcon from '../assets/images/transparency.svg';
import bisIcon from '../assets/images/hallmark.svg';
 import iconYears from '../assets/images/1.png';
import iconStaff from '../assets/images/2.png';
import iconSatisfaction from '../assets/images/3.png';


function Ho() {
 
 const features = [
    {
      icon: <FaShieldAlt className="text-3xl mb-3 text-gray-600" />,
      title: 'Safe & Secure Delivery',
    },
    {
      icon: <FaTruck className="text-3xl mb-3 text-gray-600" />,
      title: 'Free Shipping',
    },
    {
      icon: <FaGem className="text-3xl mb-3 text-gray-600" />,
      title: 'Certified Diamonds',
    },
    {
      icon: <FaSyncAlt className="text-3xl mb-3 text-gray-600" />,
      title: 'Diamond Exchange',
    },
  ];
  const feat = [
    {
      icon: assuredIcon,
      title: 'Assured Maintenance',
    },
    {
      icon: exchangeIcon,
      title: 'Easy Exchange',
    },
    
    {
      icon: transparencyIcon,
      title: 'Complete Transparency',
    },
    {
      icon: bisIcon,
      title: 'BIS 916 Hallmarked',
    },
  ];
   const stats = [
    {
      icon: iconYears,
      number: '62+',
      label: 'Years',
    },
    {
      icon: iconStaff,
      number: '400+',
      label: 'Member of Staff',
    },
    {
      icon: iconSatisfaction,
      number: '100%',
      label: 'Customer Satisfaction',
    },
  ];

return (
     <>
          
            <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: 'goldenrod' }}>
    <div className="container-fluid">
      <Link className="navbar-brand text-white" to="/">GRT JEWELS</Link>
      <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{ width: '50px', height: '50px', borderRadius: '10px' }} />
      <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
        <ul className="navbar-nav">
          <li className="nav-item mx-2">
            <Link to="/" className="nav-link text-white">HOME</Link>
          </li>

          <li className="nav-item mx-2">
            <Link to="/produ" className="nav-link text-white">PRODUCT</Link>
          </li>

          <li className="nav-item mx-2">
            <Link to="/chita" className="nav-link text-white">PURCHASE PLAN</Link>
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
  <div id="manualCarousel" className="carousel slide mt-4" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={image1} className="img-fluid" alt="Slide 1" />
            </div>
            <div className="carousel-item">
              <img src={image2} className="img-fluid" alt="Slide 2" />
            </div>
            <div className="carousel-item">
              <img src={image3} className="img-fluid" alt="Slide 3" />
            </div>
           
          </div>
  
          <button className="carousel-control-prev" type="button" data-bs-target="#manualCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#manualCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
          </button>
  
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="0" className="active"></button>
            <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="1"></button>
            <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="2"></button>
          </div>
        </div>
    <div className="mt-5 text-white-800">
      {/* Hero Section */}
      <section className="relative bg-white">
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold">Elegant Jewels for Every Occasion</h1>
            <p className="mt-4 text-lg">Discover the sparkle that defines you</p>
            <Link to="/produ" className="btn btn-white">
            SHOP NOW
            </Link>
          </div>
        </div>
      </section>
      </div>

     <div className="container mt-5 align-center">
      <div className="row  justify-content-center Align-center">
        <div className="col-md-8">
                        <img src={image4} className="img-fluid" alt="image"  loading="eager"/>

        </div>
        <div className="col-md-4 justify-content-center align-middle">
          <h4>
            Jewellery For Her
          </h4>
          <h6>
                      Let her smile and shine in the finest gold & diamond designs.
          </h6>
           <Link to="/produ" className="btn btn-white">
            SHOP NOW
            </Link>
        </div>
      </div>
     </div>

      {/* About Section */}
      <section className="py-16 bg-white text-center max-w-4xl mx-auto px-4 mt-5">
        <h2 className="text-3xl font-bold mb-6">About Us</h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          At JewelCraft, we believe in celebrating every moment with elegance. Our passion for artistry and detail
          reflects in every piece we create. From timeless classics to modern elegance, we offer jewelry that becomes a
          part of your story.
        </p>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-100 mt-5">
        <h2 className="text-3xl font-semibold text-center mb-10">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto px-4">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <p className="text-gray-600">"Absolutely stunning! The necklace I bought was even more beautiful in person."</p>
            <h4 className="mt-4 font-bold">— Priya S.</h4>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <p className="text-gray-600">"Great customer service and fast delivery. I'm in love with my new ring!"</p>
            <h4 className="mt-4 font-bold">— Aarav K.</h4>
          </div>
        </div>
      </section>


    <div className="bg-gray-50 py-10 mt-5">
            <div className="d-flex  justify-content-center text-center">

        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center">
            {feature.icon}
            <p className="text-gray-800 font-medium mx-4">{feature.title}</p>
          </div>
        ))}
      </div>
    </div>
 
  

  
    <section className="bg-white py-10 mt-5">
      <div className="d-flex  justify-content-center text-center align-center mx-4">
        {feat.map((feat, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <img
              src={feat.icon}
              alt={feat.title}
              className="w-14 h-14 mb-3 object-contain"
            />
            <p className="text-gray-800 text-sm font-medium mx-4">{feat.title}</p>
          </div>
        ))}
      </div>
    </section>


 

  
    <section className="bg-white py-16 mt-5">
            <div className="d-flex  justify-content-center text-center">
        {stats.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <img src={item.icon} alt={item.label} className="h-10 mx-4"   />
            <h3 className="text-3xl font-bold text-gray-900">{item.number}</h3>
            <p className="text-gray-600 mx-3">{item.label}</p>
          </div>
        ))}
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

        export default Ho;

    
