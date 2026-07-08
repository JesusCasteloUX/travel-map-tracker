import { useState } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

const GEO_URL =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

interface WorldMapProps {
  onCountryClick: (countryId: string, countryName: string) => void;
  visitedCountries: Set<string>;
}

export default function WorldMap({
  onCountryClick,
  visitedCountries,
}: WorldMapProps) {
  return (
    <ComposableMap projectionConfig={{ scale: 147 }}>
      <Geographies geography={GEO_URL}>
        {({ geographies }) =>
          geographies.map((geo) => {
            const isVisited = visitedCountries.has(geo.id);
            return (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                onClick={() => onCountryClick(geo.id, geo.properties.name)}
                style={{
                  default: {
                    fill: isVisited ? "#4ade80" : "#2a2a3d",
                    stroke: "#444",
                    strokeWidth: 0.5,
                    outline: "none",
                    transition: "fill 0.2s",
                  },
                  hover: {
                    fill: isVisited ? "#22c55e" : "#5b6dfa",
                    outline: "none",
                    cursor: "pointer",
                  },
                  pressed: {
                    fill: "#3b4cd4",
                    outline: "none",
                  },
                }}
              />
            );
          })
        }
      </Geographies>
    </ComposableMap>
  );
}