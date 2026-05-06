import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CartPage.css';

const CartPage = () => {
  return (
    <main>
      <section className="cart-page-area">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <Link to="/shop" className="continue-shopping-btn">
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CartPage;
