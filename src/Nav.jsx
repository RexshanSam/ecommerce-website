import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import "./Nav.css"

const Nav = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return <div className="Nav">
    <h1>Rexshan E-Commes</h1>
    <ul>
      <li><Link to={"home"}>Home</Link></li>
      {user && <li><Link to={"product"}>Product</Link></li>}
      {user && <li><Link to={"cart"}>Cart</Link></li>}
      {!user ? (
        <>
          <li><Link to={"login"}>Login</Link></li>
          <li><Link to={"register"}>Register</Link></li>
        </>
      ) : (
        <li><button onClick={() => { logout(); navigate('/login'); }}>Logout</button></li>
      )}
    </ul>
    <main>
      <Outlet></Outlet>
    </main>
  </div>
}
export default Nav;