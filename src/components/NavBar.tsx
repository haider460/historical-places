import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectAllPlaces } from "../features/places/placesSlice";
import "./styles/NavBar.css";

export default function NavBar() {
  const places = useSelector(selectAllPlaces);
  const navigate = useNavigate();
  const location = useLocation();

  const onSurprise = () => {
    if (!places.length) return;
    const idx = Math.floor(Math.random() * places.length);
    const p = places[idx];
    if (location.pathname === `/place/${p.id}` && places.length > 1) {
      return onSurprise();
    }
    navigate(`/place/${p.id}`);
  };

  return (
    <header className="nav">
      <Link to="/" className="brand">
        Historical Places
      </Link>
      <nav className="nav-actions">
        <button
          className="btn"
          onClick={onSurprise}
          aria-label="Suggest a random place"
        >
          🎲 Surprise me
        </button>
      </nav>
    </header>
  );
}
