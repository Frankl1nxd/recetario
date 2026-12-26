import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { BookOpen, Compass, Heart, House } from "lucide-react";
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
            <Link to='/' className="brand"><img src="./public/img/img-mesa-global-logo.webp" alt="Mesa Global" /></Link>
            <form action="" onSubmit={handleSubmit}>
                <SearchBar value={query} onSearch={setQuery} />
            </form>

            <ul className="nav-links">
                <NavLink
                    to='/'
                    end
                    className={linkClass}
                >
                    <House size={16} aria-hidden="true" />
                    Inicio
                </NavLink>

                <NavLink
                    to='/explorar'
                    end
                    className={linkClass}
                >
                    <Compass size={16} aria-hidden="true" />
                    Explorar
                </NavLink>

                <NavLink
                    to='/mis-recetas'
                    end
                    className={linkClass}
                >
                    <BookOpen size={16} aria-hidden="true" />
                    Mis Recetas
                </NavLink>

                <NavLink
                    to='/favoritas'
                    end
                    className={linkClass}
                >
                    <Heart size={16} aria-hidden="true" />
                    Favoritas
                </NavLink>
            </ul>
        </nav>
    )
}