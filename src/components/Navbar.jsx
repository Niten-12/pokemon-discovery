import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();
  const isCollectionPage = location.pathname === "/collection";
  const collection = JSON.parse(localStorage.getItem("myCollection")) || [];

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <h1>🔥 Pokemon Collection App</h1>
        <p>Discover, collect, and organize your favorite Pokemon!</p>
        <div className="tabs">
          <Link
            to="/"
            className={`tab-button ${!isCollectionPage ? "active" : ""}`}
          >
            Discover Pokemon
          </Link>
          <Link
            to="/collection"
            className={`tab-button ${isCollectionPage ? "active" : ""}`}
          >
            My Collection ({collection.length})
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
