import React, { useState, useEffect } from "react";
import "./Home.css";

import DeckGL from "@deck.gl/react";
import { LineLayer, ArcLayer, ScatterplotLayer } from "@deck.gl/layers";
// import { StaticMap } from "react-map-gl";
import * as d3 from "d3-ease";

import { TripsLayer } from "@deck.gl/geo-layers";

import Map from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  ATTACK_TYPES,
  COUNTRIES,
  SEVERITIES,
  SEVERITY_COLOR,
} from "../../assets/assets";
import { randomPublicIPv4 } from "../../utils/IPServices";
import ReactCountryFlag from "react-country-flag";

const INITIAL_VIEW_STATE = {
  longitude: 0,
  latitude: 20,
  zoom: 1.2,
  pitch: 0,
  bearing: 0,
};

const ATTACK_DURATION = 4000; // 4 giây
const ATTACK_LIFETIME = 5000; // 5 giây trong table/state

const HomePg = () => {
  const [attacks, setAttacks] = useState([]);
  const [animationTime, setAnimationTime] = useState(0);

  // Tạo attack mới
  useEffect(() => {
    const interval = setInterval(() => {
      const src = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
      const tgt = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
      if (src !== tgt) {
        const now = Date.now();
        const severity =
          SEVERITIES[Math.floor(Math.random() * SEVERITIES.length)];
        const newAttack = {
          id: now,
          ip: randomPublicIPv4(),
          attackType:
            ATTACK_TYPES[Math.floor(Math.random() * ATTACK_TYPES.length)],
          srcCountry: src.name,
          targetCountry: tgt.name,
          srcCountryCode: src.code,
          targetCountryCode: tgt.code,
          severity,
          createdAt: now,
          endTime: now + ATTACK_DURATION, // dùng để remove arc
          tableEndTime: now + ATTACK_LIFETIME, // dùng để remove table row
          arcData: {
            waypoints: [
              { coordinates: src.coords, timestamp: 0 },
              { coordinates: tgt.coords, timestamp: ATTACK_DURATION },
            ],
            // color: [255, 0, 0],
            color: SEVERITY_COLOR[severity],
          },
        };

        setAttacks((prev) => [...prev, newAttack]);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Animation timer
  useEffect(() => {
    let start = Date.now();
    const animate = () => {
      setAnimationTime(Date.now() - start);
      requestAnimationFrame(animate);
    };
    animate();
  }, []);

  // Cleanup arc khi animation kết thúc
  useEffect(() => {
    const cleanup = setInterval(() => {
      const now = Date.now();
      setAttacks((prev) => prev.filter((a) => now < a.endTime));
    }, 500);
    return () => clearInterval(cleanup);
  }, []);

  // Dữ liệu table: giữ thêm 1 giây
  const tableAttacks = attacks.filter((a) => Date.now() < a.tableEndTime);

  // TripsLayer
  const tripsLayer = new TripsLayer({
    id: "trips-layer",
    data: attacks,
    getPath: (d) => d.arcData.waypoints.map((p) => p.coordinates),
    getTimestamps: (d) => d.arcData.waypoints.map((p) => p.timestamp),
    getColor: (d) => d.arcData.color,
    opacity: 0.8,
    widthMinPixels: 2,
    trailLength: ATTACK_DURATION,
    currentTime: animationTime % ATTACK_DURATION,
  });

  // Scatterplot (các quốc gia)
  const scatterLayer = new ScatterplotLayer({
    id: "scatter-layer",
    data: COUNTRIES,
    getPosition: (d) => d.coords,
    getFillColor: [0, 200, 255],
    getRadius: 50000,
  });

  return (
    <div className="home-2d">
      <DeckGL
        initialViewState={INITIAL_VIEW_STATE}
        controller={true}
        layers={[tripsLayer, scatterLayer]}
      >
        <Map mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json" />
      </DeckGL>

      {/* Table overlay */}
      <div className="overlay-table-2d">
        <h3>LIVE ATTACKS</h3>
        <table>
          <thead>
            <tr>
              <th>IP</th>
              <th>Attack Type</th>
              <th>Source Country</th>
              <th>Target Country</th>
              <th>Severity</th>
            </tr>
          </thead>
          <tbody>
            {tableAttacks.map((a) => (
              <tr key={a.id}>
                <td>{a.ip}</td>
                <td>{a.attackType}</td>
                <td>
                  <ReactCountryFlag
                    className="country-flag"
                    countryCode={a.srcCountryCode}
                    svg
                  />
                  {a.srcCountry}
                </td>
                <td>
                  <ReactCountryFlag
                    className="country-flag"
                    countryCode={a.targetCountryCode}
                    svg
                  />
                  {a.targetCountry}
                </td>
                <td>{a.severity}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="table-2d-mobile">
          {tableAttacks.slice(0, 2).map((a) => (
            <div className="attack-item" key={a.id}>
              <div className="attack-type">
                <span>{a.attackType + ", "}</span>
                <span>{a.severity}</span>
              </div>
              <div className="attack-info">
                <span>{a.ip + ", "}</span>
                <span>
                  <ReactCountryFlag
                    className="country-flag"
                    countryCode={a.srcCountryCode}
                    svg
                  />
                  {a.srcCountry} {" -> "}{" "}
                  <ReactCountryFlag
                    className="country-flag"
                    countryCode={a.targetCountryCode}
                    svg
                  />
                  {a.targetCountry}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePg;
