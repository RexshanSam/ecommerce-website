# Rexshan E-Commes

A fully functional e-commerce website built with React, featuring user authentication, product browsing, shopping cart, and payment processing.

## Features

- User registration and login with Firebase Authentication
- Product catalog with search and category filtering
- Shopping cart functionality
- Secure checkout with Stripe payment integration
- Responsive design
- Protected routes for authenticated users

## Setup Instructions

1. Clone the repository and install dependencies:
   ```
   npm install
   ```

2. Set up Firebase:
   - Create a Firebase project at https://console.firebase.google.com/
   - Enable Authentication with Email/Password provider
   - Get your Firebase config and update `src/firebase.js`

3. Set up Stripe:
   - Create a Stripe account at https://stripe.com/
   - Get your publishable key and update `src/Checkout.jsx`

4. Run the development server:
   ```
   npm run dev
   ```

## Technologies Used

- React 19
- React Router DOM
- Firebase Authentication
- Stripe Payments
- Axios for API calls
- Vite for build tooling

## API

This app uses the Fake Store API (https://fakestoreapi.com/) for product data.
