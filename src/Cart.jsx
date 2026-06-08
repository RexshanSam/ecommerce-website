import { useContext } from "react";
import { myContext } from "./App";
import { Link } from "react-router-dom";
import "./Cart.css"


const Cart = () => {

    let AppContext = useContext(myContext);

    const removeFromCart = (index) => {
        const newCart = AppContext.cart.filter((_, i) => i !== index);
        AppContext.dispach({ type: "remove", payload: newCart });
    };

    const total = AppContext.cart.reduce((sum, item) => sum + item.price, 0);

    return <div className="Cart">
        <h2>Your Cart</h2>
        {AppContext.cart.length === 0 ? (
            <p>Your cart is empty. <Link to="/product">Shop now</Link></p>
        ) : (
            <>
                <div>{AppContext.cart.map((e, i) => {
                    return <div key={i} className="cart-item">
                        <h3>{e.title}</h3>
                        <img src={e.image} alt={e.title} />
                        <h4>${e.price}</h4>
                        <button onClick={() => removeFromCart(i)}>Remove</button>
                    </div>
                })}</div>
                <h3>Total: ${total.toFixed(2)}</h3>
                <Link to="/checkout"><button>Proceed to Checkout</button></Link>
            </>
        )}
    </div>
}
export default Cart;