import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchBar from '../components/SearchBar'

export default function LandingPage() {
    const navigate = useNavigate()
    const [text, setText] = useState('')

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
        </div>
    )
}