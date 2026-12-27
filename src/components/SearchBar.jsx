
import { Search, X } from "lucide-react";

export default function SearchBar({ value, onSearch }) {
    return (
        <div className="search-bar">
            <button type="submit" aria-label="Search recipes">
                <Search aria-hidden="true" />
            </button>
            <input
                className="input"
                type="text"
                placeholder="Search recipes..."
                aria-label="Search recipes"
                value={value}
                onChange={(e) => onSearch(e.target.value)}
            />

            <button className="reset" type="button" onClick={() => onSearch('')} aria-label="Clear search">
                <X aria-hidden="true" />
            </button>
        </div>
    )
}