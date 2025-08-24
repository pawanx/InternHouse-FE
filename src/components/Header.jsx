import { NavLink } from "react-router-dom";
const Header = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-primary">
        <div className="container-fluid ">
          <NavLink className="navbar-brand text-white" to="/">
            Intern House
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav">
              <NavLink className="nav-link text-white" to="/">
                Job Posting
              </NavLink>
              <NavLink className="nav-link text-white" to="/post-job">
                Post a Job
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};
export default Header;
