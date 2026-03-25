import { Link } from "react-router-dom";

function ErrorPage() {
  return (
    <div className="container">
      <h1 className="heading">Server Error</h1>
      <p className="text">Something went wrong. Please try again later.</p>
      <Link className="button" to="/">Go Home</Link>
    </div>
  );
}

export default ErrorPage;
