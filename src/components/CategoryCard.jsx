import { Link } from "react-router-dom";

export default function CategoryCard({ name, image, grande }) {
    return (
        <Link to={`/explorar?category=${encodeURIComponent(name)}`} className={`category-card ${grande ? "grande" : ""}`}>
            <img src={image} alt={name} />
            <h3>{name}</h3>
        </Link>
    )
}