"use strict";
// Shared by the terminal and the offline cache. One entry per flight;
// zone ids and flight ids also identify existing saves and must stay stable.
// Add only destinations with a working arrival scene to the departures board.
const flightBoard = [
  {
    id: "sun",
    country: "Soløen",
    airport: "Palmebugten",
    flag: "🌴",
    flight: "RB 101",
    gate: "A1",
    arrival: "island",
    zones: ["island", "hotel"],
    scripts: ["ocean.js", "regatta.js", "speedboat.js", "island.js"],
  },
  {
    id: "snow",
    country: "Snefjeld",
    airport: "Fyrredalen",
    flag: "⛷️",
    flight: "RB 202",
    gate: "A2",
    arrival: "chalet",
    zones: ["chalet", "slopes"],
    scripts: ["ski.js", "alpine.js", "mountain.js", "carve.js", "snefjeld.js"],
  },
];
