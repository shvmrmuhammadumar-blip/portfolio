(function initializeEarthLayerSources(root) {
  const sources = {
    oil_gas: {
      color: "#b65c3b",
      selectors: ['nwr["man_made"="petroleum_well"]', 'nwr["man_made"="oil_well"]', 'nwr["industrial"~"oil|gas"]'],
    },
    forests: {
      color: "#55784e",
      selectors: ['nwr["landuse"="forest"]', 'nwr["natural"="wood"]'],
    },
    water: {
      color: "#36839a",
      selectors: ['nwr["natural"="water"]', 'nwr["waterway"~"river|stream|canal"]'],
    },
    infrastructure: {
      color: "#77746a",
      selectors: ['nwr["railway"="station"]', 'nwr["aeroway"="aerodrome"]', 'nwr["harbour"="yes"]', 'nwr["man_made"="bridge"]'],
    },
    renewables: {
      color: "#c28a32",
      selectors: ['nwr["power"="plant"]["plant:source"~"solar|wind"]', 'nwr["power"="generator"]["generator:source"~"solar|wind"]'],
    },
    air_quality: {
      color: "#6d7691",
      selectors: ['nwr["man_made"="monitoring_station"]["monitoring:air_quality"="yes"]', 'nwr["monitoring_station"="air_quality"]'],
    },
    protected_areas: {
      color: "#63805a",
      selectors: ['nwr["boundary"="protected_area"]', 'nwr["leisure"="nature_reserve"]'],
    },
    minerals: {
      color: "#8b6f57",
      selectors: ['nwr["landuse"="quarry"]', 'nwr["man_made"="mineshaft"]', 'nwr["industrial"="mine"]'],
    },
  };

  if (typeof module !== "undefined" && module.exports) module.exports = sources;
  if (root) root.NEFT_EARTH_LAYER_SOURCES = sources;
})(typeof window === "undefined" ? globalThis : window);
