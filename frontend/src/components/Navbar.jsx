import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        BorrowBox
      </Link>

      <div className="nav-links">
        <NavLink to="/" end className={navClass}>Home</NavLink>
        <NavLink to="/listings" className={navClass}>Explore</NavLink>

        {isAuthenticated && (
          <NavLink to="/my-listings" className={navClass}>
            My Listings
          </NavLink>
        )}

        {isAuthenticated && (
          <NavLink to="/requests" className={navClass}>
            Requests
          </NavLink>
        )}

        {isAuthenticated ? (
          <>
            <Link to="/create-listing" className="nav-register">
              + List an Item
            </Link>
            <span className="nav-user">
              Hi, {user?.fullName}
            </span>
            <button onClick={handleLogout} className="nav-button">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="nav-register">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
