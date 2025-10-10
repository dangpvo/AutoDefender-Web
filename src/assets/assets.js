import logo from "./logo-auto-defender.png";
import logo_2 from "./logo-brand.png";
import notfound from "./404-2.png";
import carModel from "./car_model_2-removebg-preview.png";
import updateStatus from "./icons8-update-100.png";
import blockedAccess_1 from "./icons8-spyware-100.png";
import blockedAccess_2 from "./icons8-security-block-100.png";
import unauthorize from "./icons8-unauthorized-100.png";

export const ASSETS = {
  logo,
  logo_2,
  notfound,
  carModel,
  updateStatus,
  blockedAccess_1,
  blockedAccess_2,
  unauthorize,
};

export const ATTACK_TYPES = [
  "DDoS",
  "SQL Injection",
  "Phishing",
  "Brute Force",
  "Malware",
  "XSS",
];

export const SEVERITIES = ["Low", "Medium", "High", "Critical"];

export const SEVERITY_COLOR = {
  Low: [0, 255, 0], //green
  Medium: [255, 255, 0], //yellow
  High: [255, 128, 0], //orange
  Critical: [255, 0, 0], //red
};

export const COUNTRIES = [
  { name: "United States", coords: [-95, 37], code: "US" },
  { name: "China", coords: [104, 35], code: "CN" },
  { name: "Spain", coords: [-3.7, 40.4], code: "ES" },
  { name: "Brazil", coords: [-51.9, -14.2], code: "BR" },
  { name: "Germany", coords: [10.5, 51.2], code: "DE" },
  { name: "France", coords: [2.2, 46.2], code: "FR" },
  { name: "United Kingdom", coords: [-1.5, 54.0], code: "GB" },
  { name: "Russia", coords: [105, 61], code: "RU" },
  { name: "India", coords: [78.9, 21.0], code: "IN" },
  { name: "Japan", coords: [138, 37], code: "JP" },
  { name: "South Korea", coords: [127.8, 36.5], code: "KR" },
  { name: "Australia", coords: [133.8, -25.3], code: "AU" },
  { name: "Canada", coords: [-106.3, 56.1], code: "CA" },
  { name: "Mexico", coords: [-102.6, 23.6], code: "MX" },
  { name: "Argentina", coords: [-63.6, -38.4], code: "AR" },
  { name: "Italy", coords: [12.6, 42.8], code: "IT" },
  { name: "Turkey", coords: [35.2, 39.0], code: "TR" },
  { name: "South Africa", coords: [22.9, -30.6], code: "ZA" },
  { name: "Egypt", coords: [30.8, 26.8], code: "EG" },
  { name: "Saudi Arabia", coords: [45.1, 23.9], code: "SA" },
  { name: "Indonesia", coords: [113, -0.8], code: "ID" },
  { name: "Vietnam", coords: [108.3, 14.0], code: "VN" },
  { name: "Thailand", coords: [100.9, 15.8], code: "TH" },
  { name: "Pakistan", coords: [69.3, 30.4], code: "PK" },
  { name: "Nigeria", coords: [8.7, 9.1], code: "NG" },
  { name: "Ukraine", coords: [31.2, 48.4], code: "UA" },
  { name: "Poland", coords: [19.1, 52.1], code: "PL" },
  { name: "Sweden", coords: [18.6, 60.1], code: "SE" },
  { name: "Norway", coords: [8.5, 60.5], code: "NO" },
  { name: "Chile", coords: [-71.5, -35.7], code: "CL" },
];

export const FLEETS = [
  // Honda fleets
  { id: 1, name: "Honda CR-V", brand: "Honda" },
  { id: 2, name: "Honda Civic", brand: "Honda" },
  { id: 3, name: "Honda Accord", brand: "Honda" },
  { id: 4, name: "Honda HR-V", brand: "Honda" },

  // Volkswagen fleets
  { id: 5, name: "VW ID.4", brand: "VW" },
  { id: 6, name: "VW Golf", brand: "VW" },
  { id: 7, name: "VW Tiguan", brand: "VW" },
  { id: 8, name: "VW Atlas", brand: "VW" },
];
