import React from 'react';
import "../styles/LoginPage.css";
import videoshapeone from "../assets/images/video_shape01.avif";
import videoshapetwo from "../assets/images/video_shape02.avif";
import { Link } from 'react-router-dom';

const LoginPage = () => {
  return (
    <>
    <main>
        <section className="breadcrumb-area">
          <div className="container">
            <div className="row">
              <div className="col-xl-10">
                <div className="breadcrumb-content">
                  <h2 className="breadcrumb-title">LOGIN</h2>
                  <nav className="breadcrumb-trail">
                    <ul className="breadcumb">
                      <li className="breadcrumb-item">
                        <a href="/">
                          <span>Home</span>
                        </a>
                      </li>
                      <li className="breadcrumb-item">
                        <span>Login</span>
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

        {/* Login Form Section */}
        <section className="login-form-area">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-5 col-md-8">
                <div className="login-card">
                  <h2 className="login-title">WELCOME BACK!</h2>
                  <p className="login-subtitle">
                    Hey there! Ready to log in? Just enter your username and password below and you'll be back in action in no time. Let's go!
                  </p>
                  
                  <div className="text-center">
                    <button className="sign-in-shop-btn">
                      Sign in with shop
                    </button>
                    <p className="translation-missing">Translation missing: en.customer.login_page.alternate_provider_separator</p>
                  </div>

                  <form className="login-form">
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input type="email" id="email" placeholder="Email" />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="password">Password</label>
                      <input type="password" id="password" placeholder="Password" />
                    </div>
                    
                    <div className="form-actions">
                      <div className="remember-me">
                        <input type="checkbox" id="remember" />
                        <label htmlFor="remember">Remember me</label>
                      </div>
                      <a href="#" className="forgot-password">Forgot Password?</a>
                    </div>
                    
                    <button type="submit" className="sign-in-btn">Sign In</button>
                  </form>
                  
                  <div className="text-center">
                    <p className="sign-up-prompt">
                      Don't have an account? <Link to="/register">Sign Up</Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default LoginPage;
