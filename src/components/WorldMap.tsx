import { ComposableMap, Geographies, Geography } from "react-simple-maps";

const GEO_URL =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export default function WorldMap() {
  return (
    <ComposableMap projectionConfig={{ scale: 147 }}>
      <Geographies geography={GEO_URL}>
        {({ geographies }) =>
          geographies.map((geo) => (
            <Geography
              key={geo.rsmKey}
              geography={geo}
              style={{
                default: {
                  fill: "#2a2a3d",
                  stroke: "#444",
                  strokeWidth: 0.5,
                  outline: "none",
                },
                hover: {
                  fill: "#5b6dfa",
                  outline: "none",
                  cursor: "pointer",
                },
                pressed: {
                  fill: "#3b4cd4",
                  outline: "none",
                },
              }}
            />
          ))
        }
      </Geographies>
    </ComposableMap>
  );
}