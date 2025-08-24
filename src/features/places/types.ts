import type { Place, Status } from "../../types/types";

export interface PlacesState {
  items: Place[];
  visited: Record<string, boolean>;
  status: Status;
  error?: string;
}
