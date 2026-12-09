import { Link } from "react-router";
import Logo from "../logo/logo";

import "./NotFound.css";

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-header">
        <Logo />
      </div>

      <div className="not-found-container">
        <h1>404</h1>
        <h2>Page not found</h2>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="not-found-button">
          ← Back to products
        </Link>
      </div>
    </div>
  );
}
