import { Link } from "react-router-dom";
import { House, SearchX } from "lucide-react";

export default function NotFoundPage() {
    return (
        <div className="not-found-page">
            <SearchX className="not-found-icon" size={56} aria-hidden="true" />
            <div className="error-code">404</div>
            <h1>Pagina no encontrada</h1>
            <p>La pagina que busca no existe o fue movida</p>
            <Link to="/" className="btn-primary">
                <House size={16} aria-hidden="true" />
                Volver al inicio
            </Link>

        </div>
    )
}