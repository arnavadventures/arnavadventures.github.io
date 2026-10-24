import { useState } from "react";
import "./header.css";
import HikerRoad from "./HikerRoad";
import { useLocation } from "react-router-dom";


function Header() {
  const [runId, setRunId] = useState(0);
  const location = useLocation();

  if (location.pathname.includes('/cogtoolsclippings')) {
    return <></>
  }

  return (
    <header className="relative flex flex-col justify-center w-full pb-3 mx-auto bg-gray-100 md:flex-row md:pb-12">
      <HikerRoad wide className="absolute inset-0 hidden pointer-events-none md:block" />
      <div
        onClick={() => setRunId((n) => n + 1)}
        className="relative z-10 mx-auto -mt-1 w-72 md:w-96"
      >
        <svg
          key={runId}
          className="w-full mx-auto mt-4 overflow-visible cursor-pointer logo"
          style={{ maxWidth: 316 }}
          viewBox="0 0 316 90"
          role="img"
          aria-label="Arnav Verma Adventures"
        >
          <g className="hidden md:block">
            <rect className="logo-line logo-line1" x="0" y="30.5" width="316" height="3" />
            <rect className="logo-line logo-line2" x="0" y="30.5" width="316" height="3" />
          </g>
          <text className="logo-text logo-left" x="116" y="49" textAnchor="end">
            <tspan className="logo-initial" fill="#991b1b">A</tspan>rnav
          </text>
          <image className="logo-tree" href="/tree.svg" x="124" y="13" width="48" height="37.5" />
          <text className="logo-text logo-right" x="180" y="49">
            <tspan className="logo-initial" fill="#991b1b">V</tspan>erma
          </text>
          <text className="logo-text logo-sub" x="158" y="86" textAnchor="middle">
            <tspan className="logo-initial" fill="#991b1b">A</tspan>d<tspan className="logo-initial" fill="#991b1b">v</tspan>entures
          </text>
        </svg>
      </div>
      <HikerRoad wide={false} className="w-full h-16 mt-1 md:hidden" />
    </header>
  );
}

export default Header;
