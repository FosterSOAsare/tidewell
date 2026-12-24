import { Frame } from './Frame'
import { Callout } from './Callout'
import { Label } from './Label'
import { DIM } from './dimension'

/** FIG. 3: a P-trap holding its water seal. */
export function PTrap() {
  return (
    <Frame viewBox="0 0 300 330" title="Technical drawing of a P-trap with its water seal">
      {(arrow) => (
        <>
          {/* Water seal */}
          <path
            d="M110 182v18a50 50 0 0 0 100 0v-18h-20v18a30 30 0 0 1-60 0v-18z"
            fill="color-mix(in oklab, var(--color-seaglass) 38%, transparent)"
            stroke="none"
          />
          <path d="M110 182h20 M190 182h20" stroke="var(--color-seaglass)" strokeWidth="1" />
          {/* Pipe walls */}
          <path d="M110 24v176a50 50 0 0 0 100 0v-40h66" />
          <path d="M130 24v176a30 30 0 0 0 60 0v-60h86" />
          {/* Slip nuts */}
          <rect x="103" y="112" width="34" height="14" rx="2" />
          <rect x="248" y="133" width="14" height="34" rx="2" />
          {/* Wall */}
          <line x1="276" y1="108" x2="276" y2="192" />
          <path d="M276 116l10-8 M276 132l10-8 M276 148l10-8 M276 164l10-8 M276 180l10-8 M276 196l10-8" strokeWidth="0.6" />
          {/* Flow */}
          <path d="M120 40v54" stroke="var(--color-seaglass)" strokeWidth="1.2" markerEnd={arrow} />

          {/* Seal depth */}
          <path d="M214 182h40 M214 230h40" {...DIM} strokeDasharray="2 3" />
          <line x1="248" y1="182" x2="248" y2="230" {...DIM} markerStart={arrow} markerEnd={arrow} />
          <Label x={256} y={210}>SEAL 50</Label>
          <Label x={64} y={262}>WATER SEAL BLOCKS</Label>
          <Label x={64} y={274}>SEWER GAS</Label>

          <Callout n={1} at={[72, 104]} to={[103, 119]} />
          <Callout n={2} at={[94, 236]} to={[140, 224]} />

          <Label x={24} y={322}>FIG. 3 · P-TRAP &amp; WATER SEAL</Label>
        </>
      )}
    </Frame>
  )
}
