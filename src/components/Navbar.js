import { Link } from "react-scroll";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav>
      <div className="nav-container">
        <div className="logo">N.H.R</div>
        <ul>
          <li><Link to="hero" smooth={true} spy={true}>Home</Link></li>
          <li><Link to="about" smooth={true} spy={true}>About</Link></li>
          <li><Link to="skills" smooth={true} spy={true}>Skills</Link></li>
          <li><Link to="projects" smooth={true} spy={true}>Projects</Link></li>
          <li><Link to="contact" smooth={true} spy={true}>Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
