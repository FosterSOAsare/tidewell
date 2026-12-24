/**
 * The X-ray drawing over the bathroom photograph (bathroom-tub.jpg, 1600 × 1067).
 * Coordinates are in the photo's own pixels, so the runs line up with the basin, WC, bidet and bath.
 * Illustrative only: drawn to show the idea of tidy concealed work, not a survey of this room.
 */
export const XRAY_VIEWBOX = { width: 1600, height: 1067 }

export const XRAY_RUNS = {
  cold: 'M250 835H1290 M332 835V645 M640 835V700 M836 835V700 M1228 835V690',
  hot: 'M250 862H1270 M366 862V645 M862 862V700 M1262 862V690',
  waste: 'M250 905H1143 M420 705V905 M650 805V905 M850 800V905 M1143 760V905',
}

/** The concealed cistern behind the wooden panel and its flush plate. */
export const XRAY_CISTERN = { x: 588, y: 520, width: 142, height: 182 }

/** An isolation valve on every outlet. */
export const XRAY_VALVES: [number, number][] = [
  [332, 760],
  [366, 780],
  [640, 770],
  [836, 770],
  [862, 785],
  [1228, 760],
  [1262, 780],
]

/** Callouts, placed in photo pixels; `wide` ones show only on larger screens. */
export const XRAY_LABELS = [
  { text: 'Concealed cistern, serviceable', x: 588, y: 498, wide: false },
  { text: '15 mm cold feed', x: 258, y: 812, wide: true },
  { text: '15 mm hot, lagged', x: 258, y: 884, wide: true },
  { text: 'Isolation valve on every outlet', x: 880, y: 752, wide: true },
  { text: 'Thermostatic bath filler', x: 1180, y: 640, wide: false },
  { text: '40 mm waste, laid to a 1:40 fall', x: 640, y: 930, wide: false },
]
