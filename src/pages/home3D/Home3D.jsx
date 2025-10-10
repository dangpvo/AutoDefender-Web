import React, { useRef, useEffect, useState } from "react";
import Globe from "react-globe.gl";
import "./Home3D.css";
import { ATTACK_TYPES, COUNTRIES, SEVERITIES } from "../../assets/assets";
import { randomPublicIPv4 } from "../../utils/IPServices";
import ReactCountryFlag from "react-country-flag";

const Home3D = () => {
  const globeEl = useRef();
  const [arcsData, setArcsData] = useState([]);
  const [tableData, setTableData] = useState([]);

  useEffect(() => {
    // Auto rotate globe
    globeEl.current.controls().autoRotate = true;
    globeEl.current.controls().autoRotateSpeed = 0.8;

    // Add new attack arc every second
    const interval = setInterval(() => {
      const src = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
      const tgt = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];

      if (src !== tgt) {
        const newArc = {
          // Reverse coords of src and tgt from origin list because origin list is for 2D [lng, lat], 3D [lat, lng]
          startLat: src.coords[1],
          startLng: src.coords[0],
          endLat: tgt.coords[1],
          endLng: tgt.coords[0],
          color: ["orange", "red"],
        };

        const newRow = {
          ip: randomPublicIPv4(),
          attackType:
            ATTACK_TYPES[Math.floor(Math.random() * ATTACK_TYPES.length)],
          srcCountry: src.name,
          tgtCountry: tgt.name,
          srcCountryCode: src.code,
          targetCountryCode: tgt.code,
          severity: SEVERITIES[Math.floor(Math.random() * SEVERITIES.length)],
        };

        setArcsData((prev) => [...prev.slice(-15), newArc]);
        setTableData((prev) => [newRow, ...prev].slice(0, 5)); // max 5 rows
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-3d">
      <Globe
        ref={globeEl}
        arcsData={arcsData}
        arcColor={"color"}
        arcDashLength={0.3}
        arcDashGap={2}
        arcDashAnimateTime={3000}
        arcStroke={1}
        backgroundColor="#000011"
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
        atmosphereColor="lightskyblue"
        atmosphereAltitude={0.25}
      />

      {/* Overlay Table */}
      <div className="overlay-table">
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
            {tableData.map((row, idx) => (
              <tr key={idx + "_" + row.ip}>
                <td>{row.ip}</td>
                <td>{row.attackType}</td>
                <td>
                  <ReactCountryFlag
                    className="country-flag"
                    countryCode={row.srcCountryCode}
                    svg
                  />
                  {row.srcCountry}
                </td>
                <td>
                  <ReactCountryFlag
                    className="country-flag"
                    countryCode={row.targetCountryCode}
                    svg
                  />
                  {row.tgtCountry}
                </td>
                <td>{row.severity}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="table-3d-mobile">
          {tableData.slice(0, 2).map((a) => (
            <div className="attack-item" key={a.ip}>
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
                  {a.tgtCountry}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home3D;
