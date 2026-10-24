// A static stretch of the header's winding road, used as a section divider.
const D = "M0,16 C80,16 100,6 200,6 S320,18 400,18 S520,6 600,6 S720,18 800,18 S920,6 1000,6";

function WindingRoad({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 24" preserveAspectRatio="none" className={`block w-full h-6 ${className}`} aria-hidden="true">
      <path d={D} fill="none" stroke="#78716c" strokeWidth="12" vectorEffect="non-scaling-stroke" />
      <path d={D} fill="none" stroke="#a8a29e" strokeWidth="9" vectorEffect="non-scaling-stroke" />
      <path d={D} fill="none" stroke="#fafaf9" strokeWidth="1.5" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default WindingRoad;
