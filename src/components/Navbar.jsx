import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import SearchBar from "./SearchBar";

const linkClass = ({ isActive }) => (isActive ? 'link active' : 'link')

export default function Navbar() {
    const [query, setQuery] = useState('');
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const isHome = pathname === '/';

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const search = query.trim();
        if (!search) return;
        navigate(`/explorar?q=${encodeURIComponent(search)}`);
    };
    return (
        <nav className={`navbar ${isHome ? 'navbar-home' : ''} ${scrolled ? 'navbar-scrolled' : ''}`}>
            <Link to='/' className="brand">Recetario La Maxima</Link>
            <form action="" onSubmit={handleSubmit}>
                <SearchBar value={query} onSearch={setQuery} />
            </form>

            <ul className="nav-links">
                <NavLink
                    to='/'
                    end
                    className={linkClass}
                >
                    Inicio
                </NavLink>

                <NavLink
                    to='/explorar'
                    end
                    className={linkClass}
                >
                    Explorar
                </NavLink>

                <NavLink
                    to='/mis-recetas'
                    end
                    className={linkClass}
                >
                    Mis Recetas
                </NavLink>

                <NavLink
                    to='/favoritas'
                    end
                    className={linkClass}
                >
                    Favoritas
                </NavLink>
            </ul>
        </nav>
    )
}