import '../styles/navbar.css'

// eslint-disable-next-line no-unused-vars
function Navbar({ location, cartCount, onSearch }) {
  return (
    <header className="navbar">
      <div className="left">
        <div className="logo"><span>Swix</span></div>
        <div className="location">Delivering to <button>{location} ▾</button></div>
      </div>

      <div className="search">
        <input placeholder="Search for products..." />
        <button>Search</button>
      </div>

      <div className="right">
        <button className="profile" aria-label="Profile">👤 Profile</button>
        <button className="cart" aria-label="Cart">
          🛒 Cart <span className="badge">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;