export interface Place {
  id: string;
  name: string;
  image: string;
  description: string;
  location: string;
  year: number;
}

export type Status = "idle" | "loading" | "succeeded" | "failed";
