import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found-section">
      <div className="not-found">
        <p className="not-found-code">404</p>
        <h1>Page not found.</h1>
        <p className="not-found-text">
          This route does not exist. The web-slingers checked every corner of
          the multiverse.
        </p>

        <Link to="/" className="primary-button">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
