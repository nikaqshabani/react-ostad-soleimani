import "./Navbar.css";

const Navbar = () => {
  const nav = {
    logo: "My Website",
    home: "Home",
    about: "About",
    contact: "Contact"
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <a className="navbar-brand" href="#home">
          {nav.logo}
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#myNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="myNavbar">
          <div className="navbar-nav ms-auto">
            <a className="nav-link" href="#home">
              {nav.home}
            </a>

            <a className="nav-link" href="#about">
              {nav.about}
            </a>

            <a className="nav-link" href="#contact">
              {nav.contact}
            </a>
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;