import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import "../styles/ProductDetails.css";
import videoshapeone from "../assets/images/video_shape01.avif";
import videoshapetwo from "../assets/images/video_shape02.avif";

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');

    useEffect(() => {
        const foundProduct = products.find(p => p.id === parseInt(id));
        if (foundProduct) {
            setProduct(foundProduct);
        } else {
            // If product not found, redirect to shop or home
            navigate('/shop');
        }
    }, [id, navigate]);

    if (!product) return <div className="text-center pt-120 pb-120">Loading...</div>;

    const handleQuantityChange = (type) => {
        if (type === 'inc') setQuantity(prev => prev + 1);
        if (type === 'dec' && quantity > 1) setQuantity(prev => prev - 1);
    };

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) {
                stars.push(<i key={i} className="fas fa-star"></i>);
            } else if (i === Math.ceil(rating)) {
                stars.push(<i key={i} className="fas fa-star-half-alt"></i>);
            } else {
                stars.push(<i key={i} className="far fa-star"></i>);
            }
        }
        return stars;
    };

    return (
        <main>

            <section className="product-details-area">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="product-details-thumb-wrap">
                                <div className="product-details-main-img">
                                    <img src={product.image} alt={product.title} className="img-fluid" />
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="product-details-content-wrapper">
                                <h2 className="title">{product.title}</h2>

                                <div className="product-details-rating">
                                    {renderStars(product.rating)}
                                    <span>({product.reviews} Reviews)</span>
                                </div>

                                <div className="product-details-price">
                                    <h3 className="price">TK {product.price}</h3>
                                    <span className="instock-text">- IN STOCK</span>
                                </div>

                                <p className="description">
                                    {product.description}
                                </p>

                                <div className="product-details-qty-wrapper">
                                    <div className="qty-control">
                                        <button className="qty-btn" onClick={() => handleQuantityChange('dec')}>-</button>
                                        <input type="text" className="qty-input" value={quantity} readOnly />
                                        <button className="qty-btn" onClick={() => handleQuantityChange('inc')}>+</button>
                                    </div>
                                    <button
                                        className="add-to-cart-btn"
                                        onClick={() => {
                                            for (let i = 0; i < quantity; i++) {
                                                addToCart(product);
                                            }
                                        }}
                                    >
                                        ADD TO CART
                                    </button>
                                </div>

                                <div className="product-meta">
                                    <div className="meta-item">
                                        <span className="meta-label">Category:</span>
                                        <span className="meta-value">{product.category}</span>
                                    </div>
                                    <div className="meta-item">
                                        <span className="meta-label">Tags:</span>
                                        <span className="meta-value">Supplements, Energy, Fitness</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="additional-info-wrap">
                        <div className="info-tabs">
                            <div
                                className={`tab-link ${activeTab === 'description' ? 'active' : ''}`}
                                onClick={() => setActiveTab('description')}
                            >
                                Description
                            </div>
                            <div
                                className={`tab-link ${activeTab === 'info' ? 'active' : ''}`}
                                onClick={() => setActiveTab('info')}
                            >
                                Usage Info
                            </div>
                        </div>
                        <div className="info-content">
                            {activeTab === 'description' ? (
                                <p>{product.description} This product is designed to provide maximum benefits for your health and fitness journey. Made with high-quality ingredients and tested for purity.</p>
                            ) : (
                                <p>{product.additionalInfo}</p>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ProductDetails;
