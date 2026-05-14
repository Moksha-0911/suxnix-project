import React, { useState } from "react";
import "../styles/Navbar.css";
import cart from "../assets/images/cart-icon.png";
import search from "../assets/images/search-icon.png";
import { Link, useNavigate } from "react-router-dom";


import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount, cartTotal, cartItems, removeFromCart } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isOffCanvasOpen, setIsOffCanvasOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <>
      <div id="sticky-header" className="menu-area">
        <div className="container custom-container">
          <div className="row">
            <div className="col-12">
              <div className="mobile-nav-toggler">
                <i className="flaticon-layout"></i>
              </div>

              <div className="menu-wrap">
                <nav className="menu-nav">
                  <div className="logo">
                    <a href="/">
                      <img
                        style={{ maxWidth: "150px" }}
                        src="https://suxnix-dev.myshopify.com/cdn/shop/files/logo.png?v=1735561122"
                        alt="suxnix dev"
                      />
                    </a>
                  </div>

                  <div className="navbar-wrap main-menu d-none d-xl-flex">
                    <ul className="navigation">

                      <li className="level0 menu-item-has-children">
                        <a className="not-links section-link" role="link" style={{ fontSize: "16px", color: "grey" }}>
                          Home
                        </a>
                        <div className="open-children-toggle"></div>

                        <ul className="sub-menu">
                          <li>
                            <a href="/" className="site-nav level-1">
                              <span>Home One</span>
                            </a>
                          </li>
                          <li>
                            <a href="https://suxnix-home-2.myshopify.com/" className="site-nav level-1">
                              <span>Home Two</span>
                            </a>
                          </li>
                          <li>
                            <a href="https://suxnix-home-3.myshopify.com/" className="site-nav level-1">
                              <span>Home Three</span>
                            </a>
                          </li>
                        </ul>

                        <div className="dropdown-btn">

                        </div>
                      </li>

                      <li>
                        <a className="section-link" href="/#features" style={{ fontSize: "16px", color: "grey" }}>Features</a>
                      </li>

                      <li>
                        <a className="section-link" href="/#product" style={{ fontSize: "16px", color: "grey" }}>Product</a>
                      </li>

                      <li>
                        <a className="section-link" href="/#ingredient" style={{ fontSize: "16px", color: "grey" }}>Ingredient</a>
                      </li>

                      <li>
                        <a className="section-link" href="/#pricing" style={{ fontSize: "16px", color: "grey" }}>Pricing</a>
                      </li>

                      <li className="level0 menu-item-has-children">
                        <a className="not-links section-link" role="link" style={{ fontSize: "16px", color: "grey" }}>
                          Shop
                        </a>

                        <div className="open-children-toggle"></div>

                        <ul className="sub-menu">
                          <li>
                            <Link to="/shop" className="site-nav level-1">
                              <span>Our Shop</span>
                            </Link>
                          </li>
                          <li>
                            <Link to="/shop-details" className="site-nav level-1">
                              <span>Shop Details</span>
                            </Link>
                          </li>
                          <li>
                            <Link to="/cart" className="site-nav level-1">
                              <span>Cart Page</span>
                            </Link>
                          </li>
                          <li>
                            <Link to="/login" className="site-nav level-1">
                              <span>Login Page</span>
                            </Link>
                          </li>
                          <li>
                            <Link to="/register" className="site-nav level-1">
                              <span>Register</span>
                            </Link>
                          </li>
                        </ul>

                        <div className="dropdown-btn">

                        </div>
                      </li>

                      <li className="level0 menu-item-has-children">
                        <a className="not-links section-link" role="link" style={{ fontSize: "16px", color: "grey" }}>
                          News
                        </a>

                        <div className="open-children-toggle" ></div>

                        <ul className="sub-menu">
                          <li>
                            <Link to="/our-blog" className="site-nav level-1">
                              <span>Our Blog</span>
                            </Link>
                          </li>
                          <li>
                            <Link to="/blog-details" className="site-nav level-1">
                              <span>Blog Details</span>
                            </Link>
                          </li>
                        </ul>

                        <div className="dropdown-btn">

                        </div>
                      </li>

                      <li>
                        <Link to="/contact-us" className="section-link" style={{ fontSize: "16px", color: "grey" }}>Contacts</Link>
                      </li>

                    </ul>
                  </div>

                  <div className="header-action d-none d-sm-block">
                    <ul style={{ display: 'flex', alignItems: 'center', listStyle: 'none', margin: 0, padding: 0 }}>
                      <li className="header-shop-cart" style={{ display: 'flex', alignItems: 'center' }}>
                        <Link to="/cart" className="cart-count">

                          <img src={cart} className="cart" alt="" style={{ width: "30px", height: "30px" }} />
                          <span className="mini-cart-count">{cartCount}</span>
                        </Link>

                        <div className="header-mini-cart">
                          <ul className="woocommerce-mini-cart cart_list product_list_widget list-wrap cartminiwidget">
                            {cartItems.length === 0 ? (
                              <li className="empty-cart-message">
                                Your cart is empty
                              </li>
                            ) : (
                              cartItems.map(item => (
                                <li className="mini-cart-item" key={item.id}>
                                  <div className="mini-cart-thumb">
                                    <img src={item.image} alt={item.title} style={{ width: '50px' }} />
                                  </div>
                                  <div className="mini-cart-content">
                                    <h6>{item.title}</h6>
                                    <p>{item.quantity} x Tk {item.price}</p>
                                  </div>
                                  <div className="mini-cart-remove">
                                    <button onClick={() => removeFromCart(item.id)} className="remove-btn">
                                      <i className="fas fa-times"></i>
                                    </button>
                                  </div>
                                </li>
                              ))
                            )}
                          </ul>

                          <p className="woocommerce-mini-cart__total">
                            <strong>Subtotal:</strong>
                            <span className="woocommerce-Price-amount">Tk {cartTotal.toFixed(2)}</span>
                          </p>

                          <p className="checkout-link">
                            <Link to="/cart" className="button wc-forward">View Cart</Link>
                            <Link to="/cart" className="button checkout wc-forward">Checkout</Link>
                          </p>
                        </div>
                      </li>

                      <li className="header-search" onClick={() => setIsSearchOpen(true)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', marginLeft: '20px' }}>
                        <img src={search} className="search" alt="" style={{ width: "30px", height: "30px" }} />
                      </li>

                      <li className="offCanvas-btn d-none d-xl-block" onClick={() => setIsOffCanvasOpen(true)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', marginLeft: '20px' }}>
                        <div className="offcanvas-toggle-btn" style={{
                          width: '45px',
                          height: '45px',
                          backgroundColor: '#0D9B4D',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: '0.3s'
                        }}>
                          <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                            gap: '3px',
                            width: '18px',
                            height: '18px'
                          }}>
                            {[...Array(4)].map((_, i) => (
                              <div key={i} style={{
                                border: '2px solid #fff',
                                borderRadius: '2px',
                                width: '7px',
                                height: '7px'
                              }}></div>
                            ))}
                          </div>
                        </div>
                      </li>

                    </ul>
                  </div>

                </nav>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div 
          className="search-overlay" 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            backgroundColor: '#fff',
            zIndex: 9999,
            padding: '40px 0',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            animation: 'slideDown 0.4s ease'
          }}
        >
          <div className="container" style={{ position: 'relative' }}>
            <div 
              className="search-close" 
              onClick={() => setIsSearchOpen(false)}
              style={{
                position: 'absolute',
                top: '-20px',
                right: '15px',
                color: '#333',
                fontSize: '24px',
                cursor: 'pointer'
              }}
            >
              <i className="fas fa-times"></i>
            </div>
            <div className="search-form-wrap" style={{ maxWidth: '900px', margin: '0 auto', position: 'relative' }}>
              <form onSubmit={handleSearch} style={{ width: '100%' }}>
                <input 
                  type="text" 
                  placeholder="Enter your keyword..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: '1px solid #e1e1e1',
                    padding: '15px 0',
                    fontSize: '30px',
                    color: '#333',
                    outline: 'none',
                    fontFamily: 'Oswald, sans-serif',
                    fontWeight: '400',
                    textAlign:'center'
                  }}
                  autoFocus
                />
                <button 
                  type="submit" 
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <img src={search} alt="" style={{ width: '35px', filter: 'grayscale(1) opacity(0.5)' }} />
                </button>
                <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '1px', backgroundColor: '#0D9B4D' }}></div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Off-Canvas Sidebar */}
      <div 
        className={`offcanvas-sidebar ${isOffCanvasOpen ? 'open' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          right: isOffCanvasOpen ? 0 : '-100%',
          width: '100%',
          maxWidth: '450px',
          height: '100%',
          backgroundColor: '#fff',
          zIndex: 10000,
          padding: '80px 40px',
          transition: 'right 0.5s ease',
          boxShadow: '-10px 0 30px rgba(0,0,0,0.1)',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto'
        }}
      >
        <div 
          className="offcanvas-close" 
          onClick={() => setIsOffCanvasOpen(false)}
          style={{
            position: 'absolute',
            top: '30px',
            right: '30px',
            width: '45px',
            height: '45px',
            backgroundColor: '#e8f5ed',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: '0.3s'
          }}
        >
          <i className="fas fa-times" style={{ color: '#000', fontSize: '20px' }}></i>
        </div>

        <div className="offcanvas-content">
          <h2 style={{ 
            fontSize: '32px', 
            lineHeight: '1.2', 
            fontWeight: '700', 
            marginBottom: '30px',
            fontFamily: 'Oswald, sans-serif',
            textTransform: 'uppercase'
          }}>
            GETTING ALL OF THE <span style={{ color: '#0D9B4D' }}>NUTRIENTS</span> YOU NEED SIMPLY CANNOT BE DONE WITHOUT SUPPLEMENTS.
          </h2>
          <p style={{ 
            fontSize: '16px', 
            color: '#7a7a7a', 
            lineHeight: '1.8', 
            marginBottom: '50px' 
          }}>
            Nam libero tempore, cum soluta nobis eligendi cumque quod placeat facere possimus assumenda omnis dolor repellendu sautem temporibus officiis
          </p>

          <div className="offcanvas-contact" style={{ marginTop: 'auto' }}>
            <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '10px',fontFamily:'Oswald'}}>+1 599 162 4545</h3>
            <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '30px',fontFamily:'Oswald' }}>INFO@EXAMPLE.COM</h3>
            <p style={{ fontSize: '14px', color: '#7a7a7a', lineHeight: '1.6' }}>
              5689 Lotaso Terrace, Culver City, CA, United States
            </p>
          </div>
        </div>
      </div>

      {/* Backdrop for Off-Canvas */}
      {isOffCanvasOpen && (
        <div 
          className="offcanvas-backdrop" 
          onClick={() => setIsOffCanvasOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 9999
          }}
        />
      )}

      <style>{`
        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </>
  );
}

export default Navbar;