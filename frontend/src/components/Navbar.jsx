import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        BorrowBox
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/listings">Explore</Link>
        {isAuthenticated && <Link to="/my-listings">My Listings</Link>}
        {isAuthenticated && <Link to="/requests">Requests</Link>}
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