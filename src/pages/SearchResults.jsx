import React from "react";
import { useLocation } from "react-router-dom";
import { products } from "../data/products";
import "../styles/Shop.css"; // Reuse shop styles for product cards
import "../styles/ShopDetails.css";
import "../styles/Hero.css";
import "../styles/OurBlog.css";
import "../styles/ContactUs.css";

function SearchResults() {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const query = queryParams.get("q") || "";

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <main>
            <section className="search-results-area" style={{ padding: "100px 0" }}>
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-12 text-center">
                            <div className="search-results-header" style={{ marginBottom: "50px" }}>
                                {filteredProducts.length > 0 ? (
                                    <h2 style={{ fontSize: "40px", fontWeight: "700", textTransform: "uppercase" }}>
                                        FOUND {filteredProducts.length} {filteredProducts.length === 1 ? "RESULT" : "RESULTS"} FOR "{query.toUpperCase()}"
                                    </h2>
                                ) : (
                                    <h2 style={{ fontSize: "40px", fontWeight: "700", textTransform: "uppercase" }}>
                                        NO RESULTS FOUND FOR "{query.toUpperCase()}"
                                    </h2>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="row justify-content-center">
                        {filteredProducts.map((product) => (
                            <div className="col-lg-3 col-md-6" key={product.id}>
                                <div className="inner-shop-item" style={{ marginBottom: "30px" }}>
                                    <div className="inner-shop-thumb">
                                        <img src={product.image} className="inner-shop-thumb" alt={product.title} />
                                    </div>
                                    <div className="inner-shop-content text-center">
                                        <div className="shop-item-cat">
                                            <a href="">{product.category}</a>
                                        </div>
                                        <h4 className="inner-shop-title">
                                            <a href="">{product.title}</a>
                                        </h4>
                                        <span className="inner-shop-price">Tk {product.price}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}

export default SearchResults;
