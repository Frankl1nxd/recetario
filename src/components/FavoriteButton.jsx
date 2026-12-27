import { Heart } from "lucide-react";

export default function FavoriteButton({isFavorite, onToggle}) {
    return (
        <button
            type="button"
            className={isFavorite ? 'favorite-btn active' : 'favorite-btn'} 
            onClick={onToggle} 
            aria-pressed={isFavorite}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
            <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
    )
}