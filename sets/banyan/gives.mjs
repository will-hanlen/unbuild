// What the village on a hill of four storeys gives, and for how many people: node sets/banyan/gives.mjs
// By hand, from the areas in the drawing (village.js). Assumed: a mild, rather wet climate. Every assumption is a line below, so it can be changed
import { GRID, SHAPES } from './form.js'; import { uses } from './village.js';
const BAY = (GRID / 1000) ** 2, n = {}; for (const u of uses(SHAPES.four.high)) n[u] = (n[u] ?? 0) + 1;
const A = { floor: 35, // m2 of floor for one person, all rooms counted, shared ones too
  rain: 0.8, runs: 0.5, water: 50, // m of rain a year; part that runs off terraces with soil; liters a person a day, with dry toilets
  sun: 1.5, panel: 0.2, year: 1000, power: 1.5, winter: 0.25, // m2 of a panel; kW from a m2; kWh a year from a kW; kWh a person a day, no heating; a winter day against a mean day
  bed: 3, greens: 150, // kg of vegetables from a m2 a year (gardens in cities: mostly 1 to 6); kg a person a year
  diet: 1300, // m2 of fields that feed one person: the lowest of ten diets in Peters 2016, with milk, without meat
  plate: 9.35, lasts: 40, forest: 2000 }; // kg; years; kg of usable dry wood from a hectare a year, about 4 m3
const rooms = SHAPES.four.high.slice(1).reduce((s, r, i) => s + r.slice(1).reduce((t, v, j) => t + Math.min(v, SHAPES.four.high[i][j + 1], r[j], SHAPES.four.high[i][j]), 0), 0), roof = Object.values(n).reduce((a, b) => a + b), people = rooms * BAY / A.floor, beds = (n.beds * 6 + n.berries * 4 + n.glass * 4.2), panels = n.sun * 6 * A.sun, kwh = panels * A.panel * A.year;
const row = (w, v, f) => console.log(w.padEnd(34), v.padEnd(34), 'for', Math.round(f), 'people');
console.log(n, 'rooms', rooms, 'people who live there', Math.round(people));
row('Rain', `${Math.round(roof * BAY * A.rain * A.runs)} m3 a year`, roof * BAY * A.rain * A.runs * 1000 / 365 / A.water);
row('Power, mean', `${panels} m2, ${Math.round(kwh / 1000)} MWh a year`, kwh / 365 / A.power); row('Power, a winter day', '', A.winter * kwh / 365 / A.power);
row('Vegetables from the terraces', `${Math.round(beds)} m2 of beds`, beds * A.bed / A.greens);
row('The same, beds on every terrace without panels', '', (roof - n.sun) * 10 * A.bed / A.greens);
console.log('All food needs', (people * A.diet / 1e4).toFixed(1), 'hectares of ground'); 
console.log('Wood for worn plates needs', (10400 * A.plate / A.lasts / A.forest).toFixed(1), 'hectares of wood');
