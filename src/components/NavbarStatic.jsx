import { NavLink } from "react-router-dom";
import "./NavbarStatic.css";

export default function NavbarStatic() {
  return (
    <header className="navWrap">
      <div className="navInner">
        <div className="brand">Static Blog</div>

        <nav className="navLinks">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            Home
          </NavLink>

          <NavLink
            to="/posts"
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            Posts
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "link active" : "link")}
          >
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
