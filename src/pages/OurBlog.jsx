import React from 'react'
import "../styles/OurBlog.css"
import ladyMe from "../assets/images/lady-me.webp"
import blogThumbone from "../assets/images/blog_thumb01 (1).webp";
import blogThumbtwo from "../assets/images/blog_thumb02 (1).webp";
import blogThumbthree from "../assets/images/blog_thumb03 (1).webp";
import blogThumbfour from "../assets/images/blog_thumb03.webp";
import blogavatar from "../assets/images/blog-avatar.avif";
import ladyone from "../assets/images/lady-one.webp";
import manone from "../assets/images/man-one.webp";
import ladytwo from "../assets/images/lady-two.webp";
import ladythree from "../assets/images/lady-three.webp";
import insta01 from "../assets/images/insta_post01.avif";
import insta02 from "../assets/images/insta_post02.avif";
import insta03 from "../assets/images/insta_post03.avif";
import insta04 from "../assets/images/insta_post04.avif";
import insta05 from "../assets/images/insta_post05.webp";
import insta06 from "../assets/images/insta_post06.avif";
import insta07 from "../assets/images/insta_post07.avif";
import insta08 from "../assets/images/insta_post08.avif";
import insta09 from "../assets/images/insta_post09.avif";
import videoshapeone from "../assets/images/video_shape01.avif";
import videoshapetwo from "../assets/images/video_shape02.avif";

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';

