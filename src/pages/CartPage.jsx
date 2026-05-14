import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/CartPage.css';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <main>
      <section className="cart-page-area">
        <div className="container">
          {cartItems.length === 0 ? (
            <div className="row">
              <div className="col-12">
                <div className="empty-cart-wrap text-center">
                  <Link to="/shop" className="continue-shopping-btn">
                    Continue shopping
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="row">
              <div className="col-lg-8">
                <div className="cart-table-wrap">
                  <table className="cart-table">
                    <thead>
                      <tr>
                        <th className="product-name">Product</th>
                        <th className="product-price">Price</th>
                        <th className="product-quantity">Quantity</th>
                        <th className="product-subtotal">Subtotal</th>
                        <th className="product-remove">&nbsp;</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item) => (
                        <tr key={item.id}>
                          <td className="product-thumbnail">
                            <div className="cart-product-item">
                              <div className="cart-product-thumb">
                                <img src={item.image} alt={item.title} />
                              </div>
                              <div className="cart-product-content">
                                <h4 className="title">{item.title}</h4>
                              </div>
                            </div>
                          </td>
                          <td className="product-price">
                            <span className="amount">Tk {item.price.toFixed(2)}</span>
                          </td>
                          <td className="product-quantity">
                            <div className="cart-plus-minus">
                              <button 
                                className="dec qtybutton" 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >-</button>
                              <input 
                                type="text" 
                                value={item.quantity} 
                                readOnly 
                                className="qty-input"
                              />
                              <button 
                                className="inc qtybutton"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >+</button>
                            </div>
                          </td>
                          <td className="product-subtotal">
                            <span className="amount">Tk {(item.price * item.quantity).toFixed(2)}</span>
                          </td>
                          <td className="product-remove">
                            <button onClick={() => removeFromCart(item.id)} className="remove-btn">
                              <i className="fas fa-times"></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="cart-bottom">
                  <div className="coupon-all">
                    <div className="coupon">
                      <input id="coupon_code" className="input-text" name="coupon_code" placeholder="Coupon code" type="text" />
                      <button className="btn apply-coupon-btn" name="apply_coupon" type="submit">Apply Coupon</button>
                    </div>
                    <div className="update-cart">
                      <button className="btn update-cart-btn" name="update_cart" type="submit">Update Cart</button>
                    </div>
                  </div>
                </div>
                
                <div className="continue-shopping">
                  <Link to="/shop" className="continue-shopping-btn">
                    Continue shopping
                  </Link>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="cart-page-total">
                  <h2>CART TOTALS</h2>
                  <ul>
                    <li>Subtotal <span>Tk {cartTotal.toFixed(2)}</span></li>
                    <li>Total <span>Tk {cartTotal.toFixed(2)}</span></li>
                  </ul>
                  <Link to="/checkout" className="btn proceed-btn">Proceed To Checkout</Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default CartPage;
