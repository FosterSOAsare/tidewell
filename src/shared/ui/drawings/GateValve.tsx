import { Frame } from './Frame'
import { Callout } from './Callout'
import { Label } from './Label'
import { DIM } from './dimension'

/** FIG. 1: a ¾″ gate valve in front elevation. */
export function GateValve() {
  return (
    <Frame viewBox="0 0 440 330" title="Technical drawing of a gate valve">
      {(arrow) => (
        <>
          {/* Centre line */}
          <line x1="16" y1="200" x2="404" y2="200" stroke="var(--color-fog)" strokeWidth="0.75" strokeDasharray="14 4 2 4" />
          {/* Pipe stubs */}
          <path d="M30 186h80v28H30z M310 186h80v28h-80z" />
          {/* Compression nuts, with hex faces */}
          <path d="M110 176h30v48h-30z M280 176h30v48h-30z" />
          <path d="M110 188h30 M110 212h30 M280 188h30 M280 212h30" strokeWidth="0.7" />
          {/* Body */}
          <rect x="140" y="158" width="140" height="84" rx="18" />
          <path d="M152 170v60 M268 170v60" strokeWidth="0.7" />
          {/* Bonnet and gland nut */}
          <path d="M186 158v-36h48v36" />
          <rect x="174" y="106" width="72" height="16" rx="2" />
          <path d="M192 106v16 M210 106v16 M228 106v16" strokeWidth="0.7" />
          {/* Stem */}
          <path d="M205 106V72 M215 106V72" />
          {/* Handwheel */}
          <ellipse cx="210" cy="64" rx="74" ry="11" />
          <ellipse cx="210" cy="64" rx="18" ry="4" strokeWidth="0.8" />
          <path d="M136 64v6 M284 64v6 M136 70c20 9 128 9 148 0" strokeWidth="0.8" />

          {/* Overall length */}
          <path d="M30 218v74 M390 218v74" {...DIM} strokeDasharray="2 3" />
          <line x1="30" y1="286" x2="390" y2="286" {...DIM} markerStart={arrow} markerEnd={arrow} />
          <Label x={210} y={281} anchor="middle">L 360</Label>
          {/* Overall height */}
          <path d="M288 53h132 M284 242h136" {...DIM} strokeDasharray="2 3" />
          <line x1="414" y1="53" x2="414" y2="242" {...DIM} markerStart={arrow} markerEnd={arrow} />
          <Label x={409} y={150} anchor="middle" rotate={-90}>H 189</Label>
          {/* Bore */}
          <Label x={34} y={180}>Ø 22</Label>

          <Callout n={1} at={[92, 36]} to={[150, 62]} />
          <Callout n={2} at={[132, 112]} to={[174, 114]} />
          <Callout n={3} at={[318, 132]} to={[268, 170]} />
          <Callout n={4} at={[86, 262]} to={[120, 224]} />

          <Label x={16} y={322}>FIG. 1 · GATE VALVE, ¾″ · SCALE 1:2</Label>
        </>
      )}
    </Frame>
  )
}
