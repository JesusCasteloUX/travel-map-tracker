import { useState } from "react";
import WorldMap from "./components/WorldMap";
import CountryModal from "./components/CountryModal";
import type { Trip } from "./types/trip";
import "./App.css";

function App() {
  const [trips, setTrips] = useState<Record<string, Trip>>({});
  const [selectedCountry, setSelectedCountry] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const handleCountryClick = (countryId: string, countryName: string) => {
    setSelectedCountry({ id: countryId, name: countryName });
  };

  const handleSaveTrip = (trip: Trip) => {
    setTrips((prev) => ({ ...prev, [trip.countryCode]: trip }));
  };

  const visitedCountries = new Set(Object.keys(trips));

  return (
    <div className="app-container">
      <h1>Mi Mapa de Viajes</h1>
      <p className="visited-count">Países visitados: {visitedCountries.size}</p>

      <WorldMap
        onCountryClick={handleCountryClick}
        visitedCountries={visitedCountries}
      />

      {selectedCountry && (
        <CountryModal
          countryId={selectedCountry.id}
          countryName={selectedCountry.name}
          existingTrip={trips[selectedCountry.id] || null}
          onClose={() => setSelectedCountry(null)}
          onSave={handleSaveTrip}
        />
      )}
    </div>
  );
}

export default App;