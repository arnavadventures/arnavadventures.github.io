import React, { useEffect, useRef, useState } from "react";
// @ts-ignore
import * as d3Delaunay from "d3-delaunay";
import { useNavigate, useParams } from "react-router-dom";
const Delaunay: any = d3Delaunay.Delaunay;

interface Point {
  x: number;
  y: number;
  image_url: string;
  comment: string;
}

// helper to build paths once
const fullSrc = (u: string) => `/fulls/${u}`;
const thumbSrc = (u: string) => `/thumbs/${u}`;

const ScatterVoronoi: React.FC = () => {
  const preloadedFullsRef = useRef<Set<string>>(new Set());

  const [points, setPoints] = useState<Point[]>([]);
  const [hoveredPoint, setHoveredPoint] = useState<Point | null>(null);
  const [viewBox, setViewBox] = useState("0 0 800 600");
  const [voronoiPaths, setVoronoiPaths] = useState<
    { path: string; point: Point }[]
  >([]);
  const [visibleImageCount, setVisibleImageCount] = useState(0);
  const [visitedImageUrls, setVisitedImageUrls] = useState<string[]>([]);

  const { timestamp } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!timestamp) return;

    const point = points.find((p) => p.image_url === timestamp + ".webp");
    if (point) {
      setHoveredPoint(point);
    }
    // fetch or load content for `slug` here
  }, [timestamp, points]);
  // useEffect(() => {
  //   // setHoveredPoint(points.filter((p) => (p.image_url === timestamp),))
  // }, [timestamp])

  useEffect(() => {
    fetch("/logo_sample_points_full.json")
      .then((res) => res.json())
      .then((data: Point[]) => {
        // data is already in the correct format
        const parsed: Point[] = data.map((point) => ({
          x: parseFloat(String(point.x)),
          y: parseFloat(String(point.y)),
          image_url: point.image_url,
          comment: point.comment,
        }));
        setPoints(parsed);

        const maxX = Math.max(...parsed.map((p) => p.x));
        const maxY = Math.max(...parsed.map((p) => p.y));
        setViewBox(`0 0 ${maxX + 10} ${maxY + 10}`);

        const delaunay = Delaunay.from(
          parsed,
          (p: { x: number; y: number }) => p.x,
          (p: { x: number; y: number }) => p.y
        );
        const voronoi = delaunay.voronoi([0, 0, maxX + 10, maxY + 10]);

        const paths = parsed.map((point, i) => {
          const path = voronoi.renderCell(i);
          return { path, point };
        });

        setVoronoiPaths(paths);

        // Animate image loading one by one
        let current = 0;
        const interval = setInterval(() => {
          current += 1;
          setVisibleImageCount(current);
          if (current >= paths.length) {
            clearInterval(interval);
          }
        }, 100); // adjust delay here
      });
  }, []);

  useEffect(() => {
    const toPreload = voronoiPaths.slice(0, visibleImageCount);
    toPreload.forEach(({ point }) => {
      const key = point.image_url;
      if (!preloadedFullsRef.current.has(key)) {
        const img = new Image();
        img.decoding = "async";
        img.loading = "eager";
        img.src = fullSrc(key);
        preloadedFullsRef.current.add(key);
      }
    });
  }, [visibleImageCount, voronoiPaths]);

  useEffect(() => {
    if (hoveredPoint) {
      const key = hoveredPoint.image_url;
      if (!preloadedFullsRef.current.has(key)) {
        const img = new Image();
        img.decoding = "async";
        img.loading = "eager";
        img.src = fullSrc(key);
        preloadedFullsRef.current.add(key);
      }
    }
  }, [hoveredPoint]);

  return (
    <div className="flex justify-around bg-black min-h-screen">
      <div
        className="flex h-screen bg-blue text-white "
        style={{ width: "50vh" }}
      >
        <div
          className="flex items-center justify-center w-full"
          style={{
            // writingMode: "vertical-rl",
            textAlign: "center",
            // transform: 'rotate(180deg)',
          }}
        >
          <div className="h-1/2 px-4 text-center">
            <span style={{ color: "#a7178e", fontWeight: 600 }}>
              {hoveredPoint?.image_url.split("_")[0]}
              {hoveredPoint?.image_url ? "." : ""}
            </span>{" "}
            {hoveredPoint?.comment.replace('"', "")}
          </div>
        </div>
      </div>
      <div
        className="mx-auto"
        style={{
          position: "relative",
          width: "100vw",
          backgroundImage: hoveredPoint
            ? `url(${fullSrc(hoveredPoint.image_url)})`
            : "none",
          backgroundSize: "contain",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <svg
          viewBox={viewBox}
          style={{
            maxWidth: "90vw",
            maxHeight: "100vh",
            height: "auto",
            display: "block",
            background: "transparent",
          }}
          className="mx-auto"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Image patterns with opacity */}
          <defs>
            {voronoiPaths.slice(0, visibleImageCount).map(({ point }, idx) => (
              <pattern
                key={`pattern-${idx}`}
                id={`img-pattern-${idx}`}
                patternUnits="objectBoundingBox"
                width="1"
                height="1"
              >
                <image
                  href={thumbSrc(point.image_url)}
                  preserveAspectRatio="xMidYMid slice"
                  width="100%"
                  height="100%"
                  opacity="0.2"
                />
              </pattern>
            ))}
          </defs>

          {/* Voronoi cells */}
          {voronoiPaths
            .slice(0, visibleImageCount)
            .map(({ path, point }, idx) => (
              <path
                key={idx}
                d={path}
                fill={`url(#img-pattern-${idx})`}
                stroke={
                  hoveredPoint?.x === point.x && hoveredPoint?.y === point.y
                    ? "#a7178e"
                    : "#a7178e20"
                }
                strokeWidth={
                  hoveredPoint?.x === point.x && hoveredPoint?.y === point.y
                    ? 3
                    : 0
                }
                onClick={() => {
                  navigate(
                    `/cogtoolsclippings/${
                      hoveredPoint?.image_url.split(".")[0]
                    }`
                  );
                }}
                onMouseOver={() => {
                  setHoveredPoint(point);
                  setVisitedImageUrls((u) => [...u, point.image_url]);
                }}
                onMouseOut={() => {
                  setHoveredPoint(null);
                }}
                style={{ cursor: "pointer" }}
              />
            ))}

          {/* Points */}
          {points.map((point, idx) => (
            <circle
              key={`pt-${idx}`}
              cx={point.x}
              cy={point.y}
              onClick={() => {
                navigate(
                  `/cogtoolsclippings/${hoveredPoint?.image_url.split(".")[0]}`
                );
              }}
              onMouseOver={() => {
                setHoveredPoint(point);
                setVisitedImageUrls((u) => [...u, point.image_url]);
              }}
              onMouseOut={() => {
                setHoveredPoint(null);
              }}
              r={
                hoveredPoint?.x === point.x && hoveredPoint?.y === point.y
                  ? 20
                  : 10
              }
              fill={
                hoveredPoint?.x === point.x && hoveredPoint?.y === point.y
                  ? "red"
                  : "#a7178e"
              }
              opacity={visitedImageUrls.includes(point.image_url) ? 0.4 : 1}
              style={{ transition: "r 0.2s ease", cursor: "pointer" }}
            />
          ))}

          <text
            x="25%"
            y="120"
            textAnchor="middle"
            fill="#a7178e"
            opacity={0.6}
            fontSize="100"
            fontFamily="sans-serif"
            className="hover-text cursor-pointer"
          >
            cogtools clippings
          </text>
        </svg>
      </div>
    </div>
  );
};

export default ScatterVoronoi;
