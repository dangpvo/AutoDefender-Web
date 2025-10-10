import React, { useEffect, useRef, useState } from "react";
import "./InCarPg.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import {
  ASSETS,
  ATTACK_TYPES,
  COUNTRIES,
  FLEETS,
  SEVERITIES,
  SEVERITY_COLOR,
} from "../../assets/assets";
import { randomPublicIPv4 } from "../../utils/IPServices";
import ReactCountryFlag from "react-country-flag";
import { BRANDS, getUserBrand } from "../../utils/userService";

// Random function between min and max
const r = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Data for traffic chart in 30 windows
const labels = Array.from({ length: 30 }, (_, i) => i - 29);
const initialTrafficData = labels.map((label) => ({
  name: label,
  Allowed: r(800, 1200),
  Anomalous: r(50, 180),
  Blocked: r(10, 70),
}));

const colors = [
  "rgba(0,209,255,0.85)",
  "rgba(0,209,255,0.7)",
  "rgba(0,209,255,0.6)",
  "rgba(0,209,255,0.55)",
];

const ATTACK_DURATION = 4000;
const ATTACK_LIFETIME = 10000; // 5s in table

const initialVComponents = [
  { name: "Brakes", value: 13 },
  { name: "Temp", value: 510 },
  { name: "Speed", value: 1069 },
  { name: "Window", value: 28 },
  { name: "Fuel", value: 43 },
  { name: "Lock", value: 20 },
  { name: "Turn", value: 123 },
  { name: "A/C", value: 54 },
];

const initialVStats = [
  { name: "Update Status", value: 97, url: ASSETS.updateStatus },
  { name: "Blocked Attacks", value: 74, url: ASSETS.blockedAccess_1 },
  { name: "Unauthorized Access", value: 38, url: ASSETS.unauthorize },
];

