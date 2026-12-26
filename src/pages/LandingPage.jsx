
import {  Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import CategoryCard from '../components/CategoryCard'
import FeatureRecipe from '../components/FeatureRecipe'
import { Plus } from 'lucide-react'

const urlRandom = 'https://www.themealdb.com/api/json/v1/1/random.php'

export default function LandingPage() {

    const urlCategorias = 'https://www.themealdb.com/api/json/v1/1/categories.php'
    const { data: categoryData, loading: categoryLoading, error: categoryError } = useFetch(urlCategorias)
    const categories = categoryData?.categories ?? []


    const { data: randomData, loading: randomLoading, error: randomError } = useFetch(urlRandom)
    const featured = randomData?.meals?.[0] ?? null


    return (
        <div>
            <div>
                <section className="hero">
                    <div className="hero-content">
                        <h1 className="hero-title">Recetario</h1>
                        <p className="hero-subtitle">Encuentra, guarda y crea tus recetas favoritas</p>

                    </div>

                    <div className="featured-section">
                        {randomLoading && <p className="featured-status">Buscando una sorpresa...</p>}
                        {randomError && <p className="featured-status">Error: {randomError}</p>}
                        {!randomLoading && !randomError && featured && <FeatureRecipe recipe={featured} />}
                    </div>
                </section>
            </div>  


            <section>
                <h2 className='categories-title'>Categories</h2>
                {categoryLoading && <p>Loading categories...</p>}
                {categoryError && <p>Error: {categoryError}</p>}
                {!categoryLoading && !categoryError && (
                    <div className="genre-grid">
                        {categories.slice(0, 5).map((c, index) => (
                            <CategoryCard key={c.idCategory} name={c.strCategory} image={c.strCategoryThumb} grande={index === 0} />
                        ))}
                    </div>
                )}
            </section>

            <section className="cta">
                <h2>¿Tienes tu propia receta?</h2>
                <p>Crea la tuya y guárdala en tu perfil.</p>
                <Link to="/mis-recetas" className="cta-button">
                    <Plus size={18} aria-hidden="true" />
                    Crear receta
                </Link>
            </section>
        </div>

    )
}