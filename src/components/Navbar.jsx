function Navbar() {

  return (

    <header className="navbar">

      <div className="logo-box">

        <div className="logo-circle">
          ✓
        </div>

        <div className="logo-text">
          <h2>TaskFlow</h2>
          <p>Smart productivity app</p>
        </div>

      </div>

      <button className="nav-btn">
        Login
      </button>

    </header>
  );
}

export default Navbar;