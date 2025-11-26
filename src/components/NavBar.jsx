import { NavLink, Outlet } from "react-router-dom";

function NavBar({ isAuthenticated, onLogout }) {
  return (
    <>
      <nav className="navbar navbar-light bg-light shadow-sm px-4">
        <div className="container-fluid d-flex align-items-center">
          <NavLink className="navbar-brand me-4" to="/">
            <img
              src="/champions.jpg"
              alt="logo"
              width="80"
              height="40"
            />
          </NavLink>
          <ul className="navbar-nav d-flex flex-row gap-4 me-auto">
            <li className="nav-item">
              <NavLink className="nav-link fw-semibold" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-semibold" to="/list">
                List Champions
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-semibold" to="/add">
                Add Champion
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-semibold" to="/contact">
                Contact
              </NavLink>
            </li>

          </ul>
          <form className="d-flex me-3">
            <input className="form-control me-2" type="search" placeholder="Search" />
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form>
          {isAuthenticated ? (
            <button className="btn btn-outline-danger" onClick={onLogout}>
              Logout
            </button>
          ) : (
            <NavLink className="btn btn-outline-primary" to="/login">
              Login
            </NavLink>
          )}

        </div>
      </nav>

      <Outlet />
    </>
  );
}

export default NavBar;
