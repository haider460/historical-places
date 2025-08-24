import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  selectPlaceById,
  selectPlacesState,
  loadPlaces,
  toggleVisited,
  selectVisitedMap,
} from "../features/places/placesSlice";

export default function PlaceDetails() {
  const { id = "" } = useParams();
  const dispatch = useDispatch();
  const { status } = useSelector(selectPlacesState);
  const place = useSelector(selectPlaceById(id));
  const visited = useSelector(selectVisitedMap)[id];

  useEffect(() => {
    if (status === "idle") {
      dispatch(loadPlaces());
    }
  }, [status, dispatch]);

  if (!place) {
    if (status === "loading") return <div className="center">Loading…</div>;
    return (
      <div className="center">
        <p>Place not found.</p>
        <Link className="btn" to="/">
          Back to list
        </Link>
      </div>
    );
  }

  return (
    <div className="details">
      <img className="hero" src={place.image} alt={place.name} />
      <div className="details-body">
        <h1>{place.name}</h1>
        <p className="meta">
          <strong>{place.location}</strong> &middot;{" "}
          <span>{place.year > 0 ? place.year : `${-place.year} BCE`}</span>
        </p>
        <p>{place.description}</p>
        <div className="actions">
          <button
            className="btn"
            onClick={() => dispatch(toggleVisited(place.id))}
          >
            {visited ? "Unmark visited" : "Mark visited"}
          </button>
          <Link className="btn btn-secondary" to="/">
            Back to list
          </Link>
        </div>
      </div>
    </div>
  );
}
