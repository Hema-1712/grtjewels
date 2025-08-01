import React from "react";
import '../assets/style/style.css';
import  { useState } from 'react';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaGooglePlay,FaApple} from 'react-icons/fa';

function Chita() {
 
const pla = [
    {
      title: "Golden Eleven Plan",
      desc: "Pay monthly for 11 months and get the 12th month absolutely free. Redeem full value in gold jewellery.",
      icon: "🪙"
    },
    {
      title: "Easy Installment Scheme",
      desc: "Take home your favourite jewellery now and pay later in 0% interest EMIs.",
      icon: "💸"
    },
    {
      title: "Advance Purchase Plan",
      desc: "Book your jewellery in advance and lock the gold rate to avoid future price hikes.",
      icon: "💰"
    },
    {
      title: "Festive Offers & Loyalty Rewards",
      desc: "Get exclusive discounts and loyalty points during festivals and special occasions.",
      icon: "🎁"
    }
  ];
   const plans = [
    {
      icon: "🪙",
      title: "Golden Eleven Plan",
      details: [
        "Tenure: 11 months + 1 free",
        "Monthly Payment: Starts from ₹500",
        "Benefit: 1 month’s bonus added by GRT",
        "Redemption: Gold jewellery at end of term",
        "Ideal For: Savers planning for gifts, weddings, or festivals"
      ]
    },
    {
      icon: "💸",
      title: "Easy Installment Scheme",
      details: [
        "Tenure: 3–12 months",
        "Interest: 0% with selected finance partners",
        "Eligibility: Quick approval, minimal paperwork",
        "Covers: Gold, diamond, platinum jewellery",
        "Ideal For: Immediate buyers preferring EMI"
      ]
    },
    {
      icon: "💰",
      title: "Advance Purchase Plan",
      details: [
        "Book jewellery in advance",
        "Lock today's gold rate",
        "Booking: Min ₹5,000, valid up to 180 days",
        "Benefit: Full amount adjusted during purchase",
        "Ideal For: Customers avoiding gold price fluctuations"
      ]
    },
    {
      icon: "🎁",
      title: "Festive Offers & Loyalty Rewards",
      details: [
        "Celebrate with exclusive discounts & gold coins",
        "Festive Events: Akshaya Tritiya, Diwali, Dhanteras",
        "Loyalty Program: Earn & redeem points",
        "Surprise gifts & coupons during special seasons",
        "Ideal For: Repeat customers & festive buyers"
      ]
    },
   {
      icon: "📈",
      title: "Smart Gold Savings Plan",
          details: [

        "Save monthly to accumulate gold weight, not money. Redeem when you need.",
        "Gain more gold over time",
        "Price risk protection",
        "Smart long-term investment"
      ]
    },
    {
      icon: "👨‍👩‍👧‍👦",
      title: "Family Gold Security Plan",
            details: [

        "Joint savings across family members for weddings, inheritance, and festive gifting.",
        "Centralized savings",
        "Individual or combined redemption",
        "Perfect for multi-member households"
      ]
    },
    {
      icon: "👰",
      title: "Bridal Bliss Plan",
            details: [

        "Save ahead for bridal jewellery with styling consultations and flexible tenure.",
        "Tailored for wedding needs",
        "Up to 18 months plan",
        "Expert bridal jewellery guidance"
      ]
    },
    {
      icon: "🎓",
      title: "Future Gold Plan (For Children)",
      details: [
        "Start saving for your child’s future jewellery needs from an early age.",
        "Long-term accumulation (5–15 years)",
        "Birthday & festival top-ups",
        "Thoughtful family gift"
      ]
    }
   ];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    plan: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Thank you! Our team will contact you shortly.");
    // You can integrate EmailJS, Formspree, or your backend API here
  };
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


  

  
    <section className="py-5" style={{ backgroundColor: "#fffaf4" }}>
      <div className="container">
        <h2 className="text-center mb-4">Our Purchase Plans</h2>
        <p className="text-center mb-5">
          Flexible savings and payment options designed to make jewellery shopping joyful and easy.
        </p>
        <div className="row g-4">
          {pla.map((pla, index) => (
            <div className="col-md-6 col-lg-6" key={index}>
              <div className="p-4 bg-white rounded shadow-sm border h-100">
                <h5>{pla.icon} {pla.title}</h5>
                <p>{pla.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  

 

    <section className="py-5" style={{ backgroundColor: "#fffaf4" }}>
      <div className="container">
        <h2 className="text-center mb-4">Flexible Purchase Plans</h2>
        <p className="text-center mb-5">
          GRT Jewellery makes it easier to own the jewellery you love. Explore our smart savings and payment options below.
        </p>
        <div className="row g-4">
          {plans.map((plans, index) => (
            <div className="col-md-6" key={index}>
              <div className="p-4 bg-white rounded shadow-sm border h-100">
                <h4>{plans.icon} {plans.title}</h4>
                <h6 className="mt-3">
                  {plans.details.map((line, i) => (
                   <p key={i}>{line}</p> 
                  ))}
                </h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
 

    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-4">Enroll in a Purchase Plan</h2>
        <p className="text-center mb-5">Fill out the form below and our team will help you get started with your preferred plan.</p>

        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="bg-white p-4 rounded shadow-sm border">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Select Plan</label>
                  <select
                    name="plan"
                    value={formData.plan}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">-- Choose a Plan --</option>
                    <option value="Golden Eleven Plan">Golden Eleven Plan</option>
                    <option value="Easy Installment Scheme">Easy Installment Scheme</option>
                    <option value="Advance Purchase Plan">Advance Purchase Plan</option>
                    <option value="Festive Offers">Festive Offers & Rewards</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Your Message (Optional)</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-control"
                    rows="3"
                    placeholder="Any specific request or occasion?"
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-dark w-100">Submit Enquiry</button>
              </form>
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
                
                export default Chita;
                
