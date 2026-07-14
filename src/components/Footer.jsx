import { Link } from "react-router-dom";
import { FaLinkedin, FaYoutube, FaGithub, FaFacebook } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Main */}
          <div>
            <h3>Main</h3>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h3>Technologies</h3>
            <ul>
              <li>.NET</li>
              <li>React</li>
              <li>SQL Server</li>
              <li>Azure</li>
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h3>Learn</h3>
            <ul>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
              <li>
                <Link to="/videos">Videos</Link>
              </li>
              <li>
                <Link to="/courses">Courses</Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3>Social</h3>
            <ul>
              <li>
                <a href="https://linkedin.com" className="social-link">
                  <FaLinkedin /> LinkedIn
                </a>
              </li>
              <li>
                <a href="https://youtube.com" className="social-link">
                  <FaYoutube /> YouTube
                </a>
              </li>
              <li>
                <a href="https://github.com" className="social-link">
                  <FaGithub /> GitHub
                </a>
              </li>
              <li>
                <a href="https://facebook.com" className="social-link">
                  <FaFacebook /> Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} CodeWithJyoti — Built with React, .NET,
          SQL Server & Azure.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
