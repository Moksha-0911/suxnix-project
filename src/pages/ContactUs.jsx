import React from 'react'
import "../styles/ContactUs.css";
import videoshapeone from "../assets/images/video_shape01.avif";
import videoshapetwo from "../assets/images/video_shape02.avif";
const ContactUs = () => {
  return (
    <main>
      <section className="breadcrumb-area">
                      <div className="container">
                        <div className="row">
                          <div className="col-xl-10">
                            <div className="breadcrumb-content">
                              <h2 className="breadcrumb-title">CONTACT US</h2>
                              <nav className="breadcrumb-trail">
                                <ul className="breadcumb">
                                  <li className="breadcrumb-item">
                                    <a href="/">
                                      <span>Home</span>
                                    </a>
                                  </li>
                                  <li className="breadcrumb-item">
                                    <span>Contact</span>
                                  </li>
                                </ul>
                              </nav>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="video-shape-one">
                        <img src={videoshapeone} className="video-shape-one" alt="" />
                      </div>
                      <div className="video-shape-two">
                        <img src={videoshapetwo} className="video-shape-two" alt="" />
                      </div>
                    </section>
                    <section className="contact-info-area">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-4 col-md-6 col-sm-10">
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <i className="fas fa-map-marked-alt"></i>
                  <span className="check-mark"><i className="fas fa-check"></i></span>
                </div>
                <div className="contact-info-content">
                  <h4 className="title">OFFICE ADDRESS</h4>
                  <p>99 NY Address Street, Brooklyn, <br /> United State</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-10">
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <i className="fas fa-phone-alt"></i>
                  <span className="check-mark"><i className="fas fa-check"></i></span>
                </div>
                <div className="contact-info-content">
                  <h4 className="title">PHONE NUMBER</h4>
                  <p>875 7556 464 7658 <br /> 765 648 567 98</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-10">
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <i className="fas fa-globe"></i>
                  <span className="check-mark"><i className="fas fa-check"></i></span>
                </div>
                <div className="contact-info-content">
                  <h4 className="title">WEB CONNECT</h4>
                  <p>info@suxnixmail.com <br /> suxnixexample.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-form-wrap">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="contact-map">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d96811.54759587669!2d-74.01263924803828!3d40.6880494567041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25bae694479a3%3A0xb9949385da52e69e!2sBarclays%20Center!5e0!3m2!1sen!2sbd!4v1636195194646!5m2!1sen!2sbd"
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Barclays Center Map"
                ></iframe>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="contact-form-content">
                <span className="sub-title">.. REQUEST MAKE ..</span>
                <h2 className="title">ASKED ANYTHING YOU WANT TO KNOW</h2>
                <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Name</label>
                        <input type="text" placeholder="Enter here" />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="Enter here" />
                      </div>
                    </div>
                  </div>
                  <div className="form-group">
                    <select className="form-select">
                      <option value="">Select Subject **</option>
                      <option value="1">Delivery & Orders</option>
                      <option value="2">Diet & Exercise</option>
                      <option value="3">Marketing & Press</option>
                      <option value="4">Share Your Success</option>
                      <option value="5">Wholesale And Returns</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea placeholder="Enter here"></textarea>
                  </div>
                  <button type="submit" className="make-request-btn">Make Request</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ContactUs
