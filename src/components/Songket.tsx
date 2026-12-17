/* Woven border drawn from weft floats: each bar is one thread passing over the warp. */
const W = 24;
const unit = Array.from({ length: 12 }, (_, r) => {
  const half = 1.5 + (r < 6 ? r : 11 - r) * 1.7;
  return { x: +(W / 2 - half).toFixed(1), y: r * 4, w: +(half * 2).toFixed(1) };
});

export default function Songket({ rows = 9, className = "" }: { rows?: number; className?: string }) {
  return (
    <svg className={`songket ${className}`} viewBox={`0 0 ${W} ${rows * 52}`} preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      {Array.from({ length: rows }, (_, i) => (
        <g key={i} transform={`translate(0 ${i * 52})`}>
          {unit.map((u) => (
            <g key={u.y} className="weft">
              <rect x={u.x} y={u.y} width={u.w} height="2.2" />
              {u.w > 10 ? <rect className="heart" x={u.x + 4} y={u.y} width={+(u.w - 8).toFixed(1)} height="2.2" /> : null}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
