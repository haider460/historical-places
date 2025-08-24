import { ofType, combineEpics, type Epic } from "redux-observable";
import { from, of } from "rxjs";
import { catchError, map, switchMap } from "rxjs/operators";
import { placesApi } from "../api/placesApi";
import {
  loadPlaces,
  loadPlacesSuccess,
  loadPlacesFailure,
} from "../features/places/placesSlice";

export const loadPlacesEpic: Epic = (action$) =>
  action$.pipe(
    ofType(loadPlaces.type),
    switchMap(() =>
      from(placesApi.fetchAll()).pipe(
        map((data) => loadPlacesSuccess(data)),
        catchError((err) => of(loadPlacesFailure(String(err?.message ?? err))))
      )
    )
  );

export const rootEpic = combineEpics(loadPlacesEpic);
