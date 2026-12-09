import { Link } from "react-router-dom";

export default function CategoryCard({ name, image }) {
    return (
        <Link to={`/explorar?category=${encodeURIComponent(name)}`} className="category-card">
            <img src={image} alt={name} />
            <h3>{name}</h3>
        </Link>
    )
}