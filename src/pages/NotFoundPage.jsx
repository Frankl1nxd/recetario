import { Link } from "react-router-dom";
import { House, SearchX } from "lucide-react";

export default function NotFoundPage() {
    return (
        <div className="not-found-page">
            <SearchX className="not-found-icon" size={56} aria-hidden="true" />
            <div className="error-code">404</div>
            <h1>Page not found</h1>
            <p>The page you're looking for doesn't exist or may have been moved</p>
            <Link to="/" className="btn-primary">
                <House size={16} aria-hidden="true" />
                Back to home
            </Link>

        </div>
    )
}