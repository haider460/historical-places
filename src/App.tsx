import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import PlacesList from "./pages/PlacesList";
import PlaceDetails from "./pages/PlaceDetails";
import NotFound from "./pages/NotFound";
import "./styles/styles.css";

export default function App() {
  return (
    <>
      <NavBar />
      <main className="container">
        <Routes>
          <Route path="/" element={<PlacesList />} />
          <Route path="/place/:id" element={<PlaceDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
