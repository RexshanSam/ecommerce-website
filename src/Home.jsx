import { useContext, useEffect, useState } from "react";
import { myContext } from "./App";
import { useAuth } from "./AuthContext";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Home.css"

const Home = () => {
    let AppState = useContext(myContext);
    const { user } = useAuth();
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                let response = await axios("https://fakestoreapi.com/products?limit=8");
                let catResponse = await axios("https://fakestoreapi.com/products/categories");

                if (response.status == 200 && catResponse.status == 200) {
                    setFeaturedProducts(response.data);
                    setCategories(catResponse.data);
                }
            } catch (error) {
                console.error("Error fetching home data:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    if (loading) {
        return <div className="Home"><div className="loader"></div></div>;
    }

    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1>Welcome to E-commes</h1>
                    <p>Your one-stop shop for quality products at unbeatable prices</p>
                    <div className="cta-buttons">
                        {user ? (
                            <Link to="/product" className="btn btn-primary">Shop Now</Link>
                        ) : (
                            <>
                                <Link to="/register" className="btn btn-primary">Get Started</Link>
                                <Link to="/login" className="btn btn-secondary">Sign In</Link>
                            </>
                        )}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="feature-card">
                    <span className="feature-icon">🚚</span>
                    <h3>Free Shipping</h3>
                    <p>On orders over $50</p>
                </div>
                <div className="feature-card">
                    <span className="feature-icon">↩️</span>
                    <h3>Easy Returns</h3>
                    <p>30-day return policy</p>
                </div>
                <div className="feature-card">
                    <span className="feature-icon">🔒</span>
                    <h3>Secure Payment</h3>
                    <p>100% secure checkout</p>
                </div>
                <div className="feature-card">
                    <span className="feature-icon">💬</span>
                    <h3>24/7 Support</h3>
                    <p>Dedicated support team</p>
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories-section">
                <h2>Shop by Category</h2>
                <div className="categories-grid">
                    {categories.slice(0, 4).map((cat, index) => (
                        <Link to={`/product?category=${cat}`} key={index} className="category-card">
                            {cat}
                        </Link>
                    ))}
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-section">
                <h2>Featured Products</h2>
                <div className="products-grid">
                    {featuredProducts.map((product) => (
                        <div key={product.id} className="product-card">
                            <img src={product.image} alt={product.title} />
                            <div className="product-info">
                                <h3>{product.category}</h3>
                                <p className="product-title">{product.title}</p>
                                <p className="product-price">${product.price.toFixed(2)}</p>
                                {user ? (
                                    <button
                                        className="btn btn-cart"
                                        onClick={() => AppState.dispach({
                                            type: "cart",
                                            payload: product
                                        })}
                                    >
                                        Add to Cart
                                    </button>
                                ) : (
                                    <Link to="/login" className="btn btn-cart">Login to Buy</Link>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="view-all">
                    <Link to="/product" className="btn btn-outline">View All Products</Link>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="newsletter">
                <div className="newsletter-content">
                    <h2>Subscribe to Our Newsletter</h2>
                    <p>Get the latest updates on new products and upcoming sales</p>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Enter your email" />
                        <button className="btn btn-primary">Subscribe</button>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;