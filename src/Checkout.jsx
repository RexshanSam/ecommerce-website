import { useContext, useState } from 'react';
import { myContext } from './App';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import './Checkout.css';

// Replace with your Stripe publishable key
const stripePromise = loadStripe('pk_test_your_stripe_publishable_key');

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const AppContext = useContext(myContext);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);

    // For demo, simulate payment success
    setTimeout(() => {
      alert('Payment successful! Order placed.');
      AppContext.dispach({ type: "remove", payload: [] }); // Clear cart
      setProcessing(false);
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <h2>Checkout</h2>
      <div className="cart-summary">
        {AppContext.cart.map((item, i) => (
          <div key={i} className="summary-item">
            <span>{item.title}</span>
            <span>${item.price}</span>
          </div>
        ))}
        <div className="total">
          Total: ${AppContext.cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
        </div>
      </div>
      <div className="card-element">
        <CardElement />
      </div>
      <button disabled={!stripe || processing}>
        {processing ? 'Processing...' : 'Pay Now'}
      </button>
      {error && <div className="error">{error}</div>}
    </form>
  );
};

const Checkout = () => {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
};

export default Checkout;