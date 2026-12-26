
import { Search, X } from "lucide-react";

export default function SearchBar({ value, onSearch }) {
    return (
        <div className="search-bar">
            <button type="submit" aria-label="Buscar recetas">
                <Search aria-hidden="true" />
            </button>
            <input
                className="input"
                type="text"
                placeholder="Buscar recetas..."
                aria-label="Buscar recetas"
                value={value}
                onChange={(e) => onSearch(e.target.value)}
            />

            <button className="reset" type="button" onClick={() => onSearch('')} aria-label="Limpiar búsqueda">
                <X aria-hidden="true" />
            </button>
        </div>
    )
}