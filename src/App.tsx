import { useState, useEffect } from "react";
import WorldMap from "./components/WorldMap";
import CountryModal from "./components/CountryModal";
import { supabase } from "./lib/supabase";
import type { Trip } from "./types/trip";
import "./App.css";

// Tipo que coincide con las columnas de la tabla en Supabase (snake_case)
interface TripRow {
  id: string;
  country_code: string;
  country_name: string;
  visit_date: string | null;
  notes: string | null;
  photos: string[];
}

function rowToTrip(row: TripRow): Trip {
  return {
    id: row.id,
    countryCode: row.country_code,
    countryName: row.country_name,
    visitDate: row.visit_date || "",
    notes: row.notes || "",
    photos: row.photos || [],
  };
}

function App() {
  const [trips, setTrips] = useState<Record<string, Trip>>({});
  const [loading, setLoading] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState<{
    id: string;
    name: string;
  } | null>(null);

  // Carga los viajes existentes al abrir la app
  useEffect(() => {
    const fetchTrips = async () => {
      const { data, error } = await supabase.from("trips").select("*");

      if (error) {
        console.error("Error cargando viajes:", error);
      } else if (data) {
        const tripsMap: Record<string, Trip> = {};
        data.forEach((row: TripRow) => {
          tripsMap[row.country_code] = rowToTrip(row);
        });
        setTrips(tripsMap);
      }
      setLoading(false);
    };

    fetchTrips();
  }, []);

  const handleCountryClick = (countryId: string, countryName: string) => {
    setSelectedCountry({ id: countryId, name: countryName });
  };

  const handleSaveTrip = async (trip: Trip) => {
    const existing = trips[trip.countryCode];

    if (existing) {
      // Actualiza un viaje existente
      const { error } = await supabase
        .from("trips")
        .update({
          visit_date: trip.visitDate || null,
          notes: trip.notes,
          photos: trip.photos,
        })
        .eq("id", existing.id);

      if (error) {
        console.error("Error actualizando viaje:", error);
        return;
      }
    } else {
      // Inserta un viaje nuevo
      const { data, error } = await supabase
        .from("trips")
        .insert({
          country_code: trip.countryCode,
          country_name: trip.countryName,
          visit_date: trip.visitDate || null,
          notes: trip.notes,
          photos: trip.photos,
        })
        .select()
        .single();

      if (error) {
        console.error("Error guardando viaje:", error);
        return;
      }
      trip.id = data.id;
    }

    setTrips((prev) => ({ ...prev, [trip.countryCode]: trip }));
  };

  const visitedCountries = new Set(Object.keys(trips));

  if (loading) {
    return (
      <div className="app-container">
        <p>Cargando tus viajes...</p>
      </div>
    );
  }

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