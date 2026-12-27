import { useState } from "react";
import { useEffect } from "react";
import { Plus } from "lucide-react";

const emptyForm = { name: '', category: '', instructions: '', ingredients: '', image: '' }

const requiredFields = [
    { key: 'name', label: 'name' },
    { key: 'category', label: 'category' },
    { key: 'ingredients', label: 'ingredients' },
    { key: 'instructions', label: 'instructions' },
]

export default function RecipeForm({ onAddRecipe, categories = [] }) {
    const [form, setForm] = useState(emptyForm)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    // The success message disappears after 3 seconds.
    useEffect(() => {
        if (!success) return
        const timer = setTimeout(() => setSuccess(''), 3000)
        return () => clearTimeout(timer)
    }, [success])

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
        setError('') // Clear the error when the user makes a correction.
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setSuccess('')

        const missing = requiredFields.filter(({ key }) => !form[key].trim())
        if (missing.length > 0) {
            setError(`Missing: ${missing.map((f) => f.label).join(', ')}`)
            return
        }

        onAddRecipe({
            id: crypto.randomUUID(),
            ...form,
            ingredients: form.ingredients.split('\n').map((i) => i.trim()).filter(Boolean),
        })
        setForm(emptyForm)
        setError('')
        setSuccess('Recipe added successfully')
    }
    return (
        <form className="recipe-form" onSubmit={handleSubmit}>

            <div className="form-group">
                <label htmlFor="image">Image</label>
                <input  id="image" name="image" value={form.image} onChange={handleChange} placeholder="Recipe image URL" />
            </div>

            <div className="form-group">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Traditional carbonara" />
            </div>

            <div className="form-group">
                <label htmlFor="category">Category</label>
                <select id="category" name="category" value={form.category} onChange={handleChange}>
                    <option value="">Select a category</option>
                    {categories.map((name) => (
                        <option key={name} value={name}>{name}</option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="instructions">Instructions</label>
                <textarea id="instructions" name="instructions" value={form.instructions} onChange={handleChange} placeholder="Enter instructions..." />
            </div>

            <div className="form-group">
                <label htmlFor="ingredients">Ingredients</label>
                <textarea id="ingredients" name="ingredients" value={form.ingredients} onChange={handleChange} placeholder="Enter ingredients..." />
            </div>

            {error && <p className="form-error" role="alert">{error}</p>}
            {success && <p className="form-success" role="status">{success}</p>}

            <button className="btn-submit" type="submit">
                <Plus size={18} aria-hidden="true" />
                Add
            </button>
        </form>
    )
}