const OurBlog = () => {
  return (
    <main>
      {/* SECTION 01: Hero / Breadcrumb */}
      <section className="breadcrumb-area">
                <div className="container">
                  <div className="row">
                    <div className="col-xl-10">
                      <div className="breadcrumb-content">
                        <h2 className="breadcrumb-title">BLOG</h2>
                        <nav className="breadcrumb-trail">
                          <ul className="breadcumb">
                            <li className="breadcrumb-item">
                              <a href="/">
                                <span>Home</span>
                              </a>
                            </li>
                            <li className="breadcrumb-item">
                              <span>Blog</span>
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
      {/* SECTION 02: Blog Content (Posts & Sidebar) */}
      <section className="blog-content-area">
        <div className="container">
          <div className="row">
            {/* Main Content Area */}
            <div className="col-lg-8">
              {/* Blog Post Item */}
              <div className="blog-post-item">
                <div className="blog-post-thumb">
                  <img src={blogThumbfour} alt="Blog post" className="img-fluid" />
                </div>
                <div className="blog-post-content">
                  <div className="blog-category">
                    <span className="badge">Business</span>
                  </div>
                  <h2 className="blog-title">
                    <a href="#">LABORIS NISI UT ALIQUIP EX EA COMMODO CONSEQUAT, DUIS AUTE IRURE DOLOR.</a>
                  </h2>
                  <div className="blog-meta">
                    <ul>
                      <li><i className="far fa-eye"></i> 232 Views</li>
                      <li><i className="far fa-comments"></i> 35 Comments</li>
                      <li><i className="far fa-calendar-alt"></i> 16 Jan, 2025</li>
                    </ul>
                  </div>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat[...]
                  </p>
                  <div className="blog-post-footer">
                    <div className="blog-author">
                      <img src={blogavatar} alt="Author" />
                      <span>By <strong>Web Developer</strong></span>
                    </div>
                    <div className="blog-read-more">
                      <a href="#">Read More <i className="fas fa-arrow-right"></i></a>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Another Blog Post Item */}
              <div className="blog-post-item">
                <div className="blog-post-thumb">
                  <img src={blogThumbtwo} alt="Blog post" className="img-fluid" />
                </div>
                <div className="blog-post-content">
                  <div className="blog-category">
                    <span className="badge">Business</span>
                  </div>
                  <h2 className="blog-title">
                    <a href="#">ADIPISICING ELIT SED DO EIUSMOD TEMPOR INCIDIDUNT UT LABORE ET DOLORE MAGNA.</a>
                  </h2>
                  <div className="blog-meta">
                    <ul>
                      <li><i className="far fa-eye"></i> 150 Views</li>
                      <li><i className="far fa-comments"></i> 20 Comments</li>
                      <li><i className="far fa-calendar-alt"></i> 20 Jan, 2025</li>
                    </ul>
                  </div>
                  <p>
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat[...]
                  </p>
                  <div className="blog-post-footer">
                    <div className="blog-author">
                      <img src={blogavatar} alt="Author" />
                      <span>By <strong>Web Developer</strong></span>
                    </div>
                    <div className="blog-read-more">
                      <a href="#">Read More <i className="fas fa-arrow-right"></i></a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Third Blog Post Item */}
              <div className="blog-post-item">
                <div className="blog-post-thumb">
                  <img src={ladythree} alt="Blog post" className="img-fluid" />
                </div>
                <div className="blog-post-content">
                  <div className="blog-category">
                    <span className="badge">Design</span>
                  </div>
                  <h2 className="blog-title">
                    <a href="#">Lorem ipsum dolor sit amet consecte cing elit sed do eiusmod tempor..</a>
                  </h2>
                  <div className="blog-meta">
                    <ul>
                      <li><i className="far fa-eye"></i> 150 Views</li>
                      <li><i className="far fa-comments"></i> 20 Comments</li>
                      <li><i className="far fa-calendar-alt"></i> 20 Jan, 2025</li>
                    </ul>
                  </div>
                  <p>
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat[...]
                  </p>
                  <div className="blog-post-footer">
                    <div className="blog-author">
                      <img src={blogavatar} alt="Author" />
                      <span>By <strong>Web Developer</strong></span>
                    </div>
                    <div className="blog-read-more">
                      <a href="#">Read More <i className="fas fa-arrow-right"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Area */}
            <div className="col-lg-4">
              <aside className="blog-sidebar">
                {/* Search Widget */}
                
                {/* About Me Widget */}
                <div className="sidebar-widget about-me-widget">
                  <h4 className="widget-title">ABOUT ME</h4>
                  <div className="about-me-content">
                    <div className="about-me-thumb">
                      <img src={ladyMe} alt="Rosalina D. Willaimson" />
                    </div>
                    <h5 className="about-me-name">ROSALINA D. WILLAIMSON</h5>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore.</p>
                    <div className="about-me-social">
                      <a href="#"><i className="fab fa-facebook-f"></i></a>
                      <a href="#"><i className="fab fa-twitter"></i></a>
                      <a href="#"><i className="fab fa-pinterest-p"></i></a>
                      <a href="#"><i className="fab fa-behance"></i></a>
                      <a href="#"><i className="fab fa-youtube"></i></a>
                    </div>
                  </div>
                </div>
                <div className="sidebar-widget search-widget">
                  <h4 className="widget-title">SEARCH OBJECTS</h4>
                  <form className="search-form" onSubmit={(e) => e.preventDefault()}>
                    <input type="text" placeholder="Search your keyword..." />
                    <button type="submit"><i className="fas fa-search"></i></button>
                  </form>
                </div>

                {/* Popular Feeds Widget */}
                <div className="sidebar-widget popular-feeds-widget">
                  <h4 className="widget-title">POPULAR FEEDS</h4>
                  <div className="popular-feeds-list">
                    <div className="feed-item">
                      <div className="feed-thumb">
                        <img src={ladyone} alt="Feed" />
                      </div>
                      <div className="feed-content">
                        <h6><a href="#">LABORIS NISI UT ALIQUIP EX EA...</a></h6>
                        <span><i className="far fa-calendar-alt"></i> 16 January 2025</span>
                      </div>
                    </div>
                    <div className="feed-item">
                      <div className="feed-thumb">
                        <img src={manone} alt="Feed" />
                      </div>
                      <div className="feed-content">
                        <h6><a href="#">ADIPISICING ELIT SED DO EIUSMOD TEMPOR...</a></h6>
                        <span><i className="far fa-calendar-alt"></i> 16 January 2025</span>
                      </div>
                    </div>
                    <div className="feed-item">
                      <div className="feed-thumb">
                        <img src={ladytwo} alt="Feed" />
                      </div>
                      <div className="feed-content">
                        <h6><a href="#">ADIPISICING ELIT SED DO EIUSMOD TEMPOR...</a></h6>
                        <span><i className="far fa-calendar-alt"></i> 16 January 2025</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Categories Widget */}
                <div className="sidebar-widget categories-widget">
                  <div className="widget-title">
                    <span></span>
                    <h4>CATEGORIES</h4>
                  </div>
                  <ul className="category-list">
                    <li>
                      <a href="#">
                        <span>Burners</span>
                        <span className="count">0</span>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <span>Fat Burners</span>
                        <span className="count">0</span>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <span>Medicine</span>
                        <span className="count">0</span>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <span>Nutrition</span>
                        <span className="count">0</span>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <span>Protein</span>
                        <span className="count">0</span>
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Never Miss News Widget */}
                <div className="sidebar-widget never-miss-news-widget">
                  <div className="widget-title">
                    <span></span>
                    <h4>NEVER MISS NEWS</h4>
                  </div>
                  <div className="social-links">
                    <a href="#"><i className="fab fa-facebook-f"></i></a>
                    <a href="#"><i className="fab fa-twitter"></i></a>
                    <a href="#"><i className="fab fa-behance"></i></a>
                    <a href="#"><i className="fab fa-youtube"></i></a>
                    <a href="#"><i className="fab fa-pinterest-p"></i></a>
                  </div>
                </div>

                {/* Twitter Feeds Widget */}
                <div className="sidebar-widget twitter-feeds-widget">
                  <div className="widget-title">
                    <span></span>
                    <h4>TWITTER FEEDS</h4>
                  </div>
                  <div className="twitter-feeds-list">
                    <div className="tweet-item">
                      <div className="tweet-icon">
                        <i className="fab fa-twitter"></i>
                      </div>
                      <div className="tweet-content">
                        <p>Rescue - #Gutenberg ready @ wordpress Theme for Creative Bloggers available on @ ThemeForest <a href="#">https://t.co/2r1POjOjgV</a></p>
                        <span className="tweet-date">November 29, 2024</span>
                      </div>
                    </div>
                    <div className="tweet-item">
                      <div className="tweet-icon">
                        <i className="fab fa-twitter"></i>
                      </div>
                      <div className="tweet-content">
                        <p>Rescue - #Gutenberg ready @ wordpress Theme for Creative Bloggers available on @ ThemeForest <a href="#">https://t.co/2r1POjOjgV</a></p>
                        <span className="tweet-date">November 29, 2024</span>
                      </div>
                    </div>
                    <div className="tweet-item">
                      <div className="tweet-icon">
                        <i className="fab fa-twitter"></i>
                      </div>
                      <div className="tweet-content">
                        <p>Rescue - #Gutenberg ready @ wordpress Theme for Creative Bloggers available on @ ThemeForest <a href="#">https://t.co/2r1POjOjgV</a></p>
                        <span className="tweet-date">November 29, 2024</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Instagram Feeds Widget */}
                <div className="sidebar-widget instagram-feeds-widget">
                  <div className="widget-title">
                    <span></span>
                    <h4>INSTAGRAM FEEDS</h4>
                  </div>
                  <div className="instagram-grid">
                    <div className="insta-item"><a href="#"><img src={insta01} alt="insta" /></a></div>
                    <div className="insta-item"><a href="#"><img src={insta02} alt="insta" /></a></div>
                    <div className="insta-item"><a href="#"><img src={insta03} alt="insta" /></a></div>
                    <div className="insta-item"><a href="#"><img src={insta04} alt="insta" /></a></div>
                    <div className="insta-item"><a href="#"><img src={insta05} alt="insta" /></a></div>
                    <div className="insta-item"><a href="#"><img src={insta06} alt="insta" /></a></div>
                    <div className="insta-item"><a href="#"><img src={insta07} alt="insta" /></a></div>
                    <div className="insta-item"><a href="#"><img src={insta08} alt="insta" /></a></div>
                    <div className="insta-item"><a href="#"><img src={insta09} alt="insta" /></a></div>
                  </div>
                </div>

                {/* Popular Tags Widget */}
                <div className="sidebar-widget popular-tags-widget">
                  <div className="widget-title">
                    <span></span>
                    <h4>POPULAR TAGS</h4>
                  </div>
                  <div className="tags-list">
                    <a href="#">Business</a>
                    <a href="#">Consult</a>
                    <a href="#">Desgin</a>
                    <a href="#">Develop</a>
                    <a href="#">Icon</a>
                    <a href="#">Keyboard</a>
                    <a href="#">Popular</a>
                    <a href="#">Usability</a>
                    <a href="#">Ux</a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

    
    </main>
  )
}

export default OurBlog