const InCarPg = () => {
  const [attacks, setAttacks] = useState([]);

  const [filteredFleets, setFilteredFleets] = useState([]);
  const [dataModel, setDataModel] = useState([]);

  const [components, setComponents] = useState(initialVComponents);
  const [stats, setStats] = useState(initialVStats);
  const [trafficeData, setTrafficData] = useState(initialTrafficData);
  const intervalRef = useRef(null);

  // Get list of fleets based on logined user's brand
  useEffect(() => {
    async function fetchBrand() {
      const userBrand = await getUserBrand();

      const fleets =
        userBrand === BRANDS.Admin || userBrand === BRANDS.Elektrobit
          ? FLEETS
          : FLEETS.filter((f) => f.brand === userBrand);

      setFilteredFleets(fleets);

      const modelData = fleets.map((fleet) => ({
        name: fleet.name,
        value: r(800, 17000),
      }));

      setDataModel(modelData);
    }

    fetchBrand();
  }, []);

  // Generate attacks in live attacks origin table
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
          endTime: now + ATTACK_DURATION, // remove arc
          tableEndTime: now + ATTACK_LIFETIME, // remove table row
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
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Cleanup attacks list
  useEffect(() => {
    const cleanup = setInterval(() => {
      const now = Date.now();
      setAttacks((prev) => prev.filter((a) => now < a.endTime));
    }, 3000);
    return () => clearInterval(cleanup);
  }, []);

  // Clean up attacks in table
  const tableAttacks = attacks.filter((a) => Date.now() < a.tableEndTime);

  // Start interval to generate data for vehicle components and traffic
  const startInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    setComponents((prev) =>
      prev.map((c) => ({
        ...c,
        value: r(100, 2000),
      }))
    );

    setTrafficData((prev) =>
      prev.map((t) => ({
        ...t,
        Allowed: r(800, 1200),
        Anomalous: r(50, 180),
        Blocked: r(10, 70),
      }))
    );

    intervalRef.current = setInterval(() => {
      setComponents((prev) =>
        prev.map((c) => ({
          ...c,
          value: r(100, 2000),
        }))
      );

      setTrafficData((prev) =>
        prev.map((t) => ({
          ...t,
          Allowed: r(800, 1200),
          Anomalous: r(50, 180),
          Blocked: r(10, 70),
        }))
      );
    }, 5000);
  };

  // Random traffic
  const randomStatV = () => {
    setStats((prev) =>
      prev.map((c) => ({
        ...c,
        value: r(40, 100),
      }))
    );
  };

  // Handle fleet selection change
  const handleFleetSelection = (e) => {
    const value = e.target.value;
    // khi thay đổi selection thì reset interval
    startInterval();
    randomStatV();
  };

  useEffect(() => {
    startInterval();
    randomStatV();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <>
      <div className="inCar-container">
        <div className="inCar-left">
          <div className="inCar-stats">
            {stats.map((stat, idx) => (
              <div className="stat" key={"stat_" + idx}>
                <div className="stat-icon">
                  <img src={stat.url} alt="stat-icon" />
                </div>
                <div className="stat-details">
                  <div className="muted">{stat.name}</div>
                  <div className="big">{stat.value}%</div>
                </div>
              </div>
            ))}
          </div>
          <div className="inCar-traffic">
            <div className="inCar-traffic-title">
              <div>
                <h3>In-Vehicle Traffic</h3>
                <div className="traffic-subtitle">Last 30 windows - live</div>
              </div>
              <div className="legend-container">
                <div className="legend-pill">
                  <span className="legend-dot dot-allowed"></span>
                  Allowed
                </div>
                <div className="legend-pill">
                  <span className="legend-dot dot-anomalous"></span>
                  Anomalous
                </div>
                <div className="legend-pill">
                  <span className="legend-dot dot-blocked"></span>
                  Blocked
                </div>
              </div>
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficeData}>
                <defs>
                  <linearGradient id="colorAllowed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d1ff" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#00d1ff" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient
                    id="colorAnomalous"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#ffc400" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#ffc400" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="colorBlocked" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff3b3b" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#ff3b3b" stopOpacity={0.05} />
                  </linearGradient>
                </defs>

                <CartesianGrid stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" hide />
                <YAxis
                  tick={{ fill: "#dbe9ee" }}
                  tickFormatter={(v) =>
                    v >= 1000 ? (v / 1000).toFixed(1) + "k" : v
                  }
                />
                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="Allowed"
                  stroke="#00d1ff"
                  fillOpacity={1}
                  fill="url(#colorAllowed)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="Anomalous"
                  stroke="#ffc400"
                  fillOpacity={1}
                  fill="url(#colorAnomalous)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="Blocked"
                  stroke="#ff3b3b"
                  fillOpacity={1}
                  fill="url(#colorBlocked)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="inCar-attacks">
            <div className="inCar-per-model">
              <h3>Attacks per Model</h3>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={dataModel}
                  margin={{ top: 20, right: 20, bottom: 50, left: 20 }}
                >
                  <CartesianGrid
                    stroke="rgba(255,255,255,0.03)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "#dbe9ee" }}
                    interval={0} // hiển thị tất cả tick
                    angle={-30} // xoay 30 độ
                    textAnchor="end" // neo text đúng
                  />
                  <YAxis
                    tick={{ fill: "#dbe9ee" }}
                    tickFormatter={(v) => (v >= 1000 ? v / 1000 + "k" : v)}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(255,255,255,0.05)" }}
                    // formatter={(v) => (v >= 1000 ? v.toLocaleString() : v)}
                    formatter={(value, name, props) => {
                      const model = props.payload.name;
                      return [`${model} - ${value.toLocaleString()}`];
                    }}
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {dataModel.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="inCar-attacks-origins">
              <h3>Live Attack Origins</h3>
              <table>
                <thead>
                  <tr>
                    <th>IP</th>
                    <th>Attack Type</th>
                    <th>Source Country</th>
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
                      <td>{a.severity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="inCar-right">
          <div className="inCar-right-header">
            <div className="inCar-vehicle-type">
              <p>Vehicle Fleet:</p>
              <select
                className="fleet-type-selector"
                onChange={handleFleetSelection}
              >
                {filteredFleets.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="inCar-threat-level">
              <p>Threat level</p>
              <div className="vehicle-badge">LOW</div>
            </div>
          </div>
          <div className="inCar-right-body">
            <img src={ASSETS.carModel} className="car-image" alt="Vehicle" />
            <div className="vehicle-attack-components">
              {components.map((comp, idx) => (
                <div className="v-component" key={"component_" + idx}>
                  <div className="v-component-name">{comp.name}</div>
                  <div className="v-component-attacks">{comp.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default InCarPg;
