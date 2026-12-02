// Small pixel-art glyphs, drawn on a 10×10 grid ("#" = filled).
const ICONS = {
  chip: [
    "..#.##.#..",
    ".########.",
    "##......##",
    ".#.####.#.",
    "##.#..#.##",
    ".#.#..#.#.",
    "##.####.##",
    ".#......#.",
    ".########.",
    "..#.##.#..",
  ],
  neuron: [
    "#........#",
    ".#......#.",
    "..#....#..",
    "...####...",
    "#..####..#",
    ".#.####.#.",
    "...####...",
    "..#....#..",
    ".#......#.",
    "#........#",
  ],
  terminal: [
    "##########",
    "#........#",
    "##########",
    "#........#",
    "#.#......#",
    "#..#.....#",
    "#.#..###.#",
    "#........#",
    "#........#",
    "##########",
  ],
  layers: [
    "....##....",
    "..##..##..",
    "##......##",
    "..##..##..",
    "##..##..##",
    "..##..##..",
    "##..##..##",
    "..##..##..",
    "....##....",
    "..........",
  ],
  spark: [
    "....##....",
    "....##....",
    "....##....",
    "..######..",
    "######.###",
    "###.######",
    "..######..",
    "....##....",
    "....##....",
    "....##....",
  ],
  star: [
    "....##....",
    "....##....",
    "...####...",
    "##########",
    ".########.",
    "..######..",
    "..######..",
    ".###..###.",
    ".##....##.",
    "##......##",
  ],
  flask: [
    "..######..",
    "...#..#...",
    "...#..#...",
    "...#..#...",
    "..#....#..",
    ".#......#.",
    ".#.####.#.",
    "#.######.#",
    "#.######.#",
    "##########",
  ],
  clock: [
    "..######..",
    ".#......#.",
    "#....#...#",
    "#....#...#",
    "#....#...#",
    "#....####.",
    "#........#",
    "#........#",
    ".#......#.",
    "..######..",
  ],
  accessibility: [
    "....##....",
    "....##....",
    "..........",
    "##########",
    "....##....",
    "....##....",
    "...####...",
    "...#..#...",
    "..##..##..",
    "..#....#..",
  ],
} as const;

export type PixelIconName = keyof typeof ICONS;

export function PixelIcon({ name, className }: { name: PixelIconName; className?: string }) {
  const rows = ICONS[name];
  return (
    <svg
      viewBox="0 0 10 10"
      className={`pixel-icon${className ? ` ${className}` : ""}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rows.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null,
        ),
      )}
    </svg>
  );
}

/** Bracket-framed pixel icon used as a section marker. */
export function IconFrame({ name }: { name: PixelIconName }) {
  return (
    <span className="icon-frame brackets">
      <PixelIcon name={name} />
    </span>
  );
}

/** Small checker glyph used to mark corners of a layout. */
export function PixelMark({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 3 2"
      className="px-mark"
      shapeRendering="crispEdges"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <rect x="1" y="0" width="1" height="1" fill="currentColor" />
      <rect x="0" y="1" width="1" height="1" fill="currentColor" />
      <rect x="2" y="1" width="1" height="1" fill="currentColor" />
    </svg>
  );
}
