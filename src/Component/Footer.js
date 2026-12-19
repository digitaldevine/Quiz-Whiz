
import "./Footer.css";
import { Link, useNavigate } from "react-router-dom";

function Footer() {
  const navigate = useNavigate();

  // Smooth navigation to another page
  const handleNavigation = (path) => {
    navigate(path);

    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }, 100);
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>CodeQuiz</h2>

          <p>
            Learn Web Development, Python and Java
            through interactive quizzes and challenges.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="/" onClick={(e) => {
            e.preventDefault();
            handleNavigation("/");
          }}>Home</a>

          <a href="/quiz" onClick={(e) => {
            e.preventDefault();
            handleNavigation("/quiz");
          }}>Topics</a>

          <a href="/leaderboard" onClick={(e) => {
            e.preventDefault();
            handleNavigation("/leaderboard");
          }}>Leaderboard</a>

          <a href="/about" onClick={(e) => {
            e.preventDefault();
            handleNavigation("/about");
          }}>About</a>
        </div>

        <div className="footer-links">
          <h3>Topics</h3>

          <Link to="/quiz/php" onClick={() => window.scrollTo({top: 0, behavior: "smooth"})}>PHP</Link>
          <Link to="/quiz/cpp" onClick={() => window.scrollTo({top: 0, behavior: "smooth"})}>C++</Link>
          <Link to="/quiz/python" onClick={() => window.scrollTo({top: 0, behavior: "smooth"})}>Python</Link>
          <Link to="/quiz/ts" onClick={() => window.scrollTo({top: 0, behavior: "smooth"})}>TypeScript</Link>
          <Link to="/quiz/Java" onClick={() => window.scrollTo({top: 0, behavior: "smooth"})}>Java</Link>
        </div>

      </div>

      <div className="copyright">
        © 2026 CodeQuiz. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
