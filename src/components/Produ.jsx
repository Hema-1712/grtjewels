import React from "react";
import '../assets/style/style.css';
import  { useState } from 'react';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaGooglePlay,FaApple} from 'react-icons/fa';
import image1 from '../assets/images/p1.avif';
import image2 from '../assets/images/p2.avif';
import image3 from '../assets/images/p3.avif';
import image4 from '../assets/images/p4.avif';
import goldIcon from '../assets/images/gcc.jpg';
import silverIcon from '../assets/images/sc.jpg';
import diamondIcon from '../assets/images/dc.jpg';
import platinumIcon from '../assets/images/pc.jpg';
import goldcoinIcon from '../assets/images/gc.jpg';
import antiqueicon from '../assets/images/ac.jpg';
import pimage1 from '../assets/images/ear.jpg';
import pimage2 from '../assets/images/pring.jpg';
import pimage3 from '../assets/images/gring.jpg';
import pimage4 from '../assets/images/ggring.jpg';
import pimage5 from '../assets/images/pe1.jpg';
import pimage6 from '../assets/images/pe2.jpg';
import pimage7 from '../assets/images/pe3.jpg';
import pimage8 from '../assets/images/pe4.jpg';
import pimage9 from '../assets/images/ne1.png';
import pimage10 from '../assets/images/ne2.jpg';
import pimage11 from '../assets/images/ne4.jpg';
import pimage12 from '../assets/images/br1.jpg';
import pimage13 from '../assets/images/br2.jpg';
import pimage14 from '../assets/images/br3.jpg';
import pimage15 from '../assets/images/br4.jpg';
import pimage16 from '../assets/images/br5.jpg';


function Produ() {
 
 const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can integrate API logic here
    alert(`Thanks for subscribing, ${email}`);
    setEmail('');
  };

    const categories = [
    { icon: goldIcon, name: 'Gold' },
    { icon: silverIcon, name: 'Silver' },
    { icon: diamondIcon, name: 'Diamond' },
    { icon: platinumIcon, name: 'Platinum' },
        { icon: goldcoinIcon, name: 'Gold' },
    { icon: antiqueicon, name: 'Antique' },

  ];

  const products = [
  {
    id: 1,
    image: pimage1,
    name: 'Gold Earring',
    price: 50863,
    originalPrice: 52781,
    discount: '4%',
  },
  {
    id: 2,
    image: pimage2,
    name: 'Emerald Ring',
    price: 15260,
    originalPrice: 15743,
    discount: '3%',
  },
  {
    id: 3,
    image: pimage3,
    name: 'Gold Ring',
    price: 849,
    originalPrice: 999,
    discount: '15%',
  },
  {
    id: 4,
    image: pimage4,
    name: 'Simple Ring',
    price: 849,
    originalPrice: 999,
    discount: '15%',
  },
  {
    id: 5,
    image: pimage5,
    name: 'flexible chain',
    price: 75000,
    originalPrice: 99000,
    discount: '15%',
  },
  {
    id: 6,
    image: pimage6,
    name: 'flower chain',
    price: 60000,
    originalPrice: 80000,
    discount: '5%',
  },{
    id: 7,
    image: pimage7,
    name: 'peacock chain',
    price: 75000,
    originalPrice: 99900,
    discount: '15%',
  },{
    id: 8,
    image: pimage8,
    name: 'chain hex',
    price: 60000,
    originalPrice: 75000,
    discount: '15%',
  },
  {
    id: 9,
    image: pimage9,
    name: 'gold necklace',
    price: 75000,
    originalPrice: 99900,
    discount: '15%',
  },
  {
    id: 10,
    image: pimage10,
    name: 'Diamond Necklace',
    price: 100000,
    originalPrice: 125000,
    discount: '10%',
  },
  {
    id: 11,
    image: pimage11,
    name: 'beats chain',
    price: 40000,
    originalPrice: 75000,
    discount: '15%',
  },
  {
    id: 12,
    image: pimage12,
    name: 'mens braclet',
    price: 80000,
    originalPrice: 99900,
    discount: '15%',
  },
  {
    id: 13,
    image: pimage13,
    name: 'Ring Braclet',
    price: 50000,
    originalPrice: 70000,
    discount: '15%',
  },
  {
    id: 14,
    image: pimage14,
    name: 'Leaf Braclet',
    price: 100000,
    originalPrice: 115000,
    discount: '5%',
  },
  {
    id: 15,
    image: pimage15,
    name: 'Diamond Pendant chain',
    price: 69000,
    originalPrice: 75000,
    discount: '15%',
  },
  {
    id: 16,
    image: pimage16,
    name: 'Diamond Necklace',
    price: 84999,
    originalPrice: 99900,
    discount: '10%',
  }
];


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
           <div className="carousel-item">
              <img src={image4} className="img-fluid" alt="Slide 4" />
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
                        <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="3"></button>

          </div>
        </div>




  
    
 

  <div className="container mt-5">
      <div className="row justify-content-center">
        {categories.map((category, index) => (
          <div className="col-md-3 col-sm-6 mb-4" key={index}>
            <div className="card text-center shadow-sm h-100">
              <div className="card-body">
                <img
                  src={category.icon}
                  alt={category.name}
                  className="img-fluid mb-3"
                />
                <h5 className="card-title text-black
                ">{category.name}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>






    <div className="container my-5">
      <div className="row">
        {products.map(product => (
          <div className="col-md-3 col-sm-6 mb-4" key={product.id}>
            <div className="card border-0 shadow-sm">
              <div className="position-relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top rounded"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="position-absolute top-0 start-0 p-2 d-flex gap-2">
                  <span className="badge bg-light border rounded-circle p-2 mx-1
                  ">⭐</span>
                  <span className="badge bg-light border rounded-circle p-2 mx-1
                  ">🏷️</span>
                  <span className="badge bg-light border rounded-circle p-2 mx-1
                  ">❤️</span>
                </div>
              </div>
              <div className="card-body text-start">
                                <h6 className="text-black fw-bold">{product.name.toLocaleString()}</h6>

                <h6 className="text-danger fw-bold">₹{product.price.toLocaleString()}</h6>
                <p className="mb-1">
                  <del className="text-muted">₹{product.originalPrice.toLocaleString()}</del>
                </p>
                <span className="text-success">{product.discount} Off</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  
  
    <section className="bg-[#f8f5f0] py-16 rounded-xl mt-5  mb-5 text-center">
      <p className="text-sm tracking-widest text-gray-500 uppercase mb-2">Get Update</p>
      <h2 className="text-3xl md:text-4xl font-semibold text-[#0c1a30] mb-8">
        Get Latest Updates And Deals
      </h2>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-xl mx-auto"
      >
        <input
          type="email"
          placeholder="Enter Your mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full sm:w-[300px] px-4 py-3 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
        />
        <button
          type="submit"
          className="btn btn-dark mx-2">


          SUBSCRIBE
        </button>
      </form>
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
                
                export default Produ;
                
