/** Square prev/next buttons with pixel chevrons. */
export function Arrows({
  onPrev,
  onNext,
  prevDisabled,
  nextDisabled,
  label,
}: {
  onPrev: () => void;
  onNext: () => void;
  prevDisabled?: boolean;
  nextDisabled?: boolean;
  label: string;
}) {
  return (
    <div className="arrows" role="group" aria-label={label}>
      <button type="button" className="arrow" onClick={onPrev} disabled={prevDisabled} aria-label="Previous">
        <Chevron flip />
      </button>
      <button type="button" className="arrow" onClick={onNext} disabled={nextDisabled} aria-label="Next">
        <Chevron />
      </button>
    </div>
  );
}

function Chevron({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 5 7"
      shapeRendering="crispEdges"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <rect x="0" y="0" width="1" height="7" fill="currentColor" />
      <rect x="1" y="1" width="1" height="5" fill="currentColor" />
      <rect x="2" y="2" width="1" height="3" fill="currentColor" />
      <rect x="3" y="3" width="1" height="1" fill="currentColor" />
    </svg>
  );
}
