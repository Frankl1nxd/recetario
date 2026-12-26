import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import RecipeList from "../components/RecipeList"
import CategoryFilter from "../components/CategoryFilter"
import useFetch from "../hooks/useFetch"
import useDebounce from "../hooks/useDebounce"
import usePagination from "../hooks/usePagination"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function ExplorePage() {

    const [searchParams, setSearchParams] = useSearchParams()
    const [query, setQuery] = useState(searchParams.get('q') ?? '')
    const select = searchParams.get('category') ?? 'Beef'

    const debouncedQuery = useDebounce(query, 500)

    const urlCategorias = 'https://www.themealdb.com/api/json/v1/1/categories.php'
    const { data: categoryData, loading: categoryLoading, error: categoryError } = useFetch(urlCategorias)
    const categoryNames = categoryData?.categories.map((c) => c.strCategory) ?? []

    const urlRecetas = debouncedQuery
        ? `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(debouncedQuery)}` // encodeURIComponent por si hay espacios o caracteres
        : `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(select)}`
    const { data: recipeData, loading: recetaLoading, error: recetaError } = useFetch(urlRecetas)
    const meals = recipeData?.meals ?? []

    const { currentItems, page, totalPages, next, prev, setPage } = usePagination(meals, 12)

    useEffect(() => {
        setQuery(searchParams.get('q') ?? '')
    }, [searchParams])

    useEffect(() => {
        setPage(1)
    }, [debouncedQuery, select])

    //limpia el buscador cuando cambio de categoria 
    const handleSelectCategory = (category) => {
        setQuery('')
        setSearchParams({ category })
    }

    return (
        <div className="explore-page">

            <h1 className="explore-title">Explorar recetas</h1>

            {categoryError && <p>Error: {categoryError}</p>}
            {!categoryLoading && !categoryError && (
                <CategoryFilter categories={categoryNames} selected={select} onSelect={handleSelectCategory} />
            )}

            {recetaLoading && <p className="loading-spinner"></p>}
            {recetaError && <p className="status-message error">Error: {recetaError}</p>}
            {!recetaLoading && !recetaError && meals.length === 0 && <p className="status-message">Sin resultados</p>}
            {!recetaLoading && !recetaError && meals.length > 0 && <RecipeList recetas={currentItems} />}
            {totalPages > 1 && (
                <div className="pagination">
                    <button onClick={prev} disabled={page === 1}>
                        <ChevronLeft size={16} aria-hidden="true" />
                        Anterior
                    </button>
                    <span className="page-info">{ page } / { totalPages }</span>
                    <button onClick={next} disabled={page === totalPages}>
                        Siguiente
                        <ChevronRight size={16} aria-hidden="true" />
                    </button>
                </div>
            )}

        </div>
    )
}