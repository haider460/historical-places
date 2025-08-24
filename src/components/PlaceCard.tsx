import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  toggleVisited,
  selectVisitedMap,
} from "../features/places/placesSlice";
import type { Place } from "../types/types";
import "./styles/PlaceCard.css";

export default function PlaceCard({ place }: { place: Place }) {
  const visitedMap = useSelector(selectVisitedMap);
  const dispatch = useDispatch();
  const visited = !!visitedMap[place.id];

  return (
    <article className="card">
      <Link
        to={`/place/${place.id}`}
        className="thumb"
        aria-label={`Open ${place.name}`}
      >
        <img src={place.image} alt={place.name} loading="lazy" />
      </Link>

      <div className="body">
        <div className="header">
          <h3 className="title">
            <Link to={`/place/${place.id}`}>{place.name}</Link>
          </h3>
          {visited && <span className="badge">Visited</span>}
        </div>

        <p className="meta">
          <span>{place.location}</span> &middot;{" "}
          <span>{place.year > 0 ? place.year : `${-place.year} BCE`}</span>
        </p>

        <p className="desc">{place.description}</p>

        <div className="actions">
          <button
            className="btn"
            onClick={() => dispatch(toggleVisited(place.id))}
          >
            {visited ? "Unmark visited" : "Mark visited"}
          </button>
          <Link className="btn btn-secondary" to={`/place/${place.id}`}>
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
