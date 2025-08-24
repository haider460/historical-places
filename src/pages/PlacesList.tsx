import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectPlacesState,
  selectAllPlaces,
  loadPlaces,
  hydrateVisited,
} from "../features/places/placesSlice";
import PlaceCard from "../components/PlaceCard";

export default function PlacesList() {
  const dispatch = useDispatch();
  const { status, error } = useSelector(selectPlacesState);
  const places = useSelector(selectAllPlaces);

  useEffect(() => {
    // Load visited from localStorage (optional)
    try {
      const raw = localStorage.getItem("visitedPlaces");
      if (raw) dispatch(hydrateVisited(JSON.parse(raw)));
    } catch {
      // Ignore
    }

    if (status === "idle") {
      dispatch(loadPlaces());
    }
  }, [dispatch, status]);

  if (status === "loading" && places?.length === 0) {
    return <div className="center">Loading places…</div>;
  }
  if (status === "failed") {
    return <div className="center error">Failed to load places: {error}</div>;
  }

  return (
    <div className="grid">
      {places?.map((p) => (
        <PlaceCard key={p.id} place={p} />
      ))}
    </div>
  );
}
