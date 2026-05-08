import React from 'react'
import "../styles/BlogDetails.css";
import ladyMe from "../assets/images/lady-me.webp";
import blogThumbfour from "../assets/images/blog_thumb03.webp";
import blogThumbtwo from "../assets/images/blog_thumb02 (1).webp";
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

const BlogDetails = () => {
    return (
        <main>
            <section className="breadcrumb-area">
                            <div className="container">
                              <div className="row">
                                <div className="col-xl-10">
                                  <div className="breadcrumb-content">
                                    <h2 className="breadcrumb-title">BLOG ARTICLE</h2>
                                    <nav className="breadcrumb-trail">
                                      <ul className="breadcumb">
                                        <li className="breadcrumb-item">
                                          <a href="/">
                                            <span>Home</span>
                                          </a>
                                        </li>
                                        <li className="breadcrumb-item">
                                          <span>Blog Article</span>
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

            {/* SECTION 02: Blog Details Content */}
            <section className="blog-content-area">
                <div className="container">
                    <div className="row">
                        {/* Main Content Area */}
                        <div className="col-lg-8">
                            <div className="blog-post-item">
                                <div className="blog-post-thumb">
                                    <img src={blogThumbtwo} alt="Blog post" className="img-fluid" />
                                </div>
                                <div className="blog-post-content">
                                    <div className="blog-category">
                                        <span className="badge">Business</span>
                                        <span className="badge">Consult</span>
                                        <span className="badge">Develop</span>
                                    </div>
                                    <h2 className="blog-title">
                                        <a href="#">ADIPISICING ELIT SED DO EIUSMOD TEMPOR INCIDIDUNT UT LABORE ET DOLORE.</a>
                                    </h2>
                                    <div className="blog-meta">
                                        <ul>
                                            <li><i className="far fa-eye"></i> 232 Views</li>
                                            <li><i className="far fa-comments"></i> 0 Comments</li>
                                            <li><i className="far fa-calendar-alt"></i> Jan 16, 2025</li>
                                        </ul>
                                    </div>
                                    <p>
Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora et dolore magnam aliquam quaerat voluptatem.
</p>
<p style={{marginTop:"0"}}>
Lorem ipsum dolor sit amet consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.                                    </p>
                                </div>
                            </div>

                            {/* Incense Section */}
                            
                            {/* Another Blog Post Item */}
                            <div className="blog-post-item">
                                <div className="blog-post-thumb">
                                    <img src={blogThumbfour} alt="Blog post" className="img-fluid" />
                                </div>
                                <div className="blog-post-content">
                                    <h2 className="blog-title">
                                        <a href="#">A CLEANSING HOT SHOWER OR BATH</a>
                                    </h2>
                                    <p>
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.                  </p>
                                </div>
                                
                            </div>
                            <div className="blog-post-item">
                                <div className="blog-post-content">
                                    <h2 className="blog-title">
                                        <a href="#">SETTING THE MOOD WITH INCENSE</a>
                                    </h2>
                                    <p>
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.
                                    </p>
                                    <h2 className="blog-title">
                                        <a href="#">SETTING THE MOOD WITH INCENSE</a>
                                    </h2>
                                    <ul className="check-list">
                                        <li><i className="fas fa-check"></i> Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do.</li>
                                        <li><i className="fas fa-check"></i> Dunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</li>
                                        <li><i className="fas fa-check"></i> Tion ullamco laboris nisi ut aliquip ex ea commodo consequat.</li>
                                        <li><i className="fas fa-check"></i> Eprehenderit in voluptate velit esse cillum dolore eu fugiat.</li>
                                        <li><i className="fas fa-check"></i> Ccaecat cupidatat non proident, sunt in culpa qui officia.</li>
                                    </ul>

                                    <div className="blog-quote">
                                        <span className="quote-author">BY HETMAYAR</span>
                                        <h3 style={{fontStyle:"italic"}}>VIRAL DREAMCATCHER KEYTAR TYPEWRITER AEST HETIC OFFAL UMAMI. AESTHETIC POLAROID PUG PITCHFORK POST-IRONIC.</h3>
                                    </div>

                                    <p>
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.

                                        Lorem ipsum dolor sit amet consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.
                                    </p>

                                    <div className="blog-post-meta-bottom">
                                        <div className="related-tags">
                                            <h5>RELATED TAGS</h5>
                                            <div className="tags-list">
                                                <a href="#">BUSINESS</a>
                                                <a href="#">CONSULT</a>
                                                <a href="#">DEVELOP</a>
                                                <a href="#">ICON</a>
                                            </div>
                                        </div>
                                        <div className="share-post">
                                            <h5>SHARE POST</h5>
                                            <div className="social-links">
                                                <a href="#"><i className="fab fa-twitter"></i></a>
                                                <a href="#"><i className="fab fa-pinterest-p"></i></a>
                                                <a href="#"><i className="fab fa-facebook-f"></i></a>
                                                <a href="#"><i className="fab fa-instagram"></i></a>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="blog-post-navigation">
                                        <div className="nav-item nav-prev">
                                            <span className="nav-label">Previous</span>
                                            <h4><a href="#">LOREM IPSUM DOLOR SIT AMET CONSECTE...</a></h4>
                                        </div>
                                        <div className="nav-item nav-next">
                                            <span className="nav-label">Next</span>
                                            <h4><a href="#">LABORIS NISI UT ALIQUIP EX EA...</a></h4>
                                        </div>
                                    </div>

                                    <div className="related-posts-area">
                                        <h3>RELATED POSTS</h3>
                                        
                                        <div className="post-author">
                                            <span>Written by</span>
                                            <h4>WEB DEVELOPER</h4>
                                        </div>

                                        <div className="comment-area">
                                            <h3>0 COMMENTS</h3>
                                            <h3>COMMENTS</h3>
                                        </div>

                                        <div className="comment-form-area">
                                            <form className="comment-form" onSubmit={(e) => e.preventDefault()}>
                                                <div className="form-group">
                                                    <textarea name="message" placeholder="Message"></textarea>
                                                    <i className="fas fa-pencil-alt"></i>
                                                </div>
                                                <div className="form-group">
                                                    <input type="text" name="name" placeholder="Name" />
                                                    <i className="far fa-user"></i>
                                                </div>
                                                <div className="form-group">
                                                    <input type="email" name="email" placeholder="Email" />
                                                    <i className="far fa-envelope"></i>
                                                </div>
                                                <button type="submit" className="submit-btn">
                                                    <i className="far fa-comments"></i> Post Comment
                                                </button>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Sidebar Area */}
                        <div className="col-lg-4">
                            <aside className="blog-sidebar">
                                {/* About Me Widget */}
                                <div className="sidebar-widget about-me-widget">
                                    <h4 className="widget-title">ABOUT ME</h4>
                                    <div className="about-me-content">
                                        <div className="about-me-thumb">
                                            <img src={ladyMe} alt="Rosalina D. Willaimson" />
                                        </div>
                                        <h5 className="about-me-name">ROSALINA D. WILLAIMSON</h5>
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.</p>
                                        <div className="about-me-social">
                                            <a href="#"><i className="fab fa-facebook-f"></i></a>
                                            <a href="#"><i className="fab fa-twitter"></i></a>
                                            <a href="#"><i className="fab fa-pinterest-p"></i></a>
                                            <a href="#"><i className="fab fa-behance"></i></a>
                                            <a href="#"><i className="fab fa-youtube"></i></a>
                                        </div>
                                    </div>
                                </div>

                                {/* Search Widget */}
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
                                                <img src={ladythree} alt="Feed" />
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
                            </aside>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default BlogDetails
