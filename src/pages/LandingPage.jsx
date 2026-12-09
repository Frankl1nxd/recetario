import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import useFetch from '../hooks/useFetch'
import CategoryCard from '../components/CategoryCard'
import FeatureRecipe from '../components/FeatureRecipe'

const urlRandom = 'https://www.themealdb.com/api/json/v1/1/random.php'

export default function LandingPage() {
    const navigate = useNavigate()
    const [text, setText] = useState('')

    const urlCategorias = 'https://www.themealdb.com/api/json/v1/1/categories.php'
    const { data: categoryData, loading: categoryLoading, error: categoryError } = useFetch(urlCategorias)
    const categories = categoryData?.categories ?? []


    const { data: randomData, loading: randomLoading, error: randomError } = useFetch(urlRandom)
    const featured = randomData?.meals?.[0] ?? null

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!text.trim()) return
        navigate(`/explorar?q=${encodeURIComponent(text.trim())}`)
    }

    return (
        <div>
            <section className="hero">
                <h1>Recetario</h1>
                <p>Encuentra, guarda y crea tus recetas favoritas</p>

                <form onSubmit={handleSubmit}>
                    <SearchBar value={text} onSearch={setText} />
                    <button type="submit">Buscar</button>
                </form>
            </section>

            <section>
                {randomLoading && <p>Buscando una sorpresa...</p>}
                {randomError && <p>Error: {randomError}</p>}
                {!randomLoading && !randomError && featured && <FeatureRecipe recipe={featured} />}
            </section>

            <section>
                <h2>Categories</h2>
                {categoryLoading && <p>Loading categories...</p>}
                {categoryError && <p>Error: {categoryError}</p>}
                {!categoryLoading && !categoryError && (
                    <div className="genre-grid">
                        {categories.slice(0, 4).map((c) => (
                            <CategoryCard key={c.idCategory} name={c.strCategory} image={c.strCategoryThumb} />
                        ))}
                    </div>
                )}
            </section>
        </div>

    )
}