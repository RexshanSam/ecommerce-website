import { memo, useContext, useEffect, useState } from "react";
import { myContext } from "./App";
import axios from "axios";
import "./Product.css"
import Loading from "./Loading";


const Product = memo(() => {
    let [data, setData] = useState([]);
    let [categories, setCategories] = useState([]);
    let [selectedCategory, setSelectedCategory] = useState('');
    let [search, setSearch] = useState('');
    let [load, setLoad] = useState(true);
    let AppState = useContext(myContext);

    useEffect(() => {
        async function getMethod() {
            let response = await axios("https://fakestoreapi.com/products")
            let catResponse = await axios("https://fakestoreapi.com/products/categories")

            if (response.status == 200 && catResponse.status == 200) {
                setData(response.data)
                setCategories(catResponse.data)
                setLoad(false)
            }
        }
        getMethod();
    }, []);

    const filteredProducts = data.filter(product => {
        return (selectedCategory === '' || product.category === selectedCategory) &&
               (search === '' || product.title.toLowerCase().includes(search.toLowerCase()));
    });

    if (load) {
        return <Loading></Loading>
    }

    return <div className="Product">
        <h2>Our Products</h2>
        <div className="filters">
            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                <option value="">All Categories</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
        </div>
        <div className="product-grid">{filteredProducts.map((e, i) => {
            return <div key={e.id} className="product-card">
                <img src={e.image} alt={e.title} />
                <h3>{e.title}</h3>
                <p>{e.description.slice(0, 100)}...</p>
                <h4>Price: ${e.price}</h4>
                <button onClick={() => {
                    AppState.dispach({
                        type: "cart",
                        payload: e
                    })
                }}>Add to Cart</button>
            </div>
        })}</div>
    </div>
})
export default Product;