import { useReducer, createContext } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AuthProvider } from "./AuthContext";
import ProtectedRoute from "./ProtectedRoute";
import Nav from "./Nav";
import Home from "./Home";
import Cart from "./Cart";
import Product from "./Product";
import Checkout from "./Checkout";
import Loading from "./Loading";
import Error from "./Error";
import Login from "./Login";
import Register from "./Register";

export let myContext = createContext();

function Reducer(state, Action) {
  switch (Action.type) {
    case "cart":
      return { ...state, cart: [...state.cart, Action.payload] };
    case "remove":
      return { ...state, cart: Action.payload };
    default:
      return state;
  }
}

const App = () => {
  const [state, dispatch] = useReducer(Reducer, {
    allProduct: [],
    oneProduct: {},
    cart: [],
    loading: true,
    error: false,
  });

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <AuthProvider>
          <myContext.Provider value={{ ...state, dispatch }}>
            <Nav />
          </myContext.Provider>
        </AuthProvider>
      ),
      errorElement: <Error />,
      children: [
        { index: true, element: <Home /> },
        { path: "home", element: <Home /> },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
        { path: "product", element: <ProtectedRoute><Product /></ProtectedRoute> },
        { path: "cart", element: <ProtectedRoute><Cart /></ProtectedRoute> },
        { path: "checkout", element: <ProtectedRoute><Checkout /></ProtectedRoute> }
      ]
    }
  ]);

  return <RouterProvider router={router} />;
};

export default App;
