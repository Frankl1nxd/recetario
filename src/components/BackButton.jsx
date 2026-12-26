import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function BackButton() {
    const navigate = useNavigate()

    return(
        <button className="back-button" onClick={() => navigate(-1)}>
            <ArrowLeft size={16} aria-hidden="true" />
            Volver atrás
        </button>
    )
}