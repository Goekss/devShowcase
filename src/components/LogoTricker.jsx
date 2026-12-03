
import { useState } from "react";
import { LOGOS } from "../data";

const firstRow = LOGOS.slice(0, Math.ceil(LOGOS.length / 2));
const secondRow = LOGOS.slice(Math.ceil(LOGOS.length / 2));

function TickerRow({ logos, reverse = false }) {
  const [hoveredLogo, setHoveredLogo] = useState(null);

  return (
    <div className="ticker-row">
      <div
        className={`ticker-track ${reverse ? "reverse" : ""} ${
          hoveredLogo !== null ? "paused" : ""
        }`}
      >
        {[...logos, ...logos].map((logo, index) => (
          <div
            className={`ticker-tile ${
              hoveredLogo === logo.name ? "active" : ""
            }`}
            key={`${logo.name}-${index}`}
            onMouseEnter={() => setHoveredLogo(logo.name)}
            onMouseLeave={() => setHoveredLogo(null)}
          >
            <img
              src={logo.src}
              alt={logo.name}
              draggable="false"
            />

            {hoveredLogo === logo.name && (
              <span className="ticker-name">
                {logo.name}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LogoTricker() {
  return (
    <div className="ticker">
      <TickerRow logos={firstRow} />
      <TickerRow logos={secondRow} reverse />
    </div>
  );
}
