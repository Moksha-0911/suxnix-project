import React from 'react';

import "../styles/RegisterPage.css";
import videoshapeone from "../assets/images/video_shape01.avif";
import videoshapetwo from "../assets/images/video_shape02.avif";

const RegisterPage = () => {
    return (
        <>

            <main>
                <section className="breadcrumb-area">
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-10">
                                <div className="breadcrumb-content">
                                    <h2 className="breadcrumb-title">CREATE ACCOUNT</h2>
                                    <nav className="breadcrumb-trail">
                                        <ul className="breadcumb">
                                            <li className="breadcrumb-item">
                                                <a href="/">
                                                    <span>Home</span>
                                                </a>
                                            </li>
                                            <li className="breadcrumb-item">
                                                <span>Create account</span>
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

                {/* Register Form Section */}
                <section className="register-form-area">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-lg-5 col-md-8">
                                <div className="register-card">
                                    <h2 className="register-title">CREATE YOUR ACCOUNT</h2>
                                    <p className="register-subtitle">
                                        Hey there! Ready to join the party? We just need a few details from you to get started. Let's do this!
                                    </p>

                                    <form className="register-form">
                                        <div className="row">
                                            <div className="col-md-6">
                                                <div className="form-group">
                                                    <label htmlFor="firstName">First Name</label>
                                                    <input type="text" id="firstName" placeholder="First Name" />
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="form-group">
                                                    <label htmlFor="lastName">Last name</label>
                                                    <input type="text" id="lastName" placeholder="Last Name" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="email">Email</label>
                                            <input type="email" id="email" placeholder="Email" />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="password">Password</label>
                                            <input type="password" id="password" placeholder="Password" />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="confirmPassword">Confirm Password</label>
                                            <input type="password" id="confirmPassword" placeholder="Confirm Password" />
                                        </div>

                                        <button type="submit" className="sign-up-btn">Sign Up</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
};

export default RegisterPage;